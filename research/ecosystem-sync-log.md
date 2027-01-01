# Ecosystem sync log

Standing routine: scan taxonomy + catalog + latest X/use-case research, pick ≤1 high-value recipe gap with public demos + DecisionHarness fit, ship or explain skip.

Hard rules: no invented APIs/numbers; not `/compact`; community metrics ≠ ours.

---

## 2026-09-18 ET — sync #1 (first run)

**Time:** Fri Sep 18, 2026 ~10:45 ET (America/Toronto)

### Inputs read
- `research/taxonomy.md`
- `recipes/catalog.ts`
- `research/x-usecases-LATEST.md` (~10:15 ET same day)
- `research/excitement-themes-LATEST.md`

### Quick web scan (newer than docs?)
- [awesomejev.com](https://awesomejev.com/) still stamped **Refreshed 2026-09-17** (410 entries / 10,093★ snapshot) — no newer catalog day than the LATEST docs.
- Confirmed public Foreman evidence via fxtwitter: [@JoshARosen/2100573432089866717](https://x.com/JoshARosen/status/2100573432089866717) (likes/bookmarks/views as of fetch; **community metrics ≠ ours**).
- GitHub [thruwire/foreman](https://github.com/thruwire/foreman) still the primary OSS supervisor demo.
- Adjacent agent-tooling (pi-warden stuck loops, pi-agent-foreman, harnessjudge, limpet) reinforces the same **verify-gate supervisor** shape — not new taxonomy roots.
- Skipped for this sync: SQL UDF packaging, Crowdcheck persona blast, HA/IoT, voice turn-end, Workers AI binding, high-freq Polymarket/sports/RTB/fraud (stubs; measured public demos still thin), compaction (out of scope).

### Gap chosen (1)
**`agent-stuck-drift`** (`verify-gate`) — Foreman-shaped pack: `stuck` + `drifted` + `progress` + `tests_pass` + disposition → `continue` / `nudge` / `recover` / `stop_review` with `goal` + `trace_tail` + `test_summary` state.

**Why this over others**
- Explicit gap in `x-usecases-LATEST.md` §4 (“Agent factory supervisor (Foreman)”).
- Taxonomy P1 stub `agent-stuck-drift` already named; public demo exists.
- **Not** covered by `shell-command-gate` / `keystroke-launcher` (shipped earlier today for weekend proofs).
- Distinct from thinner `stop-or-continue` (loop control only — no drift/tests/intervene pack).

### Shipped
- Recipe: `recipes/verify-gate/agent-stuck-drift.ts`
- Fixture: `eval/fixtures/agent-stuck-drift.jsonl`
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`, verify-gate README, `recipes/PENDING.md`
- `npm run build` + offline eval of that fixture (see commit message / CI notes)

### Not shipped (deferred)
- Postgres/DuckDB UDF contract (packaging, not DecisionHarness core)
- Persona/Crowdcheck multi-Score blast
- Chess/Gomoku tactical prefilter template (shape already in candidate-action)
- Live Polymarket / sports CLV / RTB measured demos (evidence still thin)


---

## 2026-09-18 ET — sync #2

**Time:** Fri Sep 18, 2026 ~12:45 ET (America/Toronto)

### Inputs read
- `research/ecosystem-sync-log.md` (sync #1)
- `recipes/catalog.ts`
- `research/x-usecases-LATEST.md` (~10:15 ET same day)
- `research/taxonomy.md` (verify-gate stub `pr-risk-gate`)

### Quick web scan (newer than sync #1?)
- [awesomejev.com](https://awesomejev.com/) now stamped **Refreshed 2026-09-18** — **485 entries / 21,175★** (was 410 / 10,093★ on 09-17 snapshot in LATEST docs). Catalog growth, not our metrics.
- Confirmed public PR-review evidence: [devagrawal09/jev-review](https://github.com/devagrawal09/jev-review) README documents staged workflow `Noul risk matrix → Choice/Score file profiles → evidence → mechanism → Score severity → conditional Choice reviewer routing`; screens correctness / security / reliability / compatibility / test coverage. GitHub ★~247 at fetch (community ≠ ours).
- Adjacent: NiazMorshed2007/jev-review MCP, raihankhan-rk/diffjury (“PR risk router”), check-risk CLI — same verify-gate PR/diff shape.
- Crowdcheck live site still persona blast demo (no new measured packaging for a recipe this sync).
- Skipped: SQL/DuckDB UDF contract (packaging ≠ DecisionHarness core); email triage at scale (inbox-triage already shipped; Ryan Vogel still secondary cite only); prediction-market / sports / RTB live measured demos still thin; compaction (out of scope); persona Score blast (Crowdcheck exists but multi-persona pack not clearly a DecisionHarness gap over composite-rubric).

### Gap chosen (1)
**`pr-risk-gate`** (`verify-gate`) — taxonomy P1 stub + jev-review deepening: `risk` + `severity` + `secrets` + `security_issue` + `test_gap` + `correctness` + `disposition` → `merge_ok` / `request_changes` / `block`.

**Why this over others**
- Explicit taxonomy stub + gap callout in `x-usecases-LATEST.md` §4 (jev-review / PR risk).
- Public OSS demo with documented staged judgments (not invented).
- **Not** covered by `ship-gate` / `llm-verifier` (output strings) or `agent-stuck-drift` (agent supervisor) or `shell-command-gate` (CLI allow/deny).

### Shipped
- Recipe: `recipes/verify-gate/pr-risk-gate.ts`
- Fixture: `eval/fixtures/pr-risk-gate.jsonl`
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`, verify-gate README, `recipes/PENDING.md`
- `npm run build` + offline eval of that fixture (see commit)

### Not shipped (deferred)
- Postgres/DuckDB UDF contract note (still packaging)
- Persona/Crowdcheck multi-Score blast
- Email thread/webhook scale demo beyond `inbox-triage`
- Live Polymarket / Kalshi measured fixtures


---

## 2026-09-18 ET — sync #3

**Time:** Fri Sep 18, 2026 ~2:46 ET (America/Toronto)

### Inputs read
- `research/ecosystem-sync-log.md` (sync #1 + #2)
- `recipes/catalog.ts`
- `research/taxonomy.md` (P0 stub `skill-roster-pick`; P1 `citation-support`)
- `recipes/PENDING.md`

### Quick web scan (newer than sync #2?)
- [awesomejev.com](https://awesomejev.com/) stamped **Refreshed 2026-09-18** — **488 entries / 21,644★** (was 485 / 21,175★ at sync #2 ~12:45 ET). Catalog growth, not our metrics.
- Confirmed public skill-routing evidence: [Dicklesworthstone/skillranker](https://github.com/Dicklesworthstone/skillranker) README documents Jev-backed next-step skill ranking (needs_skill gate + Choice over roster + fit / abstain; builds on TypeSafe skill_suggestion cookbook). GitHub ★~43 at fetch (community ≠ ours).
- Adjacent (same shape, not new roots): jev-skill-gate, typesafe-skill-router / typesafe-mod, skill-router listings on awesomejev § Agent tooling.
- Fresh GitHub noise since sync #2 mostly thin 0★ packaging (sqlite-jev, bouncer, noulgate, job matchers) — overlaps existing row-judgment / tool-gate / model-router rather than new DecisionHarness gaps.
- Skipped: compaction (`fast-jev-compaction` / winnow / yoshi — out of scope); SQL/Postgres/SQLite UDF packaging; Crowdcheck persona Score blast; citation-support (taxonomy P1 + cookbook, but weaker priority than P0 skill-roster this run); high-freq Polymarket/sports/RTB live measured demos still thin; HA/IoT / voice turn-end.

### Gap chosen (1)
**`skill-roster-pick`** (`candidate-action-selection`) — taxonomy P0 stub + skill_suggestion / SkillRanker deepening: Choice over skill roster + `needs_skill` + `fits_top` → `<skill-id>` / `none`.

**Why this over others**
- Explicit taxonomy P0 stub (`skill-roster-pick`) + official skill_suggestion cookbook cite.
- Public OSS demo with documented need/fit/abstain workflow (not invented).
- **Not** covered by `tool-picker` (tools ≠ SKILL.md procedures) or `who-speaks-next` / `stop-or-continue`.
- Higher priority than deferred `citation-support` this sync.

### Shipped
- Recipe: `recipes/candidate-action-selection/skill-roster-pick.ts`
- Fixture: `eval/fixtures/skill-roster-pick.jsonl`
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`, candidate-action-selection README, `recipes/PENDING.md`
- `npm run build` + offline eval of that fixture (see commit)

### Not shipped (deferred)
- citation-support (verify-gate P1 stub; keep for a later sync)
- Postgres/DuckDB/SQLite UDF contract (packaging ≠ DecisionHarness core)
- Persona/Crowdcheck multi-Score blast
- Compaction / context-sieve plugins (out of scope)
- Live Polymarket / Kalshi / RTB measured fixtures

### Proof note
- `skill-roster-pick` has offline fixtures only — **no** live measured wall under `demos/proof/multi/` yet. Next proof candidate when a TypeSafe API key + recording pass is available (do not invent timings).
- Existing multi-use-case proof pack still measuring: NL row filter, shell gate, keystroke launcher, alert gate, model cost router (our numbers only).


---

## 2026-09-25 ET — sync #4 (multi-gap)

**Requested scope:** find latest public Jev use cases (web, X, Reddit) and add the uncovered ones to the harness.

### Access note
- This run's network policy blocked awesomejev.com, docs.typesafe.ai, x.com / fxtwitter, reddit.com, and most blogs (MindStudio, AY Automate, Substack, MarkTechPost). Evidence below comes from web-search snippets plus GitHub READMEs (reachable). X/Reddit threads were **not** read directly.

### Sources scanned
- [Anil-matcha/awesome-jev-by-typesafe](https://github.com/Anil-matcha/awesome-jev-by-typesafe) — 31 official use-case patterns + ~70 community builds.
- [AbdelStark/awesome-typesafe-jev](https://github.com/AbdelStark/awesome-typesafe-jev) — source-backed community list.
- Web search: MarkTechPost launch coverage (2026-09-19), Firecrawl / LangChain / Beam / flaviocopes explainers, X trending pages.

### Gaps chosen (4)
| Recipe | Category | Public evidence |
|---|---|---|
| `done-claim-check` | verify-gate | [valentynkit/jev-belay](https://github.com/valentynkit/jev-belay) (Claude Code Stop hook, 4-question call), [qkal/Canny](https://github.com/qkal/Canny) |
| `citation-support` | verify-gate | taxonomy P1 stub (deferred at syncs #1–#3); TypeSafe citation_check cookbook; [MarissaFamularo/citation-verifier](https://github.com/MarissaFamularo/citation-verifier) |
| `invoice-match-gate` | verify-gate | TypeSafe “Invoice matching and payment controls” use case ([evals.typesafe.ai/invoice_processing](https://evals.typesafe.ai/invoice_processing)) |
| `passage-keep-drop` | row-judgment | taxonomy P0 stub; classifying_rag_passages cookbook; [WiktorB2004/llama-index-jev](https://github.com/WiktorB2004/llama-index-jev) |

### Shipped
- Recipes + offline fixtures (4 cases each), wired into `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`, category READMEs, `recipes/PENDING.md`.
- `npm run build` clean; full offline eval 171/171 passing.
- No live timings added (no API key run).

### Seen but not shipped (already covered or thin)
- Commit-message vs diff check (jev-commit), pre-push secret scan (Jev-Git) — close to `pr-risk-gate`.
- Tool-call deny/ask/allow (Jev-Guard, r2r-Jev) — covered by `tool-exec-gate` / `tool-call-allowlist`.
- Model/reasoning routers (JevRouter, Switchboard, Jevonian, Jev Auto Router) — covered by `model-router` / `model-cost-router`.
- Semantic grep/find/SQL (nlgrep, jgrep, jfind, JevQL, Pg-Jev, DuckDB-Jev) — covered by `row-semantic-match` / `line-semantic-find`.
- Feed slop / spoiler / sponsor filters (Jev-Slop-Guard, PlotVeil, Jev-Skip) — near `edge-content-mod`; possible future `feed-item-filter`.
- Expense-claim approval, insurance claims triage, agent-trace observability, entity alignment — official use cases; candidates for a later sync.
- Game/robotics control (Pokemon Red, Jev-Drone, Snake, Chess) — covered by `esports-reflex` / `candidate-action-select`.


---

## 2026-09-25 ET — sync #5 (top-8 follow-up)

**Requested scope:** implement the 8 strongest uncovered candidates from sync #4's "seen but not shipped" research (same sources; no new scan).

| Recipe | Category | Evidence |
|---|---|---|
| `tool-arg-dispatch` | candidate-action-selection | TypeSafe function_calling cookbook / "Typed function and tool dispatch"; taxonomy stub |
| `agent-trace-review` | verify-gate | "Agent-trace observability" use case; Jev Logs; [agent-beacon](https://github.com/Asymptote-Labs/agent-beacon) |
| `expense-approval` | confidence-front-door | "Expense-claim approval" use case |
| `claims-triage` | confidence-front-door | "Confidence-aware insurance claims triage" use case |
| `entity-pair-merge` | composite-rubric | entity_alignment cookbook; taxonomy stub |
| `taxonomy-rollup` | confidence-front-door | "High-cardinality / confidence-aware hierarchical classification" use cases; Jev-Tree |
| `convention-lint` | verify-gate | "Semantic code and writing linting" use case; Jev-Pref; Jev.nvim |
| `policy-doc-check` | verify-gate | "Policy, compliance, and document verification" + "Batched regulatory review" use cases |

### Shipped
- 8 recipes + offline fixtures (3–4 cases each), wired into catalog / index / eval CLI / category READMEs / PENDING.
- Each recipe exports its `decide*` function; the eval CLI reuses it instead of duplicating thresholds.
- `npm run build` clean; full offline eval 199/199. No live timings.

### Still deferred (from sync #4 medium list)
- Search rerank, extraction cascade, self-consistency, multi-action customer service, smart-home commands, feed filter, commit-vs-diff, wake gate, translation QC, dataset curation, topic tagging.
- Harness feature: per-question confidence-threshold fitting from labeled fixtures (Jevcal / Janus).

---

## 2026-12-16 — sync #6

**Time:** Wed Dec 16, 2026 ~20:40 Europe/Rome.

**Earlier run today:** an earlier sync run on Dec 16 (~16:40–16:53 Rome) prepared `collapse-duplicates` (recipe, catalog / index / eval wiring, fixture) and reported build clean, fixture 4/4, full offline eval 203/203, but could not push (it believed there was no GitHub login) and did not log. Its source tree was lost; only compiled `dist/` survived. This run rebuilt the recipe from that compiled output on top of `origin/main` (1a3dd4a) and pushed it. GitHub push access works now.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #5, 2026-09-25)
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Surviving compiled output from the earlier Dec 16 run (`collapse-duplicates.js` / `.d.ts`, `catalog.js`, `index.js`, `eval/cli.js`)

### Sources scanned
- [TypeSafe "Collapse duplicates" pattern](https://docs.typesafe.ai/patterns/collapse-duplicates): one Noul per pair, "is the later item a copy of the earlier one?", all pairs in one request; code walks items in rank order and keeps each unless it is a copy (Noul >= 0.7) of an item already kept. Also [Answers from web search cookbook, step 3](https://docs.typesafe.ai/cookbooks/web_search_answers) and the [Web search answers demo](https://docs.typesafe.ai/demos/web-search-answers).
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): 7 patterns (collapse duplicates is the newest), 28 cookbooks, 5 Made-with-Jev demos. Model changelog latest entry is Jev 1.14 (Oct 14, 2026).
- [awesomejev.com](https://awesomejev.com/): "6b4348b · 2026-12-16 · 1777 entries" (community count, not ours). Its source registry ([RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev) `data/registry.json`, 7,413 entries) was filtered by `firstSeen` >= 2026-12-13 (92 entries) and = 2026-12-16.
- GitHub search: repos matching `jev` / `typesafe` sorted by update time, repos created since 2026-09-25 sorted by stars, and dedupe/duplicate searches.
- Public X via fxtwitter: [@typesafeai timeline](https://x.com/typesafeai), Dec 3 – Dec 15 posts. user-X MCP not used.

### Reconstruction check
- Rebuilt `recipes/composite-rubric/collapse-duplicates.ts` in the repo's recipe style. After `npm run build`, the whole `dist/` tree is byte-identical to the earlier run's compiled output (recipe `.js` and `.d.ts`, catalog, index, eval CLI).
- Matches the pattern page: pair keys `<later>_copies_<earlier>`, the same true/false criteria text, threshold 0.7, keeps the first of each set of copies, and only compares against already-kept items. One adaptation: the recipe's state key is `items` (pattern page uses `results`), so the question text reads `` `items` entry "<later>" is a copy of `items` entry "<earlier>" ``.
- The earlier fixture file did not survive, so `eval/fixtures/collapse-duplicates.jsonl` was recreated with 4 offline cases: the pattern page's worked example (its published pair answers, which are TypeSafe's, not ours) expecting `r1,r3`; distinct results that agree on facts (all kept); a copy of an already-dropped copy (kept, since dropped items are not references); and a borderline pair with low aggregate confidence (→ `review`).

### Gap chosen (1)
**`collapse-duplicates`** (`composite-rubric`) — public TypeSafe pattern with a cookbook and demo, a clean DecisionHarness fit (pairwise Noul fan-out combined by code), and not covered before (`entity-pair-merge` judges one record pair for merge / leave / curate; it does not collapse a list).

### Shipped
- Recipe: `recipes/composite-rubric/collapse-duplicates.ts`
- Fixture: `eval/fixtures/collapse-duplicates.jsonl` (4 cases)
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/composite-rubric/README.md` and `recipes/PENDING.md`
- `npm run build` clean; `collapse-duplicates` fixture 4/4; full offline eval 203/203 across 52 files (baseline on origin/main: 199/199 across 51 files). No live timings.

### Research: new since last log / earlier run (candidates for future runs, none shipped)
- Cookbooks not yet mapped to a recipe: simple memory system (worth-remembering gate), Intelliprompter (tick presenter notes from live transcript), Twitch chat filter (near `edge-content-mod`), shopping cart shrinking-options loop, infinite cardinality choice, structure recovery (autoformat). Search rerank, SDE cascade and self-consistency stay deferred from sync #4/#5.
- Image / Box cookbooks and demos (scanned vaccination record, OCR boxes, feeder-cam visit log): need image input support in recipes.
- Community (awesomejev first seen Dec 13–16): logo-hunt / visual search demos (Noul + Box, Set-of-Mark grids), feed / X timeline filters (`dfolloni82/x-filter`, `paolo-auletta/mute`), ranked reading lists (`Eliot5566/paper-radar`), bug hunting (`BillNDD/jev-bug-hunter`). No new community dedupe recipe that changes the collapse-duplicates design.
- @typesafeai posts Dec 12–15: LangChain tool-call gate (run / review / refuse), Pydantic AI assistant gating, DSPy policy-rule questions. These map onto existing gates (`tool-call-allowlist`, `tool-exec-gate`, `policy-doc-check`).

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `collapse-duplicates` (new this run), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. No timings recorded; needs a live run with `TYPESAFE_API_KEY`.

---

## 2026-12-18 — sync #7

**Time:** Fri Dec 18, 2026 ~00:35 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #6, 2026-12-16), including its "Research: new since last log" candidate list
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: clean clone on `origin/main` 6513950 (sync #6), clean after `git fetch`

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): still 7 patterns, 28 cookbooks, 5 Made-with-Jev demos (same set as sync #6). Read the candidate cookbooks in full or in part: [Intelliprompter](https://docs.typesafe.ai/cookbooks/intelliprompter), [Simple memory system](https://docs.typesafe.ai/cookbooks/basic_memory), [Twitch chat filter](https://docs.typesafe.ai/cookbooks/twitch_chat_filter), [Shopping cart](https://docs.typesafe.ai/cookbooks/cart_from_primitives), [Structure recovery](https://docs.typesafe.ai/cookbooks/autoformat), [Infinite cardinality choice](https://docs.typesafe.ai/cookbooks/infinite_cardinality_choice).
- [Model changelog](https://docs.typesafe.ai/changelog.md): new entry **Jev 1.16** (December 16, 2026, `jev-1.16.0`), first LTSafe model; improved images and long-context handling (both still opt-in); answers and probabilities can shift between versions, so thresholds tuned on 1.14 / 1.13 should be re-evaluated before migrating. Jev 1.14 and 1.13 stay available.
- [awesomejev.com](https://awesomejev.com/): "1321292 · 2026-12-17 · 1784 entries" (community count, not ours). Its source registry ([RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev) `data/registry.json`, 7,430 entries, generated 2026-12-17 14:42 UTC) filtered by `firstSeen` >= 2026-12-16: 45 entries (28 on Dec 16, 17 on Dec 17).
- GitHub search: repos matching `jev` sorted by update time, and `typesafe` repos created since 2026-12-15 sorted by stars.
- Public X: `api.fxtwitter.com` profile/timeline endpoints returned 404/500 this run, so @typesafeai and community posts were read through the public mirror [jev-x.com](https://jev-x.com/) (posts Dec 15–17) plus web search. user-X MCP not used.

### Gap chosen (1)
**`notes-coverage-tick`** (`live-multi-judgment`) — TypeSafe Intelliprompter cookbook with a demo video: the state is the full transcript so far, one Score per criterion not yet covered ("How completely has the speaker covered this criterion in `transcript`"), all in one request. Code marks a criterion covered when its score on the live app's 1–5 display scale (SDK score + 1) reaches 2.5, and a covered criterion stays covered and is left out of later ticks. Clean DecisionHarness fit (Score fan-out on one state, code owns the threshold and the one-way checklist), matches the `live-multi-judgment` shape (stream grows, independent Scores on the same state), and was not covered before (`policy-doc-check` checks requirements once; `typewriter-panel` scores fixed dimensions of a draft). Related community shape: [mgd34msu/meddpicc-wingman](https://github.com/mgd34msu/meddpicc-wingman) (live discovery call, checks off covered MEDDPICC elements), first seen in the registry on Dec 17.

### Shipped
- Recipe: `recipes/live-multi-judgment/notes-coverage-tick.ts` (one tick per call; the caller passes earlier ticks' covered ids back as `covered`)
- Fixture: `eval/fixtures/notes-coverage-tick.jsonl` (4 offline cases): cookbook tick 1 (only "Say its name" covered → `c_0_0`); cookbook tick 4 (c_1_1 reaches 3.36 → four covered); cookbook tick 5 (c_2_0 at 2.01, below 2.5 → unchanged); tick 2 answers with low mocked confidence (→ `review`). Transcript, criteria and scores in the cookbook cases are the cookbook's published replay (TypeSafe, `jev-1.14.0`, not ours); fixture scores are stored on the SDK 0–4 scale. Mocked confidences are fixture values, not published.
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/live-multi-judgment/README.md` and `recipes/PENDING.md`
- `npm run build` clean; `notes-coverage-tick` fixture 4/4; full offline eval 207/207 across 53 files (baseline on origin/main: 203/203 across 52 files). No live timings.

### Research: new since last log (candidates for future runs, none shipped)
- Cookbooks still not mapped to a recipe: simple memory system (worth-remembering Noul at 0.5 after each call, memories added to later calls; needs a memory store outside one decision), Twitch chat filter (category Choice + toxic / spoiler Nouls → show / highlight / dim / hide / blur; near `edge-content-mod`), shopping cart shrinking-options loop (multi-step), infinite cardinality choice (three-step Noul → Noul → Choice search), structure recovery (two sequential requests: stitch lines, then classify blocks). Search rerank, SDE cascade and self-consistency stay deferred.
- Image / Box cookbooks and demos (scanned vaccination record, OCR boxes, feeder-cam visit log): still need image input support in recipes. Jev 1.16 improves image handling, still opt-in.
- Jev 1.16 (Dec 16): model release, not a recipe. Its changelog warns that probabilities can shift between versions; recipe thresholds taken from docs written on `jev-1.14.0` may need re-checking on 1.16 in a live run.
- Community (awesomejev first seen Dec 16–17): more logo-hunt / visual search repos (need images); `nomanjack/smart-paste` (clipboard → form fields; possible span / field matching, near `span-pick`); `mgd34msu/meddpicc-wingman` (covered by this run's recipe shape); `jevgineer/jevhooks` (Claude Code shell command and turn-end checks; maps to `shell-command-gate`, `done-claim-check`); `qualixar/decision-layer` (task / tool / skill / review routing; maps to existing routers and gates); `ccastilhos/promptpacer` and `shark2202/jev-model-router` (effort / model routing; map to `model-router`); `grichardson36/beeper-spam-be-gone` (spam review; maps to `inbox-triage` / `edge-content-mod`); `yldm-ai/loom` (LLM writes copy, Jev judges; maps to verify gates). Feed / X timeline filters (`dfolloni82/x-filter`, `paolo-auletta/mute`, `musabgultekin/calmweb`) and ranked reading lists (`Eliot5566/paper-radar`) from sync #6 remain candidates.
- @typesafeai posts Dec 16: Jev 1.16 launch thread (LTS, workspaces, enterprise features, regional endpoints preview). No new decision pattern.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `notes-coverage-tick` (new this run), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. No timings recorded; needs a live run with `TYPESAFE_API_KEY`.

---

## 2026-12-18 — sync #8

**Time:** Fri Dec 18, 2026 ~16:45 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #7, 2026-12-18 ~00:35), including its "Research: new since last log" candidate list
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: fresh clone under `/workspace/jev-sync-dec18` on `origin/main` 1e6eaa1 (sync #7); the older `/workspace/jev-harness` checkout was not touched

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): still 7 patterns, 28 cookbooks, 5 Made-with-Jev demos (same set as sync #6/#7). Re-read the [Twitch chat filter](https://docs.typesafe.ai/cookbooks/twitch_chat_filter) and [Simple memory system](https://docs.typesafe.ai/cookbooks/basic_memory) cookbooks, and the section lists of [Shopping cart](https://docs.typesafe.ai/cookbooks/cart_from_primitives), [Infinite cardinality choice](https://docs.typesafe.ai/cookbooks/infinite_cardinality_choice) and [Structure recovery](https://docs.typesafe.ai/cookbooks/autoformat).
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026, `jev-1.16.0`). No new release.
- [awesomejev.com](https://awesomejev.com/): "70bf2c8 · 2026-12-18 · 1791 entries" (community count, not ours). Its source registry ([RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev) `data/registry.json`, 7,440 entries, generated 2026-12-18 14:17 UTC) filtered by `firstSeen` = 2026-12-18: 10 new entries (Dec 17 had 17, all listed by sync #7).
- GitHub search: repos matching `jev` and `typesafe` sorted by update time, and `jev` repos created since 2026-12-17 sorted by stars.
- Public X: `api.fxtwitter.com` still returns 404, so posts were read through the public mirror [jev-x.com](https://jev-x.com/) (popular picks; newest posts shown are Dec 17, none dated Dec 18 yet) plus web search. user-X MCP not used.

### Gap chosen (1)
**`chat-filter`** (`row-judgment`) — TypeSafe Twitch chat filter cookbook with a Chrome extension demo video: one request per chat message, state = stream (title, game) + message (user, text), three questions in that request: a category `Choice` (question / hype / conversation / backseat / spam), a `toxic` Noul and a `spoiler` Noul. Code applies three checks in order: toxic >= 0.7 → `hide (toxic)`; the category's rule is `hide` → `hide (<category>)`; spoiler >= 0.7 → `blur (spoiler)`; otherwise the category's rule (show / highlight / dim). Rules can change without a new request (the cookbook's QUIET rules hide hype and dim conversation). Clean DecisionHarness fit (one request, fan-out of one Choice and two Nouls, code owns the ordered rules and thresholds), maps the same questions over every message (`row-judgment`), and was not covered before: `edge-content-mod` is generic allow / warn / review / block moderation with hate / sexual / self-harm / spam Nouls and no category-rule table, spoiler check or blur action. Sync #7 had listed it as "near `edge-content-mod`"; on reading the cookbook it is a distinct shape.

### Shipped
- Recipe: `recipes/row-judgment/chat-filter.ts` (one message per call; optional `rules` in the state override the cookbook's default rules)
- Fixture: `eval/fixtures/chat-filter.jsonl` (7 offline cases): cookbook backseat sample (backseat 1.00 → `hide (backseat)`); cookbook spoiler sample (conversation 0.67, spoiler 0.95 → `blur (spoiler)`); cookbook banter sample (toxic 0.28 → `show`); cookbook question message (→ `highlight`); QUIET rules on the cookbook's "PogChamp" hype line (→ `hide (hype)`) and on the banter line (→ `dim`); low mocked confidence (→ `review`). Stream, messages, category probabilities and toxic / spoiler values in the three `cf-*-cookbook` cases are the cookbook's published sample output (TypeSafe, not ours). Mocked Choice confidences and all mocked values in the question, quiet-rules and low-confidence cases are fixture values, not published; their expected actions are the cookbook's printed results for those messages.
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/row-judgment/README.md` and `recipes/PENDING.md`
- `npm run build` clean; `chat-filter` fixture 7/7; full offline eval 214/214 across 54 files (baseline on origin/main: 207/207 across 53 files). No live timings.

### Research: new since last log (candidates for future runs, none shipped)
- Cookbooks still not mapped to a recipe: simple memory system (a worth-remembering Noul at 0.5 asked after each call, on the original request plus Jev's answer; saved memories are added to later calls. The gate itself is one Noul, but it runs after the main call and needs a memory store outside one decision), shopping cart shrinking-options loop (multi-step), infinite cardinality choice (three-step Noul → Noul → Choice search), structure recovery (two sequential requests: stitch lines, then classify blocks). Search rerank, SDE cascade and self-consistency stay deferred.
- Image / Box cookbooks and demos (scanned vaccination record, OCR boxes, feeder-cam visit log; community `kjaymiller/jev-box-demo`): still need image input support in recipes.
- Community (awesomejev first seen Dec 18): `arcurirafael/court-record-map` (Jev classifies case-file passages and checks the drafted map against them; near `citation-support` / `passage-keep-drop`), `awesamarth/jevdrive` and `ivanvanderbyl/browser-harness` (computer use / browser action picking; map to `browser-next-action`), `slavabars/decision-cascade` (self-hosted cheap → strong cascade engine; backend, not a recipe), `CinarAksoy/JevKit` (decision infrastructure SDK), `chauvoluuhuong/jev-classify-poc` (classification playground), `jcarlosrodicio/subq-vs-jev` (long-context benchmark). GitHub search, created Dec 17–18: `its-bismay/relay-support` (support triage; maps to `inbox-triage`), `ZephyrDeng/cua-decision` (bounded window automation; maps to `browser-next-action`), `agent-labs-dev/fastbrowse`, `sakamoto66/wiz-browser` (browser agents), `kotikkonstantin/jev-hybrid-search-benchmark` (FiQA rerank of Jev 1.16 vs a cross-encoder; relevant to the deferred search rerank). None adds a decision shape not already covered or deferred.
- Feed / X timeline filters (`dfolloni82/x-filter`, `paolo-auletta/mute`, `musabgultekin/calmweb`), ranked reading lists (`Eliot5566/paper-radar`) and `nomanjack/smart-paste` from earlier runs remain candidates.
- X (jev-x.com): pg-jev post (Dec 17, SQL functions over Jev; maps to `row-judgment`), jevdrive thread (Dec 17). No new decision pattern.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `chat-filter` (new this run), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. No timings recorded; needs a live run with `TYPESAFE_API_KEY`.

---

## 2026-12-18 — sync #9

**Time:** Fri Dec 18, 2026 ~20:40 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #8, 2026-12-18 ~16:45), including its candidate list
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: `/workspace/jev-harness-sync` reset to `origin/main` 2ec7aa4 (sync #8)

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): 7 patterns, 36 cookbook entries, 5 Made-with-Jev demos. Same pages as before; earlier entries counted cookbooks as 28, which looks like a different counting of the same list. No new page found.
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026). No new release.
- [awesomejev.com](https://awesomejev.com/): still "70bf2c8 · 2026-12-18 · 1791 entries" (community count, not ours). Source registry ([RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev) `data/registry.json`, 7,440 entries, generated 2026-12-18 14:17 UTC) has not refreshed since sync #8, so no new `firstSeen` entries.
- GitHub search: repos matching `jev` or `typesafe` created after 2026-12-18 15:30 UTC, and `jev` / `typesafe` repos sorted by update time.
- Public X: `api.fxtwitter.com` still 404; read the public mirror [jev-x.com](https://jev-x.com/) picks data (newest post shown is Dec 18 07:30 UTC, before sync #8). user-X MCP not used.

### Gap chosen (1)
**`generative-ui`** (`live-multi-judgment`) — TypeSafe [Generative UI with Jev](https://docs.typesafe.ai/demos/generative-ui) demo (with demo video), one of the 5 Made-with-Jev demos and not mapped to a recipe before. Each time the user stops typing, one request asks one Noul per UI component, an out-of-scope Noul, one Choice per form field over options the app supplies, and one Noul per field value asking whether the message gives it (speculative fan-out). Code applies the demo's truth table: component Noul > 0.7 → show; 0.3 to 0.7 → suggestion chip; < 0.3 → hide; shown components ordered by probability, ones already on screen keep their place; no component shown and out-of-scope > 0.7 → offer an LLM answer; none shown otherwise → ask the user to keep typing; a field is filled only when its component is shown and its "said" Noul > 0.7. Clean DecisionHarness fit (one request, fan-out, code owns thresholds and the screen plan). Distinct from `typewriter-panel`, which scores a draft and does not pick components or fill fields.

### Shipped
- Recipe: `recipes/live-multi-judgment/generative-ui.ts`. Defaults are the five components and the expense-amount field from the demo's published cut-down script (the full demo has eight components; the other three are not named in the script, so they are not included). Callers can pass their own `components` and `fields`, and `on_screen` for the previous tick. Action is one string: `show:<ids>|chip:<ids>|fill:<field>=<option>` or `llm` / `keep_typing[|chip:<ids>]`.
- Adaptation: the demo says components already on screen keep their place without spelling out the ordering rule. The recipe keeps previously shown components in their previous order, then appends newly shown ones by probability (ties keep input order). Chips are ordered by probability.
- Fixture: `eval/fixtures/generative-ui.jsonl` (7 offline cases): demo default message (time-off and expense forms shown, team calendar and manager chips, amount filled); "I need to take Friday off" (leave form shown, no amount filled); thank-you note (→ `llm`); partial "Can I" (→ `keep_typing` with a chip); expense with no amount given (form shown, nothing filled); previous tick with the expense form on screen (keeps its place); low mocked confidence (→ `review`). Messages come from the demo page; all mocked probabilities are fixture values, not published. The demo publishes no per-question probabilities.
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/live-multi-judgment/README.md` and `recipes/PENDING.md`.
- `npm run build` clean; `generative-ui` fixture 7/7; full offline eval 221/221 across 55 files (baseline on origin/main: 214/214 across 54 files). No live timings.

### Research: new since last log (none shipped besides the gap above)
- GitHub, created after sync #8: `copyleftdev/gavel` (19:36 UTC; `jif`, a grep-like filter that asks Jev one yes/no, Choice or Score question per record; maps to `row-semantic-match` / `row-judgment`), `montnyc/jev-hilbert` (18:07 UTC; finds a logo among 1,461 icons by asking Jev which image piece holds it; image input, which recipes do not support yet), `Mr-yums/n8n-email-triage` (17:48 UTC; rules → Jev category with 0.85 confidence threshold → Claude; maps to `inbox-triage`), `DeluxeRaph/llm-routing-lab` (17:30 UTC; router benchmark), `ACs-del/n8n-nodes-jevmodel` (16:09 UTC; n8n node). None adds a decision shape not already covered.
- X (jev-x.com): no posts newer than sync #8 in the picks data.
- Still open from earlier runs: simple memory system, shopping cart loop, infinite cardinality choice, structure recovery (multi-step); search rerank, SDE cascade, self-consistency (deferred); image / Box cookbooks (need image input); "Classification using confidence" (one Choice over 75 groups, report the division when confidence < 0.9) overlaps `taxonomy-rollup`, which asks a parent and a leaf Choice; content audit demo (45 questions per page, dashboard) is fan-out reporting, close to `ticket-fanout`.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `generative-ui` (new this run), `chat-filter` (sync #8), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. No timings recorded; needs a live run with `TYPESAFE_API_KEY`.


---

## 2026-12-19 — sync #10

**Time:** Sat Dec 19, 2026 ~00:35 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #9, 2026-12-18 ~20:40), including its candidate list
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: `/workspace/jev-harness-sync` on `origin/main` 0dd7c52 (sync #9)

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): same 7 patterns, 36 cookbooks, 5 demos as sync #9. No new page.
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026).
- [TypeSafe blog](https://typesafe.ai/blog): same post list, latest model post is Jev 1.16. No new cookbook or demo.
- [awesomejev.com](https://awesomejev.com/): still "70bf2c8 · 2026-12-18 · 1791 entries" (community count, not ours). Registry ([RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev) `data/registry.json`) still generated 2026-12-18 14:17 UTC, 7,440 entries, so no new `firstSeen` entries.
- GitHub search: repos matching `jev` or `typesafe` created after 2026-12-18 19:30 UTC, plus `jev` repos pushed after that time.
- Public X: `api.fxtwitter.com` search is unavailable (503), single-post reads work. [jev-x.com](https://jev-x.com/) data updated 2026-12-18 23:33 UTC; newest post in it is Dec 18 16:57 UTC (ShrivuShankar, decision models on an internal email security benchmark), before sync #9. No newer X post found.

### New since last log
- `clairehucodes/saber-duel` (19:44 UTC; human vs Jev drawing game). The artist side sends the target and a text list of existing marks, and asks three Choices in one request (next mark shape, center on a 5x5 grid, size); the state says the three answers describe one action. The judge side asks one Choice per drawing to identify it. Closest existing shape is `candidate-action-select` / `esports-reflex` (pick the next game action). It is a small repo with no README and no published thresholds or sample outputs, so it is not a clear enough gap to ship a recipe yet. Candidate if it gets docs.
- `openCoreEMR/hermes-snap-judge` (20:59 UTC; README on branch `initial-plugin`): Hermes smart-approval plugin. One Choice over APPROVE / DENY / ESCALATE for a flagged shell command, approve only at or above a confidence cutoff (default 0.7), failures escalate. Maps to `shell-command-gate`.
- `xenstar/ego-decision` (20:10 UTC): Jev picks the next browser operation and target for Ego Lite. Maps to `browser-next-action`. Its 1.91x figure is the repo's own benchmark, not ours.
- `devanshupathak9/orderdesk` (20:06 UTC): support and refund agent using Jev Nouls for input guardrail, routing and output guardrail. Maps to `injection-check` and `model-router`.
- `bcharleson/jev-marketing-playbook` (22:41 UTC): proposed marketing plays (reply processing, ads review, inbound routing). Proposed workflows only, no demo or measured results. Routing shapes already covered by `inbox-triage` / `message-route`.
- `AzizMuminov/open-skydive` (created Dec 16, pushed 22:42 UTC): voice control of a Mac; one request with about 22 questions (is it a command, finished, which action, which thing, which app, risky, ...), screenshot request only when needed. Multi-step computer-use loop; per-step picks map to `candidate-action-select` / `browser-next-action`.
- `JevinsonE/JevinsonE.github.io`: portfolio page, not relevant.

### Shipped
- Nothing this run. No new item is a clear gap with a public demo and a decision shape not already covered.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `generative-ui` (sync #9), `chat-filter` (sync #8), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. No timings recorded; needs a live run with `TYPESAFE_API_KEY`.


---

## 2026-12-25 — sync #11

**Time:** Fri Dec 25, 2026 ~00:40 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #10, 2026-12-19 ~00:35), including its candidate list
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: `/workspace/jev-harness-sync` on `origin/main` 7637b58 (sync #10). No later sync entry was on main.

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): same 7 patterns, and the same cookbook and demo pages as sync #10, including Generative UI, Intelliprompter, and Twitch chat filter. No new page found.
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026).
- [TypeSafe blog](https://typesafe.ai/blog): latest model post is still Jev 1.16. No new cookbook or demo.
- [awesomejev.com](https://awesomejev.com/): "7bb0e46 · 2026-12-24 · 1800 entries" (community count, not ours). Source registry ([RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev) `data/registry.json`, 7,482 entries, generated 2026-12-23 15:17 UTC) compared with the Dec 18 registry (7,440 entries, generated 2026-12-18 14:17 UTC): 42 entries not in the older registry, all with `firstSeen` from 2026-12-19 through 2026-12-23.
- GitHub search: repos matching `jev` or `typesafe` created since 2026-12-18. This caught Dec 24 repos that the Dec 23 registry does not include, including [sfrieson/prompt-coach](https://github.com/sfrieson/prompt-coach) and [sfrieson/rogoff-prompt](https://github.com/sfrieson/rogoff-prompt).
- Public X: `api.fxtwitter.com/typesafeai` returned 404. [jev-x.com](https://jev-x.com/) day data: Dec 19 has 2 picked posts; Dec 20–23 have none; Dec 24–25 are not final and empty. Public X search since 2026-12-19 returned community posts, including the Dec 19 Switchback winner demo. user-X MCP not used. Nothing posted to X.

### Gap chosen (1)
**`prompt-coach`** (`live-multi-judgment`) — [sfrieson/prompt-coach](https://github.com/sfrieson/prompt-coach), created Dec 24, 2026. A local page judges a draft agent prompt each time typing pauses. One request asks 16 Nouls and one size Score. Code combines them into seven checklist parts (goal and why, quality bar, tools, room to change the plan, checking its work, delivery, how far to go alone). A yes starts at 0.6 and stays yes until it drops below 0.4. Task size (small / medium / large, with a 0.15 hysteresis lean) decides which parts are required, worth adding, or optional. `is_task` below 0.4 means the draft is not a task yet. Taking a stance either way can cover tools or freedom. Vague quality words make the quality bar "stronger" rather than done, when that part is not optional.

This is a clear gap: public source with published questions, thresholds, and offline tests. It is not the same as `notes-coverage-tick` (one Score per transcript criterion, covered stays covered) or `typewriter-panel` (tone, clarity, urgency, AI-written, intent). The earlier [sfrieson/rogoff-prompt](https://github.com/sfrieson/rogoff-prompt) checklist (created the same day, about 14:45 UTC) uses one yes/no per checklist need, with 0.7 / 0.3 part thresholds, and does not add the size-dependent hysteresis rules. One recipe only.

### Shipped
- Recipe: `recipes/live-multi-judgment/prompt-coach.ts`. Question wording copied from the repo's `src/questions.ts`. Action is one string: `size:<size>|goal:<status>|...|missing:<n>`, or `not_a_task`, or `empty` when only unfilled starter `[blanks]` remain.
- Fixture: `eval/fixtures/prompt-coach.jsonl` (10 offline cases) covering the repo's published offline-test rules: big build with only a goal, small fix, vague quality, stance either way, hysteresis keeping a check tick at 0.5, the same 0.5 without memory, skipped check, keyboard mash, unfilled starter, and low mocked confidence (`review`). Prompt texts are published examples from the repo. Mocked probabilities are fixture values, not published model outputs.
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/live-multi-judgment/README.md` and `recipes/PENDING.md`.
- `npm run build` clean; `prompt-coach` fixture 10/10; full offline eval 231/231 across 56 files. No live timings.

### Research: new since last log (not shipped besides the gap above)
- [johnlindquist Switchback](https://jev-switchback.johnlindquist.here.now/), named winner on X on Dec 19: optical logo search using Score, Choice, Box, and Noul. Needs image / Box input, which the text recipes do not cover.
- `SnakeO/omp-nudge` (Dec 24): Choice between an unperformed immediate action and a legitimate stop, nudge only when `probabilities.nudge` is at least 0.90. Maps to `stop-or-continue` / `done-claim-check`.
- `49-Agents/browser-use-permission-layer` (Dec 23): two Nouls about sign-off and submit/commit, threshold 0.55, fail closed. Maps to `tool-exec-gate` / `browser-next-action` gating.
- `anteloc/jdd` (Dec 22): Noul assertions that a document says something, default 0.7 / 0.3. Maps to `policy-doc-check`.
- `StressTestor/pr-prism` (Dec 22): optional advisory Jev decisions over PR quality, duplicates, and risk. Overlaps `pr-risk-gate` and `collapse-duplicates`; advisory and off by default.
- `RickTorresJr/jev-detect-ai` (Dec 19): two-stage AI-writing detector. Overlaps the `ai_written` judgment already on `typewriter-panel`.
- `Kartik11082/NotifyMe` (Dec 24): watches a page until a natural-language condition becomes true. Page-change watch; not a distinct decision shape beyond a Noul gate.
- `RobertKHawley/URL-sifter` (Dec 22): row and page Noul screens with expression combining. Maps to `row-semantic-match` / `passage-keep-drop`.
- `ibnuh/Flow.Launcher.Plugin.JevFileSearch`: natural-language file rerank. Maps to semantic find / rerank, previously deferred.
- Trading, SDK, client, and spam-mirror repos created in this window do not add a decision shape. Community performance claims in those repos are not ours.
- Still open from earlier runs: simple memory system, shopping cart loop, infinite cardinality choice, structure recovery; search rerank, SDE cascade, self-consistency; image / Box cookbooks; `clairehucodes/saber-duel` still lacked docs in sync #10 and was not rechecked as a ship candidate.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `prompt-coach` (new this run), `generative-ui` (sync #9), `chat-filter` (sync #8), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. `demos/proof/multi/` still only has runners for alert-gate, keystroke-launcher, model-cost-router, row-semantic-match, and shell-command-gate. No timings recorded; a live measured video needs `TYPESAFE_API_KEY`.


---

## 2026-12-25 — sync #12

**Time:** Fri Dec 25, 2026 ~16:36 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #11, 2026-12-25 ~00:40 Europe/Rome)
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: `/workspace/jev-harness-sync` on `origin/main` 38ece96 (sync #11)

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): same 7 patterns, and the same cookbook and demo pages as sync #11, including Simple memory system, Shopping cart, Structure recovery, Infinite cardinality choice, Re-ranking, SDE cascade, and Generative UI. No new page found.
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026).
- [TypeSafe blog](https://typesafe.ai/blog): no new cookbook or demo post found.
- [awesomejev.com](https://awesomejev.com/): still "7bb0e46 · 2026-12-24 · 1800 entries" (community count, not ours). Source registry ([RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev) `data/registry.json`) still generated 2026-12-23 15:17 UTC, 7,482 entries.
- [awesome-jev-live](https://github.com/wh000wh000/awesome-jev-live): compared entries after `abc24d3` (2026-12-25 05:56 +0800, before sync #11) with later sync commits through `ae70d0b` (2026-12-25 22:58 +0800). Newly listed repos created on Dec 25: `mraburke64/clef-spam-detection`, `camilothomas/jev-runway`, `alexandresm0581-ux/Arena-Jev-vs-Laya`. Other newly listed ids are older repos and older HN stories that re-entered the index.
- GitHub search: repos matching `jev`, `typesafe`, or `system one` created on or after 2026-12-24, then kept those created at or after 2026-12-24 22:00 UTC.
- Public X: [jev-x.com](https://jev-x.com/) `/api/days` crawl stamp is still 2026-12-19 08:00 UTC; Dec 20–25 day rows have no totals. Public X search since 2026-12-24 23:30 UTC found community posts, including [@GitTrend0x](https://x.com/GitTrend0x/status/2136454592762163377) (Dec 25 13:30 UTC) listing older projects (datawhalechina/jev-cookbook, OmniJev/Flide, QwenAudio/Qwen-Audio-Jev, FBddcz/embodied-jev, native-bond-lab/Jev-Interaction) and [@haoge6699](https://x.com/haoge6699/status/2136289074336157850) on AgriciDaniel/jev-seo (created 2026-09-22). No post from @typesafeai in that window. Nothing posted to X.

### New since last log
- [kzhrv/aur-diff-check](https://github.com/kzhrv/aur-diff-check) (created Dec 25 12:25 UTC): one Choice `security_triage` over `suspicious_behavior` / `needs_manual_review` / `no_obvious_red_flags` on an AUR or Tangled packaging diff. yay asks `[Y/n]` only when every changed base has `no_obvious_red_flags` probability strictly above 50%; otherwise `[y/N]`; a failed check needs the literal `proceed unchecked`. Public README, question text, and offline tests. This is a packaging-diff security triage, the same verify-gate shape as `pr-risk-gate` (diff risk → merge / changes / block) and `convention-lint` (diff → pass / warn / fail). Not a distinct DecisionHarness gap.
- [coinksi/coink-freeplanfinder](https://github.com/coinksi/coink-freeplanfinder) (created Dec 24 23:04 UTC): three Score rubrics per search result (fit weight 45, quota 35, adoption 20), each 0–4, combined in code as a 0–100 score; confidence below 0.5 or missing official excerpts marks low confidence. Weighted composite scoring, already covered by `rubric-scorer`.
- [camilothomas/jev-runway](https://github.com/camilothomas/jev-runway) (created Dec 25 07:30 UTC): starter README only, no published questions.
- [Grabesss/odev7-refleks-katmani](https://github.com/Grabesss/odev7-refleks-katmani) (created Dec 25 10:28 UTC): bus-ticket UX picks one of 6 fixed interventions. The README says runtime uses a deterministic local softmax, not a live Jev call.
- [alexandresm0581-ux/Arena-Jev-vs-Laya](https://github.com/alexandresm0581-ux/Arena-Jev-vs-Laya): simulated fake-vs-true demo; `app.js` labels the Jev side as simulated.
- [mraburke64/clef-spam-detection](https://github.com/mraburke64/clef-spam-detection): one configurable spam Noul on Clef. Maps to spam / moderation gates already shipped (`inbox-triage`, `edge-content-mod`, `chat-filter`).
- [zsd52780/TypeSafe-AI](https://github.com/zsd52780/TypeSafe-AI): generic Choice/Score/Noul caller skill, not a new decision shape.
- [irr/seb-9](https://github.com/irr/seb-9), [pandakingpunc/megazeka-decision](https://github.com/pandakingpunc/megazeka-decision), [SSB-Coder/DWSP](https://github.com/SSB-Coder/DWSP): local or research decision models, not a harness recipe.
- Crypto, stock, and Polymarket repos created in this window (`rhythmanbusnips/wbttqn`, `Spirittocrack/pcyibk`, `feralcloudshaft/onlrys`, `Trackergroknit/cvpoxy`) are trading or screening mirrors. Community figures are not ours.
- [jmanhype/jevmax-anime-studio](https://github.com/jmanhype/jevmax-anime-studio): anime production skill fork. No Jev question contract found.
- datawhalechina/jev-cookbook pushes today are course-site and Jev 1.16 doc updates, not a new harness shape.

### Shipped
- Nothing this run. No new item is a clear gap with a public demo and a decision shape not already covered.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `prompt-coach` (sync #11), `generative-ui` (sync #9), `chat-filter` (sync #8), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. `demos/proof/multi/` still only has runners for alert-gate, keystroke-launcher, model-cost-router, row-semantic-match, and shell-command-gate. No timings recorded; a live measured video needs `TYPESAFE_API_KEY`.


---

## 2026-12-25 — sync #13

**Time:** Fri Dec 25, 2026 ~20:50 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #12, 2026-12-25 ~16:36 Europe/Rome)
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: `/workspace/jev-harness-sync` on `origin/main` cb31990 (sync #12)

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): same patterns, cookbooks, and demos as sync #12, including Simple memory system, Shopping cart, Structure recovery, Infinite cardinality choice, Re-ranking, SDE cascade, Generative UI, Intelliprompter, and Twitch chat filter. No new page found.
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026).
- [TypeSafe blog](https://typesafe.ai/blog): latest model post is still Jev 1.16. No new cookbook or demo.
- [awesomejev.com](https://awesomejev.com/): still "7bb0e46 · 2026-12-24 · 1800 entries" (community count, not ours). Source registry ([RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev)) latest commit still 276cf74, 2026-12-23 15:17 UTC.
- [awesome-jev-live](https://github.com/wh000wh000/awesome-jev-live): latest sync commit still `ae70d0b` (2026-12-25 14:58 UTC), already covered by sync #12.
- [daftAI2026/awesome-jev](https://github.com/daftAI2026/awesome-jev) `fe10268` (2026-12-25 19:24 UTC) newly listed older repos: DataZooDE/anofox-decide (created 2026-09-29), 0x7067/claude-jev (created 2026-09-18), mertkayacs/jevoss (created 2026-10-01). Not new builds since sync #12.
- [Amal-David/awesome-jev](https://github.com/Amal-David/awesome-jev) `9276041` (2026-12-25 15:50 UTC) added older catalog rows (board-games, Dutygate, jev-email-sorter, and others created in August–September 2026). Not new builds since sync #12.
- GitHub search: repos matching `jev` or `typesafe` created on 2026-12-25, plus repos matching those terms pushed after 2026-12-25 15:30 UTC.
- Public X: `api.fxtwitter.com/typesafeai` returned 404. [jev-x.com](https://jev-x.com/) `/api/days` still has no totals for Dec 20–25. Public X search since 2026-12-25 15:30 UTC. No post from @typesafeai in that window. Nothing posted to X.

### New since last log
- [jev-llm.com Discord leaked-thinking gate](https://www.jev-llm.com/use-cases/discord-leaked-thinking-gate/), linked by [@boyuan_gao](https://x.com/boyuan_gao/status/2136539594950922366) at 2026-12-25 19:08 UTC, replying to @twid's Jev 1.14 to 1.16 comparison. Public demo and published questions: one request with Choice `reply_action` (hold_and_rewrite / post_reply / review), Choice `leaked_thinking` (leaked / clean), and Choice `memory_action` (write_memory / skip_memory). Published bands: >= 0.85 apply the choice; 0.60–0.85 hold a doubtful draft and hold a doubtful memory line in a log; < 0.60, or `reply_action` = review, do not post and do not write memory automatically. The page sample is labeled a local simulation, not a live measurement. Its gate confidence 0.86 equals the chosen `reply_action` probability 0.86.
- [kongenpei/decide-cli](https://github.com/kongenpei/decide-cli) (created Dec 25 16:45 UTC): CLI over yes/no, Choice, Score, and Box, plus a threshold gate with pass / fail / uncertain exit codes. A client for the primitives, not a new decision shape.
- [Jennifer249/jev-ai-resource](https://github.com/Jennifer249/jev-ai-resource) (created Dec 25 19:29 UTC): one HTML page describing a yes/no, choice, and score playground. No decision contract.
- [deobfed/JevilRAT](https://github.com/deobfed/JevilRAT) (created Dec 25 19:30 UTC): name match only ("Discord RAT"). Not a Jev recipe.
- [@yurimikhin](https://x.com/yurimikhin/status/2136493597126168900) (Dec 25 16:05 UTC): robot asks Jev "is this Santa?" on each photo and drives up only if yes. Image yes/no gate; needs image input, and the yes/no gate shape is already covered.
- [@sidneycur](https://x.com/sidneycur/status/2136499785255555552) pointed at a NerdSnipePod build where Jev sends requests to the right AI model. Model routing, already covered by `model-router` / `model-cost-router`.
- [KutayDemiray/sobisect-replication](https://github.com/KutayDemiray/sobisect-replication) was created Dec 25 12:40 UTC, before sync #12, and pushed at 15:42 UTC. Offline replay of saved Jev and Clef Flash scores for bug-inducing-commit bisection. Not a new item since sync #12, and not a harness recipe.

### Gap chosen (1)
**`leaked-thinking-gate`** (`verify-gate`). Clear gap: public demo with published question wording and gate bands. It is not `llm-verifier` (general allow / revise / block on faithfulness, grounding, and jailbreak). The memory half is the earlier "is this chat line worth remembering at all?" Choice, not the deferred simple-memory cookbook store, and not the later memory-write check (supported / overreach / duplicate). One recipe only.

Band reading used in code: the page sample's gate confidence equals the chosen `reply_action` probability, so bands use the probability of the chosen option. `reply_action` = review, or a reply probability below 0.60, holds both the draft and the memory line, matching the published low band. A middle reply band holds the draft. Memory otherwise follows its own band. `leaked_thinking` is reported and does not override `reply_action`, because the published action text drives the post decision from `reply_action`.

### Shipped
- Recipe: `recipes/verify-gate/leaked-thinking-gate.ts`. Question wording copied from the demo page.
- Action: `reply:<post|hold_and_rewrite|hold_doubtful|review>|leak:<leaked|clean|unknown>|memory:<write|skip|hold_log|review>`.
- Fixture: `eval/fixtures/leaked-thinking-gate.jsonl` (10 offline cases), including the page's simulated sample and boundary cases at 0.85 and 0.60. Mocked probabilities other than that sample are fixture values, not published model outputs.
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/verify-gate/README.md` and `recipes/PENDING.md`.
- `npm run build` clean; `leaked-thinking-gate` fixture 10/10; full offline eval 241/241 across 57 files. No live timings.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `leaked-thinking-gate` (new this run), `prompt-coach` (sync #11), `generative-ui` (sync #9), `chat-filter` (sync #8), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. `demos/proof/multi/` still only has runners for alert-gate, keystroke-launcher, model-cost-router, row-semantic-match, and shell-command-gate. No timings recorded; a live measured video needs `TYPESAFE_API_KEY`.


---

## 2026-12-26 — sync #14

**Time:** Sat Dec 26, 2026 ~00:50 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #13, 2026-12-25 ~20:50 Europe/Rome)
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: `/workspace/jev-harness-sync` on `origin/main` 88e231d (sync #13)

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): unchanged from the sync #13 snapshot. No new page found.
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026).
- [TypeSafe blog](https://typesafe.ai/blog): no new cookbook or demo post found.
- [awesomejev.com](https://awesomejev.com/): still "7bb0e46 · 2026-12-24 · 1800 entries" (community count, not ours). Source registry ([RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev)) latest commit still 276cf74, 2026-12-23 15:17 UTC.
- [awesome-jev-live](https://github.com/wh000wh000/awesome-jev-live): sync commit `b7fcd11` (2026-12-25 22:14 UTC) after `ae70d0b`. Newly listed and created in this window: [jblack541-sketch/agent-guard-jev](https://github.com/jblack541-sketch/agent-guard-jev). Other newly listed ids are older repos, plus HN story 51052794 "Jev 1.16", which points at the existing Jev 1.16 blog post.
- [daftAI2026/awesome-jev](https://github.com/daftAI2026/awesome-jev) `19646b4` (2026-12-25 23:12 UTC): radar `added` count is 0.
- [Amal-David/awesome-jev](https://github.com/Amal-David/awesome-jev) `5df7833` (2026-12-25 21:24 UTC) added older catalog rows (Aetheria, gmail-ai-spam, playwright-jev, and others pushed in September–December 2026). Not new builds since sync #13.
- GitHub search: repos matching `jev` or `typesafe` created on or after 2026-12-25, and repos matching those terms pushed after 2026-12-25 19:40 UTC. No repo matching `jev` or `typesafe` was created or pushed on 2026-12-26.
- Public X: `api.fxtwitter.com/typesafeai` returned 404. [jev-x.com](https://jev-x.com/) `/api/days` crawl stamp is still 2026-12-19 08:00 UTC; Dec 20–25 day rows have no totals. Public X search since 2026-12-25 19:30 UTC found Jev 1.16 reposts and unrelated "Jev" name matches. No new TypeSafe demo post in that window. The Grue Z-machine demo was posted by [@allietheicon](https://x.com/allietheicon/status/2135885794523185280) on 2026-12-23, and [@boyuan_gao](https://x.com/boyuan_gao/status/2136177754081263909) linked the jev-llm.com use case on 2026-12-24. That page was already on the use-case listing before sync #13 and was not logged then. Nothing posted to X.

### New since last log
- [grdnkln/JevArrOperator](https://github.com/grdnkln/JevArrOperator) (created Dec 25 23:13 UTC): empty repository. No README or decision contract.
- [Dwemer-Dynamics/CNA](https://github.com/Dwemer-Dynamics/CNA) (created Dec 25 21:30 UTC): wargame stage decisions choose among fixed tactical options (`initiative_order`, `operational_axis`, `air_focus`, `logistics_focus`), with a deterministic baseline score and fallback. Candidate-action selection, already covered by `candidate-action-select`. The README's ~165 ms figure is a community claim, not ours.
- [jblack541-sketch/agent-guard-jev](https://github.com/jblack541-sketch/agent-guard-jev) (created Dec 25 20:16 UTC): Jev-style agent safety judge over an OpenAI-compatible chat endpoint. Questions: unsafe Noul, category Choice, severity Score, and a counterfeit-policy Noul. Hardened mode marks the action unsafe when the unsafe probability meets the threshold or the counterfeit-policy detector fires. Same verify-gate family as `injection-check` and `tool-exec-gate`. Not shipped this run.
- [Jennifer249/jev-ai-resource](https://github.com/Jennifer249/jev-ai-resource) was already covered by sync #13.

### Gap chosen (1)
**`z-machine-parser`** (`candidate-action-selection`) — [jev-llm.com Z-machine text adventure](https://www.jev-llm.com/use-cases/z-machine-text-adventure/). Public demo with published questions: Choice `verb` (light / take / examine / move / drop / unsupported), Choice `target` (brass_lantern / keys / food / stream / building_exit / none), Score `command_fit` (none / low / medium / high), and Noul `needs_clarification`. Published bands: >= 0.85 synthesize and execute the strict command; 0.60–0.85 execute automatically only for reversible commands (`examine`, `move`), otherwise show the interpreted command before committing; < 0.60, or `needs_clarification` high, leave the game state unchanged and ask the player.

This is a clear gap. It is not `tool-arg-dispatch` (tool plus closed-set arguments, clarify when an argument was not stated) and not `browser-next-action` (one next candidate plus a done Noul). The reversible-only middle band is the distinct policy. The page was published before sync #13, but it was not logged and no recipe covered it.

Band reading: the page sample sets gate confidence to 0.89, and the FAQ says that sample scores the light/burn verb at 89%, so bands use the chosen `verb` probability. The sample's `command_fit` high probability is also 0.89, but the FAQ names the verb score. `command_fit` is asked and not used to override the verb band, because the published bands do not name it.

The page says "needs_clarification high" and does not publish a numeric cutoff. The recipe treats that Noul as high when its probability is at least 0.5. That midpoint is an interpretation, not a published threshold. If `verb` is `unsupported` or `target` is `none`, code returns `clarify`, because there is no strict in-scope command to assemble.

### Shipped
- Recipe: `recipes/candidate-action-selection/z-machine-parser.ts`. Question wording copied from the demo page.
- Action: `execute:<verb>:<target>`, `preview:<verb>:<target>`, or `clarify`.
- Fixture: `eval/fixtures/z-machine-parser.jsonl` (10 offline cases), including the page's simulated sample and boundary cases at 0.85 and 0.60. Mocked probabilities other than that sample are fixture values, not published model outputs.
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/candidate-action-selection/README.md` and `recipes/PENDING.md`.
- `npm run build` clean; `z-machine-parser` fixture 10/10; full offline eval 251/251 across 58 files. No live timings.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `z-machine-parser` (new this run), `leaked-thinking-gate` (sync #13), `prompt-coach` (sync #11), `generative-ui` (sync #9), `chat-filter` (sync #8), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. `demos/proof/multi/` still only has runners for alert-gate, keystroke-launcher, model-cost-router, row-semantic-match, and shell-command-gate. No timings recorded; a live measured video needs `TYPESAFE_API_KEY`.


---

## 2027-01-01 — sync #15

**Time:** Fri Jan 1, 2027 ~00:50 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #14, 2026-12-26 ~00:50 Europe/Rome)
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: `/workspace/jev-harness-sync` on `origin/main` 4e793ab (sync #14). No later sync entry was on main.

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): new since the sync #14 snapshot: Best practices, Judgments not decisions, Decomposition, Structure state and questions, and the cookbook [Generative UI coffee ordering with Jev](https://docs.typesafe.ai/cookbooks/generative_ui.md). "How to build with TypeSafe" is no longer listed.
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026). One added note: images and Box questions are off by default unless the request sends `TypeSafe-Danger-Zone-Images: true`.
- [TypeSafe blog](https://typesafe.ai/blog): fetched. No separate new demo was identified beyond the docs index.
- [awesomejev.com](https://awesomejev.com/): "cd2df39 · 2026-12-31 · 1811 entries" (community count, not ours). Sync #14 saw "7bb0e46 · 2026-12-24 · 1800 entries".
- [RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev): latest commit still 276cf74, 2026-12-23 15:17 UTC.
- [awesome-jev-live](https://github.com/wh000wh000/awesome-jev-live): latest sync commit `22bfded` (2026-12-31 22:01 UTC), 798 entries. The list churns between syncs.
- [daftAI2026/awesome-jev](https://github.com/daftAI2026/awesome-jev) latest `0865106` (2026-12-31 21:38 UTC).
- [Amal-David/awesome-jev](https://github.com/Amal-David/awesome-jev) latest `c8f25f9` (2026-12-31 16:32 UTC).
- [jev-llm.com use-case sitemap](https://www.jev-llm.com/sitemap-use-cases.xml): lastmod 2026-12-31. Six use-case URLs are not in the sync #14 sitemap.
- GitHub search: repos matching `jev` created on or after 2026-12-26: 134 results. Repos matching `typesafe` created in that window: 25. Many are name collisions.
- Public X: `api.fxtwitter.com/typesafeai` returned 404. [jev-x.com](https://jev-x.com/) `/api/days` still has no totals for Dec 20–31. Public X search since 2026-12-25 23:30 UTC. Nothing posted to X.

### New since last log
- [screenshot calendar gating](https://www.jev-llm.com/use-cases/screenshot-calendar-gating/) (sitemap lastmod 2026-12-31). Public demo. One request: Choice `calendar_action` (auto_add / confirm_with_user / skip), Noul `has_complete_event`, Score `ambiguity_risk`, Noul `needs_timezone_check`. Published bands: >= 0.90 auto-add only if `calendar_action` is auto_add, `has_complete_event` >= 0.90, and `needs_timezone_check` < 0.25; 0.60–0.90 open a prefilled confirmation card; < 0.60 do not auto-write, manual edit sheet if confirm_with_user, dismiss if skip. The page sample input is published; no sample answer JSON is shown before a run. Community benchmark figures on the page are not ours.
- [task-shift routing](https://www.jev-llm.com/use-cases/task-shift-routing/) (2026-12-27). Compares the last and new human message: `task_shift` same_task / partial_shift / new_task, `shift_degree`, `reroute_mid_thread`. Distinct from `model-router`, which routes one prompt by difficulty. Not shipped this run.
- [option-order bias audit](https://www.jev-llm.com/use-cases/option-order-bias-audit/) (2026-12-27). Pre-deploy audit of primacy bias: ship_as_is / average_both_orders / block_model. Not `ship-gate`, which judges one candidate output. Not shipped this run.
- [agentic E2E test executor](https://www.jev-llm.com/use-cases/agentic-e2e-testing/) (2026-12-28). Choice `next_operation` select / tap / type / done / escalate, plus `needs_text_model` and `target_match_confidence`. Close to `browser-next-action`, which picks a candidate id and a done Noul. The operation-type gate is a narrower difference. Community timings on the page are not ours.
- [page clutter removal](https://www.jev-llm.com/use-cases/page-clutter-removal/) (2026-12-30). DOM block remove / keep / unsure, with a reusable-rule Noul. Related to keep/drop filtering. Not shipped this run.
- [winnow context sieve](https://www.jev-llm.com/use-cases/winnow-context-sieve/) (2026-12-30). Context sieve over tool results. Earlier syncs skipped winnow / compaction as out of scope, and this harness is not a /compact replacement. Skipped.
- [Generative UI coffee ordering](https://docs.typesafe.ai/cookbooks/generative_ui.md). Official cookbook: after every few words, Nouls for add / about / remove, then drink and property Choices, and code adds, edits, or removes a drink only when the customer has said enough. Related to `generative-ui`, which shows or hides form components. Not shipped this run.
- GitHub repos created since 2026-12-26 that describe a Jev decision, and were not chosen: `elvisdsz/pi-bash-approval` (bash approval, close to `shell-command-gate`), `thetombrider/badger-jev-guard` (tool-call check, close to `tool-exec-gate`), `bojieli/context-shield` (tool-output screen, context filtering), `seed-swap/pi-roam-triage` (finished-turn classification), `AlJ95/x-vagueness-signal` (vague-post classifier), `josefaidt/offensive-name-filter` (offensive-name check), `AntimatterReactor/chess-harness-jev` (chess move choice), `garrettsiegel/codex-jev-advisor` (model and effort suggestion). Clients, routers, benchmarks, and name collisions were not recipe gaps.

### Gap chosen (1)
**`screenshot-calendar-gating`** (`confidence-front-door`). Clear gap: public demo with published questions and numeric gate bands, and no existing recipe gates a parsed screenshot event before a calendar write.

Band reading: the FAQ states the auto-add example as `calendar_action = auto_add >= 0.90`, so the band uses the chosen `calendar_action` probability. `ambiguity_risk` is asked and does not override the band, because the published bands do not name it.

Interpretations, not published rules:
- A high-confidence `skip` dismisses.
- A high-confidence `auto_add` that fails the completeness or timezone check opens the confirmation card.
- A high-confidence `confirm_with_user` opens the confirmation card.
- A low-confidence `auto_add` maps to `manual_edit`, because the low band says not to auto-write and does not name that case.

### Shipped
- Recipe: `recipes/confidence-front-door/screenshot-calendar-gating.ts`. Question wording copied from the demo page.
- Action: `auto_add` | `confirm` | `manual_edit` | `skip`.
- Fixture: `eval/fixtures/screenshot-calendar-gating.jsonl` (11 offline cases), including the page's sample input and boundary cases at 0.90, 0.60, and timezone 0.25. Mocked probabilities are fixture values, not published model outputs.
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/confidence-front-door/README.md` and `recipes/PENDING.md`.
- `npm run build` clean; `screenshot-calendar-gating` fixture 11/11; full offline eval 262/262 across 59 files. No live timings.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `screenshot-calendar-gating` (new this run), `z-machine-parser` (sync #14), `leaked-thinking-gate` (sync #13), `prompt-coach` (sync #11), `generative-ui` (sync #9), `chat-filter` (sync #8), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. `demos/proof/multi/` still only has runners for alert-gate, keystroke-launcher, model-cost-router, row-semantic-match, and shell-command-gate. No timings recorded; a live measured video needs `TYPESAFE_API_KEY`.

---

## 2027-01-01 — sync #16

**Time:** Fri Jan 1, 2027 ~16:50 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #15, 2027-01-01 ~00:50 Europe/Rome)
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: `/workspace/jev-harness-sync` on `origin/main` 6f41166 (sync #15).

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): unchanged from the sync #15 snapshot.
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026). Unchanged from the sync #15 snapshot.
- [TypeSafe blog](https://typesafe.ai/blog): same byte size as the sync #15 snapshot. No new blog path.
- [awesomejev.com](https://awesomejev.com/): "7813e33 · 2027-01-01 · 1814 entries" (community count, not ours). Sync #15 saw "cd2df39 · 2026-12-31 · 1811 entries".
- [RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev): latest commit still 276cf74, 2026-12-23 15:17 UTC.
- [awesome-jev-live](https://github.com/wh000wh000/awesome-jev-live): latest sync commit `dd4eee0` (2027-01-01 14:01 UTC), 787 entries. The list churns between syncs.
- [daftAI2026/awesome-jev](https://github.com/daftAI2026/awesome-jev) latest `3a3ceec` (2027-01-01 11:58 UTC). Radar `added` count is 0; discovery was github-rate-limited.
- [Amal-David/awesome-jev](https://github.com/Amal-David/awesome-jev) latest `d54d518` (2027-01-01 12:58 UTC).
- [jev-llm.com use-case sitemap](https://www.jev-llm.com/sitemap-use-cases.xml): still 103 URLs, latest lastmod 2026-12-31. No new use-case URL since sync #15.
- GitHub search: repos matching `jev`, `typesafe`, or `system one` created on or after 2026-12-31. Twelve were created after 2026-12-31 23:30 UTC.
- Public X: `api.fxtwitter.com/typesafeai` returned 404. [jev-x.com](https://jev-x.com/) `/api/days` still has no totals for Dec 20 through Jan 1. Public X search since 2026-12-31 23:30 UTC. Nothing posted to X.

### New since last log
- awesomejev.com newly linked [W2GenAI-Lab/RestoreJev](https://github.com/W2GenAI-Lab/RestoreJev) (created 2026-12-30): agentic image restoration that scores 23 tools and STOP. A trained local policy, not a DecisionHarness recipe. Also newly linked [SuperInstance/jev-quilt](https://github.com/SuperInstance/jev-quilt) and [shubham10divakar/CyberJev](https://github.com/shubham10divakar/CyberJev), both older repos. [MrDuobao/jev-chat-windows-deepseek-jev](https://github.com/MrDuobao/jev-chat-windows-deepseek-jev) replaced the Aimark-dai URL for the same WeChat reply assistant (JEV pre-judge, DeepSeek candidates, JEV review). Candidate ranking and send gating, close to existing verify gates.
- GitHub repos created after sync #15: `bjn-blt/jev-forest` (local decision-forest editor; mock demos, not a new decision shape), `amphyxs/dsh-model-router` (model routing, covered by `model-router`), `codelight-ai/code-jev` (local Jev-compatible code model, a backend), `DueGin/jev-upstream-bench` (benchmark), `aurotrone/auro-jev` (local decision runtime), `daniel8824-del/yujev` (Claude plugin), `coxinhacrocante/LEBCA` (browser/computer agent, README is one line), `madousho-ai/madoumaki` (Telegram moderation with LLM yes/no and choice nodes, close to moderation gates), `naosuke884/classifier-poc` (classifier comparison). Empty or unrelated name matches were skipped.
- awesome-jev-live additions since `22bfded` are mostly older repos newly listed, plus games (`jev-mastermind`, `jev-guess-who`, `gomoku-jev`, `jev-arena`) and November HN stories. `parable-work/jev-datafusion` is a SQL function wrapper, not a recipe.
- Public X roundup by [@GitTrend0x](https://x.com/GitTrend0x/status/2138991298380009787) (2027-01-01 13:30 UTC) named older demos: `cclank/jevclip` (transcript segment keep/drop, near `passage-keep-drop`), `cocktailpeanut/jevthoven` (sequential music choices), `kylemclaren/jevpdf` (line semantic find, covered by `line-semantic-find`), `ethanplusai/jev-chat-for-twitch` (covered by `chat-filter`), `dorkitude/webctl` (search result score and dedupe, near `collapse-duplicates`). Not new builds since sync #15.
- Still unshipped from sync #15, and still public demos: [option-order bias audit](https://www.jev-llm.com/use-cases/option-order-bias-audit/), [page clutter removal](https://www.jev-llm.com/use-cases/page-clutter-removal/), [agentic E2E test executor](https://www.jev-llm.com/use-cases/agentic-e2e-testing/), and the [Generative UI coffee ordering](https://docs.typesafe.ai/cookbooks/generative_ui.md) cookbook. Winnow context sieve stays skipped: this harness is not a /compact replacement.

### Gap chosen (1)
**`task-shift-routing`** (`confidence-front-door`). Sync #15 logged [task-shift routing](https://www.jev-llm.com/use-cases/task-shift-routing/) as distinct from `model-router` and did not ship it. No newer public demo since sync #15 is a clearer DecisionHarness gap. The page publishes the three questions, the sample pair of human messages, and numeric gate bands.

Band reading: the page says the shift probability sits near a threshold, and does not say whether that is the chosen `task_shift` probability or confidence. The recipe uses the chosen `task_shift` probability when present, otherwise confidence. `shift_degree` is asked and does not override the band.

Published bands:
- >= 0.85: if `task_shift` is `new_task`, or `reroute_mid_thread` is `reroute`, reroute. If `task_shift` is `same_task`, keep the current route.
- 0.60–0.85: if `task_shift` is `partial_shift`, keep the current model unless the new message's task type maps to a different route. Otherwise keep.
- < 0.60: keep the current route and log for review.

Interpretations, not published rules:
- A high-confidence `partial_shift` reroutes only when `reroute_mid_thread` is `reroute`. Otherwise it keeps the route, because the high band names `new_task` or `reroute`.
- A middle-band `new_task` keeps the route, because the middle band does not authorize a switch on a signal that is not clear.
- A middle-band `partial_shift` returns `keep_unless_task_type_differs` unless the caller sets `new_task_type_maps_to_different_route`. That mapping is not one of the three questions.

### Shipped
- Recipe: `recipes/confidence-front-door/task-shift-routing.ts`. Question wording copied from the demo page.
- Action: `reroute` | `keep_route` | `keep_unless_task_type_differs` | `keep_route_review`.
- Fixture: `eval/fixtures/task-shift-routing.jsonl` (11 offline cases), including the page's sample input and boundary cases at 0.85, 0.84, and 0.60. Mocked probabilities are fixture values, not published model outputs.
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/confidence-front-door/README.md` and `recipes/PENDING.md`.
- `npm run build` clean; `task-shift-routing` fixture 11/11; full offline eval 273/273 across 60 files. No live timings.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `task-shift-routing` (new this run), `screenshot-calendar-gating` (sync #15), `z-machine-parser` (sync #14), `leaked-thinking-gate` (sync #13), `prompt-coach` (sync #11), `generative-ui` (sync #9), `chat-filter` (sync #8), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. `demos/proof/multi/` still only has runners for alert-gate, keystroke-launcher, model-cost-router, row-semantic-match, and shell-command-gate. No timings recorded; a live measured video needs `TYPESAFE_API_KEY`.

## 2027-01-01 — sync #17

**Time:** Fri Jan 1, 2027 ~20:45 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #16, 2027-01-01 ~16:50 Europe/Rome)
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: `/workspace/jev-harness-sync` on `origin/main` c0c575c (sync #16).

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): unchanged from the sync #16 snapshot.
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026). Unchanged from the sync #16 snapshot.
- [TypeSafe blog](https://typesafe.ai/blog): same bytes as the sync #16 snapshot. No new blog path.
- [awesomejev.com](https://awesomejev.com/): still "7813e33 · 2027-01-01 · 1814 entries" (community count, not ours). Same stamp as sync #16.
- [RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev): latest commit still 276cf74, 2026-12-23 15:17 UTC.
- [awesome-jev-live](https://github.com/wh000wh000/awesome-jev-live): latest sync commit `7d7d422` (2027-01-01 18:12 UTC), 792 entries. Sync #16 saw `dd4eee0` (787 entries).
- [daftAI2026/awesome-jev](https://github.com/daftAI2026/awesome-jev) latest still `3a3ceec` (2027-01-01 11:58 UTC).
- [Amal-David/awesome-jev](https://github.com/Amal-David/awesome-jev) latest still `d54d518` (2027-01-01 12:58 UTC).
- [jev-llm.com use-case sitemap](https://www.jev-llm.com/sitemap-use-cases.xml): 104 URLs (was 103). New URL [station-desk-triage](https://www.jev-llm.com/use-cases/station-desk-triage/), lastmod 2027-01-01.
- GitHub search: repos matching `jev`, `typesafe`, `system one`, or `systemone` created on 2027-01-01.
- Public X: `api.fxtwitter.com/typesafeai` returned 404. [jev-x.com](https://jev-x.com/) `/api/days` still has no totals for Dec 30, Dec 31, or Jan 1. Public X search for jev/typesafe since 2027-01-01 15:30 UTC. Nothing posted to X.

### New since last log
- [station desk triage](https://www.jev-llm.com/use-cases/station-desk-triage/) (sitemap lastmod 2027-01-01). Public demo from the Real Python Jev tutorial (`jev_desk.py`). One request: Choice `desk` (ticket_counter / lost_and_found / immediate_help), Score `urgency` on a 0-3 scale, Noul `needs_assistance`. Published bands: >= 0.85 auto-route to `desk.choice`, page the desk if `urgency.score` >= 2.5, dispatch a helper if `needs_assistance` >= 0.80; 0.50-0.85 suggest the desk or ask one clarifying question; < 0.50 do not auto-route, use a general info fallback or live attendant, and escalate to `immediate_help` on safety keywords or API error. Same front-door shape as `inbox-triage` and `ticket-fanout` (destination Choice + urgency Score + one Noul). Not shipped this run.
- [thwolter/mailtriage](https://github.com/thwolter/mailtriage) (created 2027-01-01 17:24 UTC): local Gmail lifecycle CLI. Published question catalogue has many independent Nouls plus `primary_topic` Choice and `urgency` Score. `src/policy.rs` maps those judgments, plus mailbox protections and retention days, to KEEP / ARCHIVE / EXTRACT / DISCARD / REVIEW. Distinct from `inbox-triage`, which buckets a message. Not shipped this run: the policy depends on retention windows, provider labels, and approval state, and a faithful recipe would need that caller state spelled out rather than a short published band.
- [hoshinoQAQ/jev-ego](https://github.com/hoshinoQAQ/jev-ego) (created 2027-01-01 15:51 UTC): browser agent that picks CLICK / TYPE_TEXT / SELECT on a numbered element table, matching browser-use/jev-ultrafast. Covered by `browser-next-action`.
- [anujjadhavdev/prewise-lead-automation](https://github.com/anujjadhavdev/prewise-lead-automation) (created 2027-01-01 16:35 UTC): lead qualification and routing. README uses a 0.60 confidence escalation and a 0.80 semantic-dedup check. Lead routing is close to inbox/ticket front doors. Community thresholds are not ours.
- [Pi-in-Go/pig-jev](https://github.com/Pi-in-Go/pig-jev) (created 2027-01-01 18:23 UTC): Go port of y0usaf/pi-jev, a typed judge for tool calls and bash output. Covered by existing tool gates.
- [bharatv258/TraceScout](https://github.com/bharatv258/TraceScout) (created 2027-01-01 18:34 UTC): PCAP analyzer whose README describes a local deterministic Jev verifier gate. Not a new published question pack.
- [gavdaly/rs40-scanner](https://github.com/gavdaly/rs40-scanner) (created 2027-01-01 18:26 UTC): scanner daemon with optional SystemOne vision classification. Packaging, not a DecisionHarness recipe.
- awesome-jev-live additions since `dd4eee0` also include older repos newly listed (`aha-jev-tests`, `patrol-jev`, `Jev-Desktop`, `jev-skill`, `mcp_jev`, `agi-jev-containment`, prediction-market comparison). Those are not new builds since sync #16.
- Public X since sync #16 did not surface a new public demo with a published question schema. Mentions were commentary, name collisions, or older benchmarks.
- Still unshipped public demos: [station desk triage](https://www.jev-llm.com/use-cases/station-desk-triage/), [option-order bias audit](https://www.jev-llm.com/use-cases/option-order-bias-audit/), [agentic E2E test executor](https://www.jev-llm.com/use-cases/agentic-e2e-testing/), the [Generative UI coffee ordering](https://docs.typesafe.ai/cookbooks/generative_ui.md) cookbook, and mailtriage. Winnow context sieve stays skipped: this harness is not a /compact replacement.

### Gap chosen (1)
**`page-clutter-removal`** (`row-judgment`). Sync #15 and #16 logged [page clutter removal](https://www.jev-llm.com/use-cases/page-clutter-removal/) as a public demo and did not ship it. The new station-desk page is a destination/urgency front door already close to `inbox-triage`. Page clutter is a DOM-block hide decision with a reusable-rule Noul, which `passage-keep-drop` (RAG passages) and `chat-filter` (chat messages) do not cover.

Published bands:
- >= 0.90: if `page_action` is `remove` and `is_clutter` >= 0.85, hide the element with an undoable display toggle. If `safe_reusable_rule` >= 0.85 as well, offer to save the selector as a reusable site template rule.
- 0.60-0.90: keep the element visible by default, or highlight it as a manual candidate. Do not auto-hide or auto-save a template rule.
- < 0.60: keep the element untouched. Also leave the page unchanged on timeout, API error, or when `page_action` is `unsure`.

Interpretations, not published rules:
- The page does not say whether the band uses the chosen `page_action` probability or confidence. The recipe uses the chosen `page_action` probability when present, otherwise confidence.
- The middle band says keep by default, or highlight. The recipe returns `highlight_candidate` only when the chosen action is `remove`, otherwise `keep`.
- A high-confidence `remove` whose `is_clutter` is below 0.85 returns `keep`, because the high band requires both.
- A caller `user_triggered: true` returns `keep`, matching the published failure-mode check about user-triggered dialogs.
- `disruption_level` is asked and does not override the band.

### Shipped
- Recipe: `recipes/row-judgment/page-clutter-removal.ts`. Question wording copied from the demo page.
- Action: `hide` | `hide_and_offer_rule` | `highlight_candidate` | `keep`.
- Fixture: `eval/fixtures/page-clutter-removal.jsonl` (12 offline cases), including the page's sample input and boundary cases at 0.90, 0.89, 0.60, and 0.59. Mocked probabilities are fixture values, not published model outputs.
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/row-judgment/README.md` and `recipes/PENDING.md`.
- `npm run build` clean; `page-clutter-removal` fixture 12/12; full offline eval 285/285 across 61 files. No live timings.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `page-clutter-removal` (new this run), `task-shift-routing` (sync #16), `screenshot-calendar-gating` (sync #15), `z-machine-parser` (sync #14), `leaked-thinking-gate` (sync #13), `prompt-coach` (sync #11), `generative-ui` (sync #9), `chat-filter` (sync #8), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. `demos/proof/multi/` still only has runners for alert-gate, keystroke-launcher, model-cost-router, row-semantic-match, and shell-command-gate. No timings recorded; a live measured video needs `TYPESAFE_API_KEY`.

---

## 2027-01-02 — sync #18

**Time:** Sat Jan 2, 2027 ~00:50 Europe/Rome.

### Inputs read
- `research/ecosystem-sync-log.md` (last logged entry: sync #17, 2027-01-01 ~20:45 Europe/Rome)
- `research/taxonomy.md`, `recipes/catalog.ts`, `recipes/PENDING.md`
- Working tree: `/workspace/jev-harness-sync` on `origin/main` 7753c05 (sync #17).

### Sources scanned
- [TypeSafe docs index](https://docs.typesafe.ai/llms.txt): unchanged from the sync #17 snapshot.
- [Model changelog](https://docs.typesafe.ai/changelog.md): latest entry still **Jev 1.16** (December 16, 2026). Unchanged from the sync #17 snapshot.
- [TypeSafe blog](https://typesafe.ai/blog): same bytes as the sync #17 snapshot. No new blog path.
- [awesomejev.com](https://awesomejev.com/): still "7813e33 · 2027-01-01 · 1814 entries" (community count, not ours). Same stamp as sync #17.
- [RadRebelSam/awesome-jev](https://github.com/RadRebelSam/awesome-jev): latest commit still 276cf74, 2026-12-23 15:17 UTC.
- [awesome-jev-live](https://github.com/wh000wh000/awesome-jev-live): latest sync commit `4ad1df2` (2027-01-01 22:24 UTC), 791 entries. Sync #17 saw `7d7d422` (792 entries).
- [daftAI2026/awesome-jev](https://github.com/daftAI2026/awesome-jev) latest `308004d` (2027-01-01 21:59 UTC). Radar `added` count is 0; discovery was github-rate-limited.
- [Amal-David/awesome-jev](https://github.com/Amal-David/awesome-jev) latest `b9e0f94` (2027-01-01 22:21 UTC).
- [jev-llm.com use-case sitemap](https://www.jev-llm.com/sitemap-use-cases.xml): still 104 URLs, latest lastmod 2027-01-01. No new use-case URL since sync #17. Blog sitemap unchanged.
- GitHub search: repos matching `jev`, `typesafe`, `system one`, or `systemone` created on or after 2027-01-01. None created on 2027-01-02. Two created after 2027-01-01 19:30 UTC.
- Public X: `api.fxtwitter.com/typesafeai` returned 404. [jev-x.com](https://jev-x.com/) `/api/days` still has no totals for Dec 30, Dec 31, or Jan 1. Public X search since 2027-01-01 19:30 UTC. Nothing posted to X.

### New since last log
- [iliaskhattabi/proofguard_engine](https://github.com/iliaskhattabi/proofguard_engine) (created 2027-01-01 21:27 UTC): vulnerability scanner roadmap. `backend/scanner.py` flags functions by sensitive keywords and arithmetic AST nodes. The README calls that Jev triage, but the code does not publish a Jev question pack. Not a DecisionHarness recipe.
- [bisen/tern-x-bookmarks](https://github.com/bisen/tern-x-bookmarks) (created 2027-01-01 22:07 UTC): Tern plugin that categorizes X bookmarks. One Choice per bookmark over configured categories (defaults Read, Watch, Build, Study, Unsorted), with a rules fallback. Category classification, close to existing taxonomy/inbox routing. Not shipped.
- awesome-jev-live additions since `7d7d422` are mostly older HN stories newly listed, plus [ColaPrinceCHEN/EMERGE-Jev](https://github.com/ColaPrinceCHEN/EMERGE-Jev) (created 2026-12-08, robot manipulation harness) and [Vicente-MD/jev-resilience](https://github.com/Vicente-MD/jev-resilience) (created 2026-09-17, Spring Boot semantic failure detection). Those are not new builds since sync #17.
- Amal-David catalog additions are newly indexed older repos (games, benchmarks, routers, note taggers), not new public demos with a published question schema since sync #17.
- Public X since sync #17 did not surface a new public demo with a published question schema. One post mentioned "Typesafe AI". `from:typesafeai` returned no posts in the window.
- Still unshipped public demos: [station desk triage](https://www.jev-llm.com/use-cases/station-desk-triage/), [agentic E2E test executor](https://www.jev-llm.com/use-cases/agentic-e2e-testing/), the [Generative UI coffee ordering](https://docs.typesafe.ai/cookbooks/generative_ui.md) cookbook, and mailtriage. Winnow context sieve stays skipped: this harness is not a /compact replacement.

### Gap chosen (1)
**`option-order-bias-audit`** (`verify-gate`). Sync #15 logged [option-order bias audit](https://www.jev-llm.com/use-cases/option-order-bias-audit/) as a public demo and did not ship it. It is a pre-deploy audit of primacy bias across paired forward and reversed option orders: `ship_as_is` / `average_both_orders` / `block_model`. Not `ship-gate`, which judges one candidate output. The newer station-desk page is still a destination/urgency front door close to `inbox-triage`.

Published bands:
- >= 0.85: high confidence and no primacy bias detected: apply the rollout verdict. `ship_as_is` allows rollout only if every segment is within the caller's hard delta limit. `average_both_orders` requires both calls and a retest. `block_model` holds the release.
- 0.60-0.85, or primacy bias detected: do not ship as is. If `rollout_verdict` is `block_model`, hold the release. If it is `average_both_orders`, require both orders and retest. If confidence is below 0.85 or the answers conflict, run more paired tests and have a reviewer check the result.
- < 0.60: hold the release. Treat low confidence, missing paired runs, or a Jev error as an incomplete audit, never as a pass.

Interpretations, not published rules:
- The page does not say whether the band uses the chosen `rollout_verdict` probability or confidence. The recipe uses the chosen `rollout_verdict` probability when present, otherwise confidence.
- The page does not publish a Noul cutoff for "primacy bias detected". The recipe treats `primacy_bias_detected` >= 0.5 as detected. A missing primacy answer is not treated as no primacy bias.
- `ship_as_is` is returned only when the caller sets `within_hard_delta_limit: true`. If that check is omitted or false, the recipe holds the release.
- A high-confidence `ship_as_is` with primacy bias detected is treated as conflicting answers and returns `review_paired_tests`.
- `order_stability_score` is asked and does not override the band.

### Shipped
- Recipe: `recipes/verify-gate/option-order-bias-audit.ts`. Question wording copied from the demo page.
- Action: `ship_as_is` | `average_both_orders` | `hold_release` | `review_paired_tests`.
- Fixture: `eval/fixtures/option-order-bias-audit.jsonl` (14 offline cases), including the page's sample input and boundary cases at 0.85, 0.84, 0.60, and 0.59. Mocked probabilities are fixture values, not published model outputs.
- Wired: `recipes/catalog.ts`, `recipes/index.ts`, `eval/cli.ts`; listed in `recipes/verify-gate/README.md` and `recipes/PENDING.md`.
- `npm run build` clean; `option-order-bias-audit` fixture 14/14; full offline eval 299/299 across 62 files. No live timings.

### Proof note
- Next live proof candidates (no live measured wall in `demos/proof/multi/` yet): `option-order-bias-audit` (new this run), `page-clutter-removal` (sync #17), `task-shift-routing` (sync #16), `screenshot-calendar-gating` (sync #15), `z-machine-parser` (sync #14), `leaked-thinking-gate` (sync #13), `prompt-coach` (sync #11), `generative-ui` (sync #9), `chat-filter` (sync #8), `notes-coverage-tick` (sync #7), `collapse-duplicates` (sync #6), `skill-roster-pick` (sync #3). Also without live multi walls: the sync #4/#5 recipes. `demos/proof/multi/` still only has runners for alert-gate, keystroke-launcher, model-cost-router, row-semantic-match, and shell-command-gate. No timings recorded; a live measured video needs `TYPESAFE_API_KEY`.
