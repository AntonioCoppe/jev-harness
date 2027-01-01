import { choice, noul, score } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

export type PageActionChoice = "remove" | "keep" | "unsure";

export type PageClutterRemovalAction =
  | "hide"
  | "hide_and_offer_rule"
  | "highlight_candidate"
  | "keep";

export type PageClutterRemovalState = {
  page_url: string;
  page_type?: string;
  element: {
    tag?: string;
    selector?: string;
    position?: string;
    covers_viewport_pct?: number;
    blocks_scroll?: boolean;
    has_close_button?: boolean;
    text_snippet?: string;
  };
  /** Caller fact. A user-triggered dialog is kept even if the model would hide it. */
  user_triggered?: boolean;
};

/** Published bands on the jev-llm.com page clutter removal page. */
export const CLUTTER_CLEAR = 0.9;
export const CLUTTER_PLAUSIBLE = 0.6;
export const CLUTTER_IS_CLUTTER = 0.85;
export const CLUTTER_REUSABLE_RULE = 0.85;

export function pageClutterRemovalQuestions() {
  return {
    page_action: choice(
      "Inspect this DOM block in the context of the webpage in state. Should the extension hide it as clutter or keep it visible? Keep core content, navigation, forms, and interactive controls.",
      {
        remove:
          "The block is an unnecessary popup, promo banner, sticky upsell, or distracting overlay that is not part of the main content or user-initiated workflow.",
        keep: "The block contains primary content, essential navigation, search, login, checkout, or a user-triggered dialog.",
        unsure:
          "The DOM metadata is incomplete or it is unclear whether hiding the block would break page functionality.",
      },
    ),
    is_clutter: noul(
      "Is this DOM block unnecessary clutter such as a promotional overlay, newsletter signup modal, or distracting widget? False if it carries core content or essential UI.",
    ),
    disruption_level: score(
      "How much does this DOM block interrupt reading or using the main webpage?",
      ["core content", "minor chrome", "promotional banner", "intrusive overlay"],
    ),
    safe_reusable_rule: noul(
      "Is this element's selector pattern specific enough to save as a reusable template rule across other pages on this site without hiding real content?",
    ),
  } as const;
}

export type PageClutterRemovalQuestions = ReturnType<typeof pageClutterRemovalQuestions>;

type ChoiceLike = {
  choice?: string;
  confidence?: number;
  probabilities?: Record<string, number>;
};

type NoulLike = {
  noul?: number;
  probability?: number;
};

type Answers = {
  page_action?: ChoiceLike;
  is_clutter?: NoulLike;
  disruption_level?: { score?: number };
  safe_reusable_rule?: NoulLike;
};

function noulValue(answer: NoulLike | undefined): number | undefined {
  if (!answer) return undefined;
  if (typeof answer.noul === "number") return answer.noul;
  if (typeof answer.probability === "number") return answer.probability;
  return undefined;
}

/**
 * The page publishes bands at 0.90 and 0.60 and does not say whether that
 * value is the chosen page_action probability or the answer confidence.
 * Use the probability of the chosen page_action when present; otherwise
 * use the answer's confidence. disruption_level is asked and does not
 * override the band.
 */
export function chosenPageActionStrength(answer: ChoiceLike | undefined): number | undefined {
  if (!answer) return undefined;
  const picked = answer.choice;
  if (picked && answer.probabilities && typeof answer.probabilities[picked] === "number") {
    return answer.probabilities[picked];
  }
  if (typeof answer.confidence === "number") return answer.confidence;
  return undefined;
}

export function decidePageClutterRemoval(
  answers: Answers,
  state?: Pick<PageClutterRemovalState, "user_triggered">,
): PageClutterRemovalAction {
  if (state?.user_triggered === true) return "keep";

  const picked = answers.page_action?.choice;
  if (picked === "unsure") return "keep";

  const strength = chosenPageActionStrength(answers.page_action);
  if (strength === undefined) return "keep";

  const clutter = noulValue(answers.is_clutter);
  const reusable = noulValue(answers.safe_reusable_rule);

  if (strength >= CLUTTER_CLEAR) {
    if (picked === "remove" && clutter !== undefined && clutter >= CLUTTER_IS_CLUTTER) {
      if (reusable !== undefined && reusable >= CLUTTER_REUSABLE_RULE) {
        return "hide_and_offer_rule";
      }
      return "hide";
    }
    // High band hides only remove plus is_clutter >= 0.85. Other high-confidence
    // choices stay visible. The page does not name a separate action for them.
    return "keep";
  }

  if (strength >= CLUTTER_PLAUSIBLE) {
    // Middle band: keep visible by default, or highlight as a manual candidate.
    // Highlight only when the chosen action is remove. Otherwise keep.
    if (picked === "remove") return "highlight_candidate";
    return "keep";
  }

  return "keep";
}

export const pageClutterRemovalRecipe = defineRecipe<
  PageClutterRemovalQuestions,
  PageClutterRemovalAction,
  PageClutterRemovalState
>({
  id: "page-clutter-removal",
  name: "Page Clutter Removal",
  category: "row-judgment",
  description:
    "Decide whether one candidate DOM block is clutter to hide. Hide only when page_action is remove at >= 0.90 and is_clutter >= 0.85; also offer a reusable site rule when safe_reusable_rule >= 0.85. 0.60-0.90 highlights a remove candidate and otherwise keeps the block. < 0.60, unsure, or a user-triggered dialog keeps the block.",
  module: "recipes/row-judgment/page-clutter-removal.ts",
  runner: "runPageClutterRemoval",
  questions: [
    { name: "page_action", kind: "choice" },
    { name: "is_clutter", kind: "noul" },
    { name: "disruption_level", kind: "score" },
    { name: "safe_reusable_rule", kind: "noul" },
  ],
  actions: ["hide", "hide_and_offer_rule", "highlight_candidate", "keep"],
  defaultMinConfidence: 0,
  defaultOnLowConfidence: "proceed",
  tags: ["clutter", "dom", "browser", "keep-drop", "row-judgment"],
  buildQuestions: () => pageClutterRemovalQuestions(),
  decide: ({ answers }, state) =>
    decidePageClutterRemoval(answers as unknown as Answers, state),
});

export async function runPageClutterRemoval(
  harness: DecisionHarness,
  state: PageClutterRemovalState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<PageClutterRemovalQuestions, PageClutterRemovalAction>> {
  return pageClutterRemovalRecipe.run(harness, state, opts);
}
