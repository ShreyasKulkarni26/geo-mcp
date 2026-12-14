# AI host testing matrix

Do not say a host is supported until a real connector has completed all tests below. A server can be protocol-correct and still be blocked by a host plan, connector UI, OAuth policy, or write-tool restrictions.

| Host | Test | Pass criteria | Status |
|---|---|---|---|
| Claude | Add remote custom connector using `/mcp`; approve OAuth | Tools list; create/save plan; `next_questions`; `submit_answers`; report link | Not tested |
| ChatGPT | Developer mode / remote MCP connector | OAuth succeeds; write tools are callable; no read-only limitation | Not tested |
| Gemini | Add custom app by MCP URL | OAuth succeeds; tool calls persist across separate chats | Not tested |
| Perplexity | Add remote connector on eligible plan | OAuth succeeds; write tools callable; no prompt/result truncation | Not tested |

## Required test cases

1. Quick probe creates exactly 12 prompts: 4 informational, 4 consideration, 4 transactional.
2. Full probe creates exactly 36 prompts: 12 per intent.
3. `save_plan` rejects any target brand, alias, domain or competitor leakage in question text.
4. `save_plan` rejects missing product coverage, duplicate IDs, duplicates and near-duplicates.
5. In a fresh chat with memory disabled, `next_questions` returns no brand, domain, competitors, profile or report URL.
6. `submit_answers` rejects duplicate/unknown question IDs and invalid/private URLs.
7. Stop the run midway, close the chat, reopen it and call `next_questions`; only unanswered prompts should return.
8. `get_diagnosis_tasks` must not be available as a meaningful step until every prompt has been answered.
9. `submit_diagnosis` creates a report page with the sample report's layout and live data.
10. Open the report URL in a logged-out browser; anyone with the link can view it. Do not expose run codes.
11. Wait until the expiry window in a local test or update test fixture; Cron must delete expired rows.
12. Try a host with no web search and confirm `searched=false` plus empty sources are retained rather than fabricated.

## GTM experiment on X

Position it as an open beta / experiment, not a proven GEO ranking tool. Show the report and disclose that the connected model performs its own searches and self-reports results. Invite people to share which host they used and where setup or execution failed. Ask them not to post probe codes or private report links.

### Draft X post

I built a free GEO visibility probe as a remote MCP.

Connect it to the AI you already use, give it a website, and it runs neutral buyer questions to see:

- whether your brand gets recommended
- which competitors show up instead
- which sources the AI cites
- where your site is missing from the conversation

The connected AI does the searching on its own plan. No model API key or LLM bill on my side.

I'm testing it across Claude, ChatGPT, Gemini and Perplexity. If you try it, reply with the host you used and what broke.

Early beta. Visibility snapshot, not a ranking guarantee.
