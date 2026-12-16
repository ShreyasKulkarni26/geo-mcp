# MCP tool contract — guided workflow v2

| Tool | Phase | Purpose | What the user should do next |
|---|---|---|---|
| `create_probe` | 1. Plan | Create a probe; return site-reading and profile/question instructions. | Review the profile, competitors and questions; then approve with `save_plan`. |
| `save_plan` | 1 → 2 | Validate and freeze the approved profile and neutral questions. | Start a fresh, memory-disabled conversation. Copy only the Run Code there and call `next_questions`. |
| `next_questions` | 2. Blind run | Return up to three unanswered neutral questions and progress. | Research the batch and submit it with `submit_answers`; repeat until complete. |
| `submit_answers` | 2. Blind run | Store ranked recommendations and cited sources; return progress. | Continue with `next_questions`, or return to the original chat when all answers are in. |
| `get_diagnosis_tasks` | 3. Diagnose | Return missed prompts, brand claims and site audit tasks. | Inspect the actual site and submit evidence-backed findings. |
| `submit_diagnosis` | 4. Report | Save diagnosis and finalize the hosted report. | Open and share the report URL carefully. |
| `audit_site` | Optional audit | Return a zero-key checklist for the connected AI to inspect. | Inspect each item and distinguish checked from not checked. |

## Probe ID vs Run Code

- **Probe ID** identifies the analysis. Keep it in the original planning conversation and use it with diagnosis tools.
- **Run Code** authorizes the isolated blind run. Use it in the fresh research conversation and when submitting blind-run answers.
- Never treat the two codes as interchangeable. Never share the Run Code with report viewers.

## Required blind-run isolation

After `save_plan`, use a new conversation with memory and past-chat retrieval disabled where possible. In that conversation, provide only the Run Code. Do not paste the Probe ID, target brand, domain, competitors, profile, question plan or planning-chat history. The blind-phase tools must continue to return no target brand, domain, competitors, profile, diagnosis or report URL.

## Progress contract

Workflow responses expose a `workflow` object with phase, status and (where meaningful) completed, total, remaining and progress percentage. Responses also expose `next_action` to state the next tool, required fields and the user's immediate task. Existing response fields remain present for backward compatibility.

## Recovery behavior

Errors include a plain-language `recovery` suggestion. `next_questions` is the source of truth for unanswered question IDs. The Run Code is stored as a hash and cannot be recovered from the server; users must retrieve it from the original `create_probe` or `save_plan` response. Probes expire after 30 days.
