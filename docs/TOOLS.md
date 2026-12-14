# MCP tool contract

| Tool | Phase | Purpose |
|---|---|---|
| `create_probe` | Plan | Create a probe; return site-reading and profile/question instructions |
| `save_plan` | Plan | Validate and freeze the user-approved profile and neutral questions |
| `next_questions` | Blind run | Return up to three unanswered neutral questions only |
| `submit_answers` | Blind run | Store ranked recommendations and citations |
| `get_diagnosis_tasks` | Diagnose | Return missed prompts and fact-check/site-audit tasks |
| `submit_diagnosis` | Diagnose | Save diagnosis and finalize the hosted report |
| `audit_site` | Audit | Return zero-key checklist for the connected AI to inspect |

## Required blind-run isolation

Use a new conversation with memory and past-chat retrieval disabled. The blind phase tools never return the profile, target domain, competitors or report URL. Do not put the target brand in the phase-2 user prompt. Search results may still be influenced by prior queries in the same phase-2 conversation, so the tool batches only three prompts and the report warns about snapshot limitations.
