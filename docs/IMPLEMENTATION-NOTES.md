# Implementation notes

The supplied `MCP-DESIGN.md` governs the three-phase lifecycle and the six named tools. The directional handoff also suggested `audit_site`, which is included as a seventh zero-key checklist tool.

The supplied `report.html` is the report UI baseline. It remains the source of truth for the visual hierarchy and core charts/tables/filters. The production template injects live report JSON at request time and retains the sample data as a preview fallback. A concise evidence-led Analysis panel is added after the fact-check and site-checklist panels because the implementation request explicitly asked for analysis.

The implementation intentionally does not add a composite 0–100 GEO score: the sample report's KPIs are appearance rate, average position, share of voice and target-site citation rate. Those are directly interpretable and are calculated from submitted answers. Adding a weighted composite without a validated weighting scheme would imply more certainty than the sample report supports.

OAuth is implemented using Cloudflare's one-Worker `OAuthProvider` pattern. This beta does not perform third-party identity sign-in: all OAuth grants use a shared anonymous subject. Individual probe writes are authorized by a 192-bit random run code whose SHA-256 hash is stored in D1. This is adequate for a controlled public experiment with no user account data, but is not equivalent to per-user authentication. A production product with user dashboards, billing or private workspaces should add identity sign-in and per-user ownership.

The Worker does not fetch arbitrary user websites. The connected AI performs browsing and sends back the results. This keeps the Worker light, avoids server-side LLM calls, and avoids building an arbitrary-URL fetcher with SSRF exposure.
