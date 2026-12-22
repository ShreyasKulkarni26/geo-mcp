# GEO Probe

**Is your brand showing up when people ask AI what to buy?**

GEO Probe helps you understand how AI assistants discover, describe, and recommend your brand.

Find out:
- Whether AI recommends your brand.
- Which competitors appear instead.
- Which websites and sources influence AI recommendations.
- Which customer questions your brand is missing from.
- How accurately AI understands your products and business.

Get a structured visibility report based on real AI-generated answers.

## Get started

**Connect GEO Probe to your AI assistant.**

<https://geo-probe-mcp.hugo-fashion.workers.dev/mcp>

This is your MCP connection URL. Add it as a custom remote MCP connector in a compatible AI client and complete the OAuth authorization.

### Connect to Claude

1. Open [Claude Connectors](https://claude.ai/settings/connectors).
2. Select **Add → Add custom connector**.
3. Name it `GEO Probe`.
4. Paste the connection URL above.
5. Complete the authorization process.
6. Start a new conversation and enable GEO Probe from the connectors menu.

### Connect to ChatGPT

Custom remote MCP connections require an eligible ChatGPT Business or Enterprise/Edu workspace.

1. Open ChatGPT's app/plugin settings.
2. Add a custom MCP server.
3. Name it `GEO Probe`.
4. Paste the connection URL above.
5. Complete OAuth authorization.
6. Enable GEO Probe in your conversation.

Availability and setup options depend on your AI client's plan and settings.

---

## How to use GEO Probe

The entire process happens through conversations with your AI assistant.

### 1. Create your probe

Start with this prompt:

> Run a quick GEO visibility probe for https://yourwebsite.com. My target market is India and my category is [your category]. Inspect my website, identify my brand, products and competitors, and generate 12 neutral buyer questions. Show me the complete plan and wait for my approval.

Replace the example details with your own.

GEO Probe will help you create a set of questions that represent how potential customers search for, compare, and evaluate products or services in your category.

You can choose:
- **Quick probe:** 12 questions.
- **Full probe:** 36 questions.

Review the questions before approving the plan.

### 2. Run the questions

After your plan is saved, GEO Probe will instruct you to conduct a blind research phase.

This is important for unbiased results.

1. Open a completely fresh AI conversation.
2. Disable memory and past-chat retrieval.
3. Do not mention your brand, website, or competitors.
4. Ask the questions provided by GEO Probe, individually.
5. Save the complete answers and their cited URLs.

Don't edit the responses or ask the AI to recommend your brand.

The objective is to see what AI naturally recommends when a potential customer asks a question.

### 3. Submit your observations

Return to your original GEO Probe conversation.

Ask:

> Help me submit the answers and sources from my blind research run. Let's process them in batches.

GEO Probe will collect the observations and track your progress.

You can resume by asking it for the next unanswered questions.

### 4. Generate your diagnosis

Once all answers have been submitted, ask:

> Generate the diagnosis tasks for my probe and help me complete them.

Your AI assistant will help investigate missed questions, competitor recommendations, brand claims, and website improvements.

### 5. Get your report

Once diagnosis is complete, GEO Probe publishes your hosted report.

You'll receive a shareable URL that you can open in your browser or send to your team.

---

## Available tools

GEO Probe has seven tools that work together to complete your analysis.

| Tool | What it does |
|---|---|
| `create_probe` | Creates your probe and drafts neutral buyer questions. |
| `save_plan` | Saves your approved question plan. |
| `next_questions` | Gives you the next unanswered questions for blind research. |
| `submit_answers` | Submits AI answers, recommendations and cited sources. |
| `get_diagnosis_tasks` | Prepares your brand visibility diagnosis. |
| `submit_diagnosis` | Submits diagnosis findings and publishes your report. |
| `audit_site` | Generates a website checklist for further inspection. |

You don't need to call these tools manually. Just tell your AI assistant what you want to do, and it can use the appropriate tools.

---

## What does your report show?

Your report turns the collected observations into actionable insights.

It includes:

- **Brand appearance:** How frequently your brand appears in AI-generated answers.
- **Share of voice:** Your brand's mentions compared with other brands.
- **Average position:** Where your brand appears when it is recommended.
- **Competitor visibility:** Which competitors are appearing instead.
- **Intent breakdown:** How visibility changes across different types of buyer questions.
- **Source mix:** The types of websites cited in AI answers.
- **Lost questions:** Valuable customer questions where your brand is missing.
- **Cited domains:** Websites influencing the answers.
- **Question traces:** The original answers and sources behind the findings.
- **Brand fact checks:** Whether AI accurately describes your business.
- **Site checklist:** Potential website and content improvements.

[View a sample report](https://geo-probe-mcp.hugo-fashion.workers.dev/sample-report)

---

## What can you analyse?

The current version is primarily designed for website/domain-level visibility analysis.

You can investigate how your brand appears across questions about your category, products, services and competitors.

Dedicated product-level analysis and individual product listing analysis are not yet separate supported modes.

## A few things to know

- GEO Probe is a public beta.
- Your AI assistant performs the actual research using its own capabilities and account.
- Results represent a snapshot of the questions and answers collected, not universal AI search rankings.
- Different AI models, locations and prompts can produce different results.
- Search activity and citations are reported by the connected AI;

---

## Landing page & signups

The free-access landing page is served at the Worker root: <https://geo-probe-mcp.hugo-fashion.workers.dev/>.

Signups are validated and stored in the D1 `signups` table via `POST /api/signup` (idempotent by email, rate-limited). To view or export registrations:

- Open `/signups` and paste `SIGNUP_ADMIN_TOKEN` (a Worker secret set with `npx wrangler secret put SIGNUP_ADMIN_TOKEN`).
- Or call `GET /api/signups` / `GET /api/signups?format=csv` with `Authorization: Bearer <SIGNUP_ADMIN_TOKEN>`.
- Or query D1 directly: `npx wrangler d1 execute geo-probe --remote --command "SELECT * FROM signups ORDER BY created_at DESC"`.

Other static pages: `/handoff` (v2 handoff report), `/visibility-report` (Flipkart example), `/sample-report` (sample data).
