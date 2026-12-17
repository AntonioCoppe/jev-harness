import { score } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

/** Comma-separated ids of covered criteria in checklist order, or "none". */
export type NotesCoverageTickAction = string;

export type NotesCoverageCriterion = {
  id: string;
  /** What Jev looks for in the transcript (the cookbook's criterion "description"). */
  description: string;
};

export type NotesCoverageTickState = {
  /** The full transcript so far (cumulative, not just the latest chunk). */
  transcript: string;
  /** Checklist criteria in display order. */
  criteria: NotesCoverageCriterion[];
  /** Criterion ids already ticked on earlier ticks. They stay ticked and are not asked again. */
  covered?: string[];
};

type Answers = Record<string, { score: number }>;

/** The cookbook's five coverage levels, indexed from 0 by the SDK. */
export const NOTES_COVERAGE_LEVELS = [
  "Not mentioned at all",
  "Briefly or indirectly mentioned",
  "Mentioned directly",
  "Mostly covered",
  "Covered well and with useful detail",
] as const;

/**
 * Coverage threshold on the live app's 1-5 display scale (the cookbook's COVERED_AT = 2.5,
 * described there as the demo's local threshold, not a Jev confidence value).
 */
export const NOTES_COVERAGE_COVERED_AT = 2.5;

export const coverageKey = (criterionId: string): string => `coverage__${criterionId}`;

/**
 * Notes coverage tick (TypeSafe "Intelliprompter" cookbook): the state is the full transcript so
 * far; one Score per criterion not yet covered, "How completely has the speaker covered this
 * criterion?", all in one request. Code marks a criterion covered when its score on the 1-5 display
 * scale (SDK score + 1) reaches 2.5, and a covered criterion stays covered on later ticks.
 * Shape: live-multi-judgment (as the stream grows, fan out independent Scores on the same state).
 *
 * Evidence: https://docs.typesafe.ai/cookbooks/intelliprompter (with a demo video). Related community
 * shape: mgd34msu/meddpicc-wingman (checks off covered MEDDPICC elements on a live call).
 * One tick per call: the caller keeps the covered set and passes it back as `covered`.
 */
export const notesCoverageTickRecipe = defineRecipe<
  Record<string, import("@typesafe-ai/sdk").ScoreQuestion>,
  NotesCoverageTickAction,
  NotesCoverageTickState
>({
  id: "notes-coverage-tick",
  name: "Notes Coverage Tick",
  category: "live-multi-judgment",
  description:
    "Live checklist tick: one Score per not-yet-covered criterion over the transcript so far → covered criterion ids (1-5 display score >= 2.5), previously covered ids stay covered.",
  module: "recipes/live-multi-judgment/notes-coverage-tick.ts",
  runner: "runNotesCoverageTick",
  questions: [{ name: "coverage__<criterion-id>", kind: "score" }],
  actions: ["<covered-ids, comma-separated>", "none"],
  defaultMinConfidence: 0.5,
  defaultOnLowConfidence: "review",
  tags: ["live", "transcript", "checklist", "coverage", "teleprompter", "score", "fan-out", "live-multi-judgment"],
  buildQuestions: (state) => buildNotesCoverageTickQuestions(state.criteria, state.covered ?? []),
  // The cookbook sends only the transcript as state; criteria travel in the question instructions.
  entryState: (state) => ({ transcript: state.transcript }),
  decide: ({ answers }, state) =>
    decideNotesCoverageTick(answers as unknown as Answers, state.criteria, state.covered ?? []),
});

/** Criteria still to score: checklist order, minus ids already covered. */
export function pendingNotesCoverageCriteria(
  criteria: NotesCoverageCriterion[],
  covered: string[] = [],
): NotesCoverageCriterion[] {
  const done = new Set(covered);
  return criteria.filter((c) => !done.has(c.id));
}

/**
 * Covered criterion ids after this tick, in checklist order: ids already covered before, plus
 * pending criteria whose 1-5 display score (SDK score + 1) is >= the threshold.
 */
export function coveredNotesCoverage(
  answers: Answers,
  criteria: NotesCoverageCriterion[],
  covered: string[] = [],
  coveredAt: number = NOTES_COVERAGE_COVERED_AT,
): string[] {
  const done = new Set(covered);
  for (const c of pendingNotesCoverageCriteria(criteria, covered)) {
    const a = answers[coverageKey(c.id)];
    if (a && a.score + 1 >= coveredAt) done.add(c.id);
  }
  return criteria.filter((c) => done.has(c.id)).map((c) => c.id);
}

export function decideNotesCoverageTick(
  answers: Answers,
  criteria: NotesCoverageCriterion[],
  covered: string[] = [],
): NotesCoverageTickAction {
  const ids = coveredNotesCoverage(answers, criteria, covered);
  return ids.length > 0 ? ids.join(",") : "none";
}

function buildNotesCoverageTickQuestions(
  criteria: NotesCoverageCriterion[],
  covered: string[],
): Record<string, import("@typesafe-ai/sdk").ScoreQuestion> {
  if (criteria.length < 1) throw new Error("notes-coverage-tick requires at least 1 criterion");
  const ids = criteria.map((c) => c.id);
  if (new Set(ids).size !== ids.length) throw new Error("notes-coverage-tick requires unique criterion ids");
  const pending = pendingNotesCoverageCriteria(criteria, covered);
  if (pending.length < 1) {
    throw new Error("notes-coverage-tick: every criterion is already covered, nothing to ask");
  }
  const questions: Record<string, import("@typesafe-ai/sdk").ScoreQuestion> = {};
  for (const c of pending) {
    questions[coverageKey(c.id)] = score(
      `How completely has the speaker covered this criterion in \`transcript\`: "${c.description}"`,
      [...NOTES_COVERAGE_LEVELS],
    );
  }
  return questions;
}

export function notesCoverageTickQuestions(
  criteria: NotesCoverageCriterion[],
  covered: string[] = [],
): Record<string, import("@typesafe-ai/sdk").ScoreQuestion> {
  return buildNotesCoverageTickQuestions(criteria, covered);
}

export type NotesCoverageTickQuestions = ReturnType<typeof notesCoverageTickQuestions>;

export async function runNotesCoverageTick(
  harness: DecisionHarness,
  state: NotesCoverageTickState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<NotesCoverageTickQuestions, NotesCoverageTickAction>> {
  return notesCoverageTickRecipe.run(harness, state, opts);
}
