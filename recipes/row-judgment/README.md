# row-judgment

*(alias: `structured-data-filter`)* — seed: iam_zachi Postgres `jev()`.

**Shape:** Map the same NL predicate over many rows/items; per-item Noul/Score/Choice + threshold/cache.

Recipes: `row-semantic-match`, `passage-keep-drop` (RAG passage filter before generation). Also `chat-filter` (live chat filter: category Choice + toxic / spoiler Nouls per message → show / highlight / dim / hide / blur, Twitch chat filter cookbook shape).

**Batch helpers:** `mapRows` / `batchFilterRows` — concurrency pool + in-memory cache keyed by `hash(row)+predicate`.

```ts
import { DecisionHarness, batchFilterRows, mapRows } from "jev-harness";

const harness = new DecisionHarness();
const included = await batchFilterRows(harness, rows, "could work from home", {
  concurrency: 8,
  cache: new Map(), // reuse across calls
});
```

**2027-01-01 (ecosystem sync #17):** added `page-clutter-removal` (row-judgment) from the public jev-llm.com page clutter removal demo: one request with page_action (remove / keep / unsure), is_clutter, disruption_level, and safe_reusable_rule. Hide only when page_action is remove at >= 0.90 and is_clutter >= 0.85; also offer a reusable site rule when safe_reusable_rule >= 0.85. 0.60-0.90 highlights a remove candidate and otherwise keeps the block. < 0.60, unsure, or a user-triggered dialog keeps the block.

