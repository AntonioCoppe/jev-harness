# confidence-front-door

**Shape:** Cheap typed call(s) classify intent/difficulty/risk; code routes by confidence bands.

**Equation:** tokens / tickets / pages routed wrong = **$ + latency** (or pager wake time).

Recipes: `model-router`, `model-cost-router` (proof: % routed cheap), `alert-gate`, `inbox-triage`, `incident-severity`, `oncall-page`., `cyber-alert-triage`, `expense-approval`, `claims-triage`, `taxonomy-rollup` (fine label or roll up to parent)

**2027-01-01 (ecosystem sync #15):** added screenshot-calendar-gating from the public jev-llm.com screenshot calendar gating demo.

**2027-01-01 (ecosystem sync #16):** added task-shift-routing (confidence-front-door) from the public jev-llm.com mid-thread task-shift routing demo: one request with task_shift (same_task / partial_shift / new_task), shift_degree, and reroute_mid_thread. Bands on the chosen task_shift probability: >= 0.85 reroute when task_shift is new_task or reroute_mid_thread is reroute, otherwise keep; 0.60-0.85 keeps the current model unless task_shift is partial_shift and the new message's task type maps to a different route; < 0.60 keeps the current route and logs for review. The page calls the gated value the shift probability and does not say whether that is the chosen-option probability or confidence.
