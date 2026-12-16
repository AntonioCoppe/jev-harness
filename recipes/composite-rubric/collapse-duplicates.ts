import { noul } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

/** Comma-separated ids to keep, in input order (e.g. "r1,r3"). */
export type CollapseDuplicatesAction = string;

export type CollapseDuplicatesItem = {
  id: string;
  /** Title / snippet / text of the item (search result, feed item, scraped page). */
  text: string;
  url?: string;
};

export type CollapseDuplicatesState = {
  /** Items in rank / arrival order. The first item of each set of copies is kept. */
  items: CollapseDuplicatesItem[];
  /** Optional free-text context, e.g. the search query. */
  query?: string;
};

type Answers = Record<string, { noul: number }>;

/** Pattern page default: drop when P(copy of an already-kept item) >= 0.7. */
export const COLLAPSE_DUPLICATES_THRESHOLD = 0.7;

export const copyKey = (laterId: string, earlierId: string): string =>
  `${laterId}_copies_${earlierId}`;

/**
 * Collapse duplicates (TypeSafe pattern, 2026-12-13): one Noul per pair of items, "is the later item
 * a copy of the earlier one?", all in one request (speculative fan-out). Code walks the items in
 * order and keeps each one unless it is a copy of an item already kept.
 * Shape: composite-rubric / pairwise (independent pair judgments combined by code).
 *
 * Evidence: https://docs.typesafe.ai/patterns/collapse-duplicates and the
 * "Answers from web search" cookbook + "Web search answers" demo (step 3: collapse duplicate results).
 * Copies, not agreement: pages that report the same facts in their own words are not copies.
 * Equation: copies read twice = wasted reader / LLM tokens; double-counted sources = skewed answers.
 */
export const collapseDuplicatesRecipe = defineRecipe<
  Record<string, import("@typesafe-ai/sdk").NoulQuestion>,
  CollapseDuplicatesAction,
  CollapseDuplicatesState
>({
  id: "collapse-duplicates",
  name: "Collapse Duplicates",
  category: "composite-rubric",
  description:
    "Pairwise copy check: one Noul per pair (is the later item a copy of the earlier one?) → ids to keep, first of each set of copies.",
  module: "recipes/composite-rubric/collapse-duplicates.ts",
  runner: "runCollapseDuplicates",
  questions: [{ name: "<later-id>_copies_<earlier-id>", kind: "noul" }],
  actions: ["<kept-ids, comma-separated>"],
  defaultMinConfidence: 0.5,
  defaultOnLowConfidence: "review",
  tags: ["dedupe", "duplicates", "search-results", "feeds", "pairwise", "fan-out", "composite-rubric"],
  buildQuestions: (state) => buildCollapseDuplicatesQuestions(state.items),
  // Send items keyed by id in rank order, as on the pattern page, so each pair question can name its entries.
  entryState: (state) => ({
    ...(state.query ? { query: state.query } : {}),
    items: Object.fromEntries(
      state.items.map((i) => [i.id, i.url ? { url: i.url, text: i.text } : { text: i.text }]),
    ),
  }),
  decide: ({ answers }, state) =>
    keptCollapseDuplicates(answers as unknown as Answers, state.items).join(","),
});

/** Ids kept after collapsing copies (first item of each set of copies stays). */
export function keptCollapseDuplicates(
  answers: Answers,
  items: CollapseDuplicatesItem[],
  threshold: number = COLLAPSE_DUPLICATES_THRESHOLD,
): string[] {
  const kept: string[] = [];
  for (const item of items) {
    const isCopy = kept.some(
      (earlier) => (answers[copyKey(item.id, earlier)]?.noul ?? 0) >= threshold,
    );
    if (!isCopy) kept.push(item.id);
  }
  return kept;
}

export function decideCollapseDuplicates(
  answers: Answers,
  items: CollapseDuplicatesItem[],
): CollapseDuplicatesAction {
  return keptCollapseDuplicates(answers, items).join(",");
}

function buildCollapseDuplicatesQuestions(
  items: CollapseDuplicatesItem[],
): Record<string, import("@typesafe-ai/sdk").NoulQuestion> {
  if (items.length < 2) throw new Error("collapse-duplicates requires at least 2 items");
  const ids = items.map((i) => i.id);
  if (new Set(ids).size !== ids.length) throw new Error("collapse-duplicates requires unique item ids");
  const questions: Record<string, import("@typesafe-ai/sdk").NoulQuestion> = {};
  for (let i = 1; i < items.length; i++) {
    for (let j = 0; j < i; j++) {
      const later = items[i].id;
      const earlier = items[j].id;
      questions[copyKey(later, earlier)] = noul(
        `\`items\` entry "${later}" is a copy of \`items\` entry "${earlier}"`,
        {
          true: "The same page or article: the same text at another address, a mirror, a republished copy, or a page that repeats the other almost word for word",
          false: "Different pages, even if they agree on the facts or cover the same event",
        },
      );
    }
  }
  return questions;
}

export function collapseDuplicatesQuestions(
  items: CollapseDuplicatesItem[],
): Record<string, import("@typesafe-ai/sdk").NoulQuestion> {
  return buildCollapseDuplicatesQuestions(items);
}

export type CollapseDuplicatesQuestions = ReturnType<typeof collapseDuplicatesQuestions>;

export async function runCollapseDuplicates(
  harness: DecisionHarness,
  state: CollapseDuplicatesState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<CollapseDuplicatesQuestions, CollapseDuplicatesAction>> {
  return collapseDuplicatesRecipe.run(harness, state, opts);
}
