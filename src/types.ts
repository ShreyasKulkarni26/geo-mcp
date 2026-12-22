export interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  OAUTH_KV: KVNamespace;
  PUBLIC_ORIGIN: string;
  SIGNUP_ADMIN_TOKEN?: string;
  OAUTH_PROVIDER: any;
}
export type Intent = "informational" | "consideration" | "transactional";
export interface Question { id: string; intent: Intent; product: string; text: string; }
export interface Recommendation { brand: string; product?: string; reason?: string; }
export interface Answer { qid: string; searched: boolean; recommendations: Recommendation[]; sources: string[]; }
export interface Profile {
  name: string; domain: string; summary?: string; aliases: string[]; products: string[];
  market?: string; price_band?: string; buyers?: string[];
}
export interface Diagnosis {
  gaps: Array<{ id: string; on_site: string; try: string }>;
  facts: Array<{ claim: string; site: string; verdict: "wrong" | "ok" | "unclear" }>;
  audit: Array<{ check: string; ok: boolean; note?: string }>;
  analysis: string;
}
