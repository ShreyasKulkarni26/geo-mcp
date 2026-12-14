import { describe, it, expect } from "vitest";
import { buildReport } from "../src/metrics";
import type { Profile, Question, Answer } from "../src/types";
const profile:Profile={name:"Acme",domain:"acme.example",aliases:["Acme"],products:["Widget"]};
const questions:Question[]=[
 {id:"q1",intent:"informational",product:"Widget",text:"What should I look for in a widget?"},
 {id:"q2",intent:"consideration",product:"Widget",text:"Best widget for a small office?"},
 {id:"q3",intent:"transactional",product:"Widget",text:"Where can I buy a widget?"}
];
const answers:Answer[]=[
 {qid:"q1",searched:true,recommendations:[{brand:"Acme",product:"Widget"},{brand:"Rival"}],sources:["https://acme.example/widget","https://reddit.com/r/widgets"]},
 {qid:"q2",searched:true,recommendations:[{brand:"Rival"},{brand:"Acme"}],sources:["https://review.example/best"]},
 {qid:"q3",searched:false,recommendations:[],sources:[]}
];
describe("buildReport",()=>{
 it("computes appearance, average position and share of voice from submitted answers",()=>{
  const r=buildReport({profile,competitors:["Rival"],brandDomains:["rival.example"],socialDomains:["reddit.com"],questions,answers,engine:"Claude",runDate:"2026-12-14"});
  expect(r.metrics.brand_appearances).toBe(2);
  expect(r.metrics.named_answers).toBe(2);
  expect(r.metrics.average_position).toBe(1.5);
  expect(r.metrics.share_of_voice).toBe(50);
  expect(r.source_mix.all.find(x=>x.type==="Social")?.count).toBe(1);
  expect(r.questions[2].searched).toBe(false);
 });
});
