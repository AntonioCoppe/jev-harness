# verify-gate

**Shape:** Verdict over (request, model output, tool call, **shell command**, content, diff) — allow/revise/block/ask, grounded?, injection?, irreversible?

**Equation:** bad ships / irreversible exec / poisoned context = **$ + recovery latency**.

Recipes: `llm-verifier`, `ship-gate` (proof: suppress on low confidence), `injection-check`, `tool-call-allowlist`, `shell-command-gate` (fx-style CLI string gate), `agent-stuck-drift` (Foreman-style stuck/drift/tests/progress), `pr-risk-gate` (jev-review-shaped PR/diff severity), `done-claim-check` (jev-belay-shaped Stop hook), `citation-support` (claim vs cited passage), `invoice-match-gate` (invoice vs PO/vendor/history), `agent-trace-review` (post-run breach/completion review), `convention-lint` (plain-language team conventions in CI), `policy-doc-check` (batched compliance checklist), `edge-content-mod`, `leaked-thinking-gate` (Discord draft leaked-thinking gate plus chat-line memory gate).

**2027-01-02 (ecosystem sync #18):** added option-order-bias-audit (verify-gate) from the public jev-llm.com option-order bias audit demo: one request with rollout_verdict (ship_as_is / average_both_orders / block_model), primacy_bias_detected, and order_stability_score. At >= 0.85 with no primacy bias, apply the rollout verdict. ship_as_is only if every segment is within the caller's hard delta limit. 0.60-0.85 or primacy bias detected does not ship as is. < 0.60, missing paired runs, or a Jev error holds the release.
