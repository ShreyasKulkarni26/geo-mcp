# Launch checklist

## Before sharing publicly

- [ ] Create the D1 database and KV namespace; replace the two IDs in `wrangler.jsonc`.
- [ ] Confirm `PUBLIC_ORIGIN` exactly matches the deployed workers.dev origin (without a trailing slash).
- [ ] Apply remote migrations and deploy.
- [ ] Test `/`, `/sample-report` and `/health`.
- [ ] Complete OAuth authorization from a real MCP host.
- [ ] Confirm the host can list tools and call write tools (`save_plan`, `submit_answers`, `submit_diagnosis`).
- [ ] Complete one quick probe end-to-end.
- [ ] Verify the neutral-run tools never reveal brand/domain/competitors/report URL.
- [ ] Verify interrupted runs resume with `next_questions`.
- [ ] Verify report URL renders and can be opened in a logged-out browser.
- [ ] Verify Cron deletion in a local/staging test.
- [ ] Test real Claude connector tool calls and write permissions.
- [ ] Test ChatGPT, Gemini and Perplexity separately; don't claim support until verified.
- [ ] Monitor Workers, D1 and KV usage; free-tier exhaustion causes requests to fail until quota reset.
- [ ] Add a privacy policy and contact details before inviting broad public use.

## Security boundaries for this beta

- OAuth is an authorization handshake with a shared anonymous subject, not per-user sign-in.
- Each probe is protected by a high-entropy run code; never publish it.
- Report URLs are unguessable but public to anyone who has the link.
- The Worker does not crawl arbitrary websites. The connected AI browses and self-reports answers/citations.
- Probe rows (including raw answers and source URLs) expire after 30 days.

## X launch experiment

1. Publish a short demo video showing connector setup and one report.
2. State that this is an early experiment and the connected LLM performs the searches.
3. Ask people to try it on their own site and share screenshots of report sections, not run codes.
4. Invite people to reply with which LLM they tested and where the setup failed.
5. Keep a public changelog of host compatibility tests.
6. Do not call the report a ranking factor or ranking guarantee.

## Suggested X post

I built a free GEO visibility probe as a remote MCP.

Connect it to your AI, give it a website, and it runs neutral buyer questions to see:
- whether your brand gets recommended
- which competitors show up instead
- which sources the AI cites
- where your site is missing from the conversation

The connected AI does the searching on its own plan. No model API key or LLM bill on my side.

I'm testing it across Claude, ChatGPT, Gemini and Perplexity. If you try it, reply with the host you used and what broke.

Early beta. Visibility snapshot, not a ranking guarantee.
