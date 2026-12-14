# Visibility Probe MCP

A free-tier remote MCP that measures how an AI search product recommends a brand in neutral buyer queries, what sources it cites, and where the brand is missing. The connected AI performs the browsing and analysis on the user's own plan. This Worker makes **no model/API calls**.

The final hosted report uses the supplied `report.html` sample as its visual and interaction baseline. It preserves the four KPI cards, appearance donut, share-of-voice bars, intent breakdown, source mix by intent, lost-question cards, cited-domain table, expandable question traces, brand fact checks, and site checklist. It does not add an invented composite 0–100 score because that is not part of the supplied sample report.

## Probe lifecycle

1. `create_probe` — brand-aware planning. The connected AI reads the site with its own browser, identifies the business, products, market and competitors, then drafts 12 (quick) or 36 (full) neutral buyer prompts.
2. `save_plan` — saves the user-approved plan. Server-side checks enforce question count, balanced intent buckets, no target/competitor name leakage, product coverage, duplicate/near-duplicate checks, and domain lists for source classification.
3. `next_questions` — brand-blind run. Returns only up to three unanswered neutral questions and progress. It never returns the brand, domain, competitor list, profile, diagnosis or report URL.
4. `submit_answers` — stores recommendation order, whether search was performed, and source URLs. Resume by calling `next_questions` again.
5. `get_diagnosis_tasks` — brand-aware diagnosis. Returns missed questions, competitor recommendations, candidate brand claims to verify, and a site checklist.
6. `submit_diagnosis` — stores fact checks, site gaps and narrative analysis, then publishes the hosted report.
7. `audit_site` — returns a zero-key checklist for the connected AI to inspect with its own browser.

**Isolation is intentional:** after `save_plan`, run phase 2 in a new conversation with memory and past-chat retrieval disabled. Do not mention the target brand, domain or competitors in that new conversation. The server-side phase-2 tools return no brand context. A single run is still a snapshot; prompts within one chat can influence one another.

## Architecture

- TypeScript on Cloudflare Workers.
- D1 stores probe plans, answer records, diagnosis and report JSON.
- Workers KV stores OAuth protocol state/tokens.
- Cloudflare static assets serve the landing page and report template.
- Cloudflare Cron deletes expired probes after 30 days.
- Cloudflare OAuth Provider implements OAuth 2.1 discovery/authorization for remote MCP clients. This beta uses a shared anonymous OAuth subject; per-user accounts and billing do not exist. Individual runs are protected by high-entropy capability codes; report links are unguessable but public to anyone who has the link.
- No API keys, hosted model, paid database, custom domain, external analytics, or paid service.

## Important measurement limits

- The connected AI self-reports its searches, recommendations and citations. The server cannot prove that a host actually searched. `searched=false` and empty sources are retained as such.
- Source classification follows the sample's categories: Brand = official brand/retailer domains; Social = community/user-content domains; Earned = other cited domains. Domain classification depends on the domains inferred during planning and is heuristic.
- Appearance rate denominator is answers that named at least one brand. Average position is calculated only where the target is listed. Share of voice is target mentions divided by all brand mentions. Citation rate is answers citing the target's own domain divided by all answers.
- The 95% Wilson interval describes sampling uncertainty only. It does not account for engine variability, search personalization, or inaccurate self-reporting.
- Site/schema/llms.txt checks are a checklist, not validated ranking predictors. Do not claim on-page changes guarantee citations.
- No cross-engine aggregation or longitudinal trend line in this first build. Run each AI separately and label the engine in the `create_probe` input.
- The 30-day retention applies to the entire probe/report row, including raw answer details and cited URLs. Cron purges expired rows daily.

## Requirements

- Node.js 22+ (Node 22 is the minimum local development target; check package engine warnings if you use an older runtime)
- npm
- Free Cloudflare account with Workers, D1 and KV available

## Local development

```bash
npm install
npx wrangler login
npx wrangler d1 create geo-probe
npx wrangler kv namespace create OAUTH_KV
```

Copy the returned D1 `database_id` and KV `id` into `wrangler.jsonc`, replacing the two `PASTE_..._HERE` values. Set `PUBLIC_ORIGIN` to your local origin in `.dev.vars`:

```text
PUBLIC_ORIGIN=http://localhost:8787
```

Then:

```bash
npm run db:local
npm run dev
```

- Landing page: `http://localhost:8787/`
- Sample report: `http://localhost:8787/sample-report`
- Health: `http://localhost:8787/health`
- MCP: `http://localhost:8787/mcp`

Test the MCP endpoint with MCP Inspector. Because OAuth is enabled, use a client that supports OAuth discovery and PKCE; test the authorization flow, tool listing, and write operations. The report template itself can be opened without OAuth.

## Deploy free on Cloudflare

1. Create/select a Cloudflare account and make sure it is on the **Workers Free** plan. Set a workers.dev subdomain in the dashboard if you have not already.
2. Run the D1 and KV create commands above.
3. Replace the IDs in `wrangler.jsonc`.
4. The default `PUBLIC_ORIGIN` is set to `https://geo-probe-mcp.hugo-fashion.workers.dev`, matching the workers.dev subdomain already used by your Cloudflare account. If you deploy from a different account/subdomain, change it to `https://geo-probe-mcp.YOUR-SUBDOMAIN.workers.dev`.
5. Deploy the schema and Worker:

```bash
npm run db:remote
npm run deploy
```

Your public endpoints will be:

```text
https://geo-probe-mcp.hugo-fashion.workers.dev/
https://geo-probe-mcp.hugo-fashion.workers.dev/mcp
https://geo-probe-mcp.hugo-fashion.workers.dev/sample-report
```

The MCP connector URL is the `/mcp` endpoint. The report URL is returned automatically by `submit_diagnosis`.

**Cost guardrail:** stay on Workers Free. Do not upgrade to Workers Paid, buy a domain, enable paid add-ons, or add an external service. Cloudflare's current Free plan limits are documented in `docs/HOSTING.md`. Free-tier exhaustion should cause requests to fail until the quota resets; it should not require upgrading. Check the Cloudflare dashboard's plan and usage after launch.

## Connect from AI hosts

Use the deployed `/mcp` URL as a remote MCP connector. OAuth is enabled and the user must approve the connection. Host UI paths and eligibility change, so use the current host's official connector documentation. See `docs/HOST-TESTING.md` for the test matrix and the X launch plan.

## Suggested first prompt

> Run a quick visibility probe for https://example.com using this connector. Inspect the website, identify the brand, products, market and competitors, then draft 12 neutral buyer questions. Show me the complete plan and wait for my approval before saving it. After the plan is saved, tell me to run the blind phase in a fresh chat with memory disabled. Once that run is complete, help me diagnose the results and publish the report.

## Folder map

- `src/index.ts` — MCP tools, OAuth consent, HTTP routes and retention cron
- `src/metrics.ts` — deterministic report calculations
- `src/types.ts` — shared types
- `public/report-template.html` — supplied report layout with injected production data and sample fallback
- `public/index.html` — public landing page with dynamic MCP URL
- `migrations/0001_init.sql` — D1 schema
- `test/metrics.test.ts` — deterministic metric tests
- `docs/` — deployment, host testing and launch notes
