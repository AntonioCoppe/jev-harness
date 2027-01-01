# Recipes remapped to empirical taxonomy

**Status: remapped** (2026-09-17 ET); crazy-fast packs stubbed / landed.

Folders under `recipes/` use stable category IDs from `research/taxonomy.md`.

| Folder | Contents |
|---|---|
| `candidate-action-selection/` | candidate-action-select, browser-next-action, tool-picker, tool-arg-dispatch, skill-roster-pick, stop-or-continue, esports-reflex |
| `row-judgment/` | row-semantic-match, passage-keep-drop, chat-filter, page-clutter-removal (+ batch helpers) |
| `confidence-front-door/` | model-router, alert-gate, inbox-triage, incident-severity, oncall-page, cyber-alert-triage, expense-approval, claims-triage, taxonomy-rollup |
| `verify-gate/` | llm-verifier, injection-check, tool-call-allowlist, ship-gate, shell-command-gate, agent-stuck-drift, pr-risk-gate, done-claim-check, citation-support, invoice-match-gate, agent-trace-review, convention-lint, policy-doc-check, edge-content-mod, option-order-bias-audit |
| `composite-rubric/` | rubric-scorer, swarm-consensus, entity-pair-merge, collapse-duplicates |
| `live-multi-judgment/` | typewriter-panel, ticket-fanout, notes-coverage-tick |
| `semantic-find/` | line-semantic-find, span-pick |
| `high-freq-reflex/` | mm-buy-sell, hot-path-allow, order-allow-deny, fraud-score-gate, rtb-bid-gate |
| `agent-comm-harness/` | who-speaks-next, tool-gate, tool-exec-gate, message-route, swarm-consensus re-export *(pack)* |
| `prediction-market-gate/` | prediction-market-gate *(high-freq-reflex shape)* |
| `sports-bet-gate/` | sports-bet-gate *(high-freq-reflex shape)* |
| `rtb-bid-gate/` | alias re-export → high-freq-reflex/rtb-bid-gate |

Crazy-fast map: `research/crazy-fast-decisions.md`. Catalog `category` values match taxonomy IDs.

**2026-09-18:** added `shell-command-gate` (verify-gate) + `keystroke-launcher` (candidate-action-selection) for weekend proof demos.

**2026-09-18 (ecosystem sync #1):** added `agent-stuck-drift` (verify-gate) — Foreman-shaped stuck/drift/tests/progress supervisor.

**2026-09-18 (ecosystem sync #2):** added `pr-risk-gate` (verify-gate) — jev-review-shaped PR/diff severity → merge_ok / request_changes / block.

**2026-09-18 (ecosystem sync #3):** added `skill-roster-pick` (candidate-action-selection) — skill_suggestion / SkillRanker-shaped roster Choice + need/fit → suggest or abstain.

**2026-09-25 (ecosystem sync #4):** added `done-claim-check`, `citation-support`, `invoice-match-gate` (verify-gate) and `passage-keep-drop` (row-judgment).

**2026-09-25 (ecosystem sync #5):** added `tool-arg-dispatch` (candidate-action-selection), `expense-approval`, `claims-triage`, `taxonomy-rollup` (confidence-front-door), `entity-pair-merge` (composite-rubric), `agent-trace-review`, `convention-lint`, `policy-doc-check` (verify-gate).

**2026-12-16 (ecosystem sync #6):** added `collapse-duplicates` (composite-rubric) — TypeSafe "collapse duplicates" pattern: one Noul per pair, keep the first of each set of copies (threshold 0.7).

**2026-12-18 (ecosystem sync #7):** added `notes-coverage-tick` (live-multi-judgment) — TypeSafe Intelliprompter cookbook: one Score per not-yet-covered criterion over the transcript so far, covered when the 1-5 display score reaches 2.5, covered stays covered.

**2026-12-18 (ecosystem sync #8):** added `chat-filter` (row-judgment) — TypeSafe Twitch chat filter cookbook: category Choice + toxic / spoiler Nouls per message, code applies toxic hide (0.7) → category hide → spoiler blur (0.7) → category rule.

**2026-12-18 (ecosystem sync #9):** added `generative-ui` (live-multi-judgment) — TypeSafe "Generative UI with Jev" demo: one Noul per component + out-of-scope Noul + field Choices + "value given" Nouls per typing pause; code applies the truth table show (> 0.7) / chip (0.3–0.7) / hide, LLM offer or keep typing when nothing shows, and fills a field only when its component shows and its said Noul > 0.7.

**2026-12-25 (ecosystem sync #11):** added prompt-coach (live-multi-judgment) from sfrieson/prompt-coach: one request with 16 Nouls and one size Score over a draft agent prompt; code applies 0.6/0.4 hysteresis, combines answers into seven checklist parts, and uses task size to decide which parts are required, worth adding, or optional. is_task below 0.4 means not_a_task.

**2026-12-25 (ecosystem sync #13):** added leaked-thinking-gate (verify-gate) from the public jev-llm.com Discord leaked-thinking gate demo: one request with reply_action, leaked_thinking, and memory_action Choices. Code applies the published bands on the chosen-option probability: >= 0.85 apply, 0.60-0.85 hold, < 0.60 or reply_action review holds both the draft and the memory line.

**2026-12-26 (ecosystem sync #14):** added z-machine-parser (candidate-action-selection) from the public jev-llm.com Z-machine text adventure demo: one request with verb Choice, target Choice, command_fit Score, and needs_clarification Noul. Code uses the chosen verb probability for the published bands: >= 0.85 execute, 0.60-0.85 execute only examine/move else preview, < 0.60 or needs_clarification high asks the player. The page does not publish a numeric cutoff for clarification high; the recipe treats >= 0.5 as high.

**2027-01-01 (ecosystem sync #15):** added screenshot-calendar-gating (confidence-front-door) from the public jev-llm.com screenshot calendar gating demo: one request with calendar_action (auto_add / confirm_with_user / skip), has_complete_event, ambiguity_risk, and needs_timezone_check. Auto-add only when the chosen calendar_action is auto_add at >= 0.90, has_complete_event >= 0.90, and needs_timezone_check < 0.25. 0.60-0.90 opens a confirmation card. Below 0.60, confirm_with_user opens a manual edit sheet and skip dismisses. A low-confidence auto_add is mapped to manual_edit because the page says not to auto-write and does not name that case.

**2027-01-01 (ecosystem sync #16):** added task-shift-routing (confidence-front-door) from the public jev-llm.com mid-thread task-shift routing demo: one request with task_shift (same_task / partial_shift / new_task), shift_degree, and reroute_mid_thread. Bands on the chosen task_shift probability: >= 0.85 reroute when task_shift is new_task or reroute_mid_thread is reroute, otherwise keep; 0.60-0.85 keeps the current model unless task_shift is partial_shift and the new message's task type maps to a different route; < 0.60 keeps the current route and logs for review. The page calls the gated value the shift probability and does not say whether that is the chosen-option probability or confidence.

**2027-01-01 (ecosystem sync #17):** added `page-clutter-removal` (row-judgment) from the public jev-llm.com page clutter removal demo: one request with page_action (remove / keep / unsure), is_clutter, disruption_level, and safe_reusable_rule. Hide only when page_action is remove at >= 0.90 and is_clutter >= 0.85; also offer a reusable site rule when safe_reusable_rule >= 0.85. 0.60-0.90 highlights a remove candidate and otherwise keeps the block. < 0.60, unsure, or a user-triggered dialog keeps the block.


**2027-01-02 (ecosystem sync #18):** added option-order-bias-audit (verify-gate) from the public jev-llm.com option-order bias audit demo: one request with rollout_verdict (ship_as_is / average_both_orders / block_model), primacy_bias_detected, and order_stability_score. At >= 0.85 with no primacy bias, apply the rollout verdict. ship_as_is only if every segment is within the caller's hard delta limit. 0.60-0.85 or primacy bias detected does not ship as is. < 0.60, missing paired runs, or a Jev error holds the release.
