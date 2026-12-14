# Free hosting notes (checked 14 Dec 2026)

The proposed stack is Cloudflare Workers + D1 + Workers KV + Workers Static Assets. All have free allowances. No custom domain is needed; use the `workers.dev` hostname.

| Component | Free allowance relevant to this beta | Use |
|---|---:|---|
| Workers | 100,000 requests/day; 10 ms CPU per invocation; 50 subrequests/request | MCP, OAuth, dynamic report route, cron |
| D1 | 5 million rows read/day; 100,000 rows written/day; 500 MB per database; 5 GB total account storage; 10 databases | Probe plans, answers, reports, retention |
| Workers KV | 100,000 reads/day; 1,000 writes/day; 1 GB storage | OAuth provider state and tokens |
| Static assets | No extra storage cost; static asset requests are free and unlimited | Landing page and HTML report template |

Official docs:
- Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- D1 limits: https://developers.cloudflare.com/d1/platform/limits/
- D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/
- KV limits: https://developers.cloudflare.com/kv/platform/limits/
- Static asset billing: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- OAuth provider: https://github.com/cloudflare/workers-oauth-provider

Notes:
- The MCP and report routes invoke the Worker. Static assets served directly from the asset binding do not count as Worker script requests, but the `/r/*` report route does because it reads D1 and injects report data.
- OAuth traffic consumes KV operations. A burst of public users can exhaust the free daily KV quota; users will need to retry after reset. The application does not silently switch to paid service.
- D1 Free quotas are enforced; exceeding daily row read/write limits makes queries fail until midnight UTC. Do not plan for unlimited viral traffic on the free tier.
- The 10 ms CPU budget is small. The Worker does no website crawling, scraping, browser automation or LLM inference. The connected host does that work.
- Check current limits again before public launch; Cloudflare can change quotas and plan rules.
