import type { Answer, Diagnosis, Profile, Question } from "./types";

const host = (value: string) => {
  try { return new URL(value).hostname.toLowerCase().replace(/^www\./, ""); }
  catch { return "invalid"; }
};
const norm = (s: string) => s.trim().toLowerCase();
const matches = (brand: string, profile: Profile) => [profile.name, ...(profile.aliases || [])].some(a => norm(a) === norm(brand));
function wilson(k: number, n: number): [number, number] {
  if (!n) return [0, 0];
  const z=1.96,p=k/n,d=1+z*z/n,c=p+z*z/(2*n),h=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n));
  return [Math.max(0,Math.round(100*(c-h)/d)),Math.min(100,Math.round(100*(c+h)/d))];
}
export function buildReport(input: {
  profile: Profile; competitors: string[]; brandDomains: string[]; socialDomains: string[];
  questions: Question[]; answers: Answer[]; diagnosis?: Diagnosis; engine: string; runDate: string; size?: string;
}) {
  const {profile,competitors,brandDomains,socialDomains,questions,answers,diagnosis}=input;
  const byId=new Map(answers.map(a=>[a.qid,a]));
  const rows=questions.map(q=>{
    const a=byId.get(q.id)||{qid:q.id,searched:false,recommendations:[],sources:[]};
    const i=a.recommendations.findIndex(r=>matches(r.brand,profile));
    return {...q,searched:a.searched,recommendations:a.recommendations,sources:a.sources,rank:i<0?null:i+1};
  });
  const named=rows.filter(q=>q.recommendations.length>0), hits=named.filter(q=>q.rank!==null);
  const top3=hits.filter(q=>(q.rank||99)<=3).length;
  const brandCounts:Record<string,{count:number;position:number}>={};
  for(const q of named) q.recommendations.forEach((r,i)=>{const x=brandCounts[r.brand]??={count:0,position:0};x.count++;x.position+=i+1;});
  const totalMentions=Object.values(brandCounts).reduce((s,x)=>s+x.count,0);
  const mine=Object.entries(brandCounts).filter(([b])=>matches(b,profile)).reduce((s,[,x])=>s+x.count,0);
  const ownDomain=host("https://"+profile.domain);
  const citationCount=rows.filter(q=>q.sources.some(u=>{const d=host(u);return d===ownDomain||d.endsWith("."+ownDomain);})).length;
  const brandSet=new Set([profile.domain,...brandDomains].map(x=>host(x.includes("://")?x:"https://"+x)));
  const socialSet=new Set(socialDomains.map(x=>host(x.includes("://")?x:"https://"+x)));
  const belongs=(domain:string,set:Set<string>)=>[...set].some(root=>domain===root||domain.endsWith("."+root));
  const classify=(domain:string)=>belongs(domain,brandSet)?"Brand":belongs(domain,socialSet)?"Social":"Earned";
  const allSources=rows.flatMap(q=>q.sources.map(host));
  const types=["Brand","Earned","Social"] as const;
  const sourceMix=(group:typeof rows)=>{
    const ds=group.flatMap(q=>q.sources.map(host));
    return types.map(type=>({type,count:ds.filter(d=>classify(d)===type).length,percent:ds.length?Math.round(100*ds.filter(d=>classify(d)===type).length/ds.length):0}));
  };
  const share=Object.entries(brandCounts).map(([brand,x])=>({brand,count:x.count,share:totalMentions?Math.round(100*x.count/totalMentions):0,average_position:+(x.position/x.count).toFixed(1)})).sort((a,b)=>b.count-a.count);
  const domainCounts:Record<string,{count:number;brandAppearances:number;type:string}>={};
  for(const q of rows){for(const d of new Set(q.sources.map(host))){const x=domainCounts[d]??={count:0,brandAppearances:0,type:classify(d)};x.count++;if(q.rank!==null)x.brandAppearances++;}}
  const domains=Object.entries(domainCounts).map(([domain,x])=>({domain,...x})).sort((a,b)=>b.count-a.count).slice(0,8);
  const confidence=wilson(hits.length,named.length);
  const lost=named.filter(q=>q.rank===null||(q.rank||99)>3).sort((a,b)=>{
    const ad=diagnosis?.gaps.some(g=>g.id===a.id)?1:0,bd=diagnosis?.gaps.some(g=>g.id===b.id)?1:0;
    const order={transactional:0,consideration:1,informational:2};return bd-ad||order[a.intent]-order[b.intent];
  }).slice(0,4).map(q=>({...q,diagnosis:diagnosis?.gaps.find(g=>g.id===q.id)||null}));
  const citedUnique=new Set(allSources).size;
  return {
    sample:false,run_date:input.runDate,engine:input.engine,size:input.size || (questions.length===12?"quick":"full"),
    business:{...profile,domain:host("https://"+profile.domain)},
    brand_domains:[...brandSet],social_domains:[...socialSet],
    questions:rows,
    diagnoses:Object.fromEntries((diagnosis?.gaps||[]).map(g=>[g.id,{on_site:g.on_site,try:g.try}])),
    facts:diagnosis?.facts||[],
    audit:diagnosis?.audit||[],
    analysis:diagnosis?.analysis||"",
    metrics:{
      answers:rows.length,named_answers:named.length,brand_appearances:hits.length,top_three:top3,
      average_position:hits.length?+(hits.reduce((s,q)=>s+(q.rank||0),0)/hits.length).toFixed(1):null,
      share_of_voice:totalMentions?Math.round(100*mine/totalMentions):0,
      brand_mentions:mine,total_brand_mentions:totalMentions,
      citation_rate:rows.length?Math.round(100*citationCount/rows.length):0,
      cited_answers:citationCount,unique_cited_domains:citedUnique,
      confidence_interval:confidence
    },
    source_mix:{all:sourceMix(rows),by_intent:Object.fromEntries((['informational','consideration','transactional'] as const).map(i=>[i,sourceMix(rows.filter(q=>q.intent===i))]))},
    share_of_voice:share,domains,lost,
    competitors,
    notes:{source_classification:"Brand = official brand or retailer domains; Social = community and user-content domains; Earned = other cited domains. Domain lists are inferred during planning and can be imperfect.",confidence:"Wilson 95% interval for appearance rate. It reflects sampling uncertainty only, not engine variability or self-reporting error."}
  };
}
