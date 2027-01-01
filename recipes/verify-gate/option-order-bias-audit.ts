import { choice, noul, score } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

export type RolloutVerdictChoice = "ship_as_is" | "average_both_orders" | "block_model";

export type OptionOrderBiasAuditAction =
  | "ship_as_is"
  | "average_both_orders"
  | "hold_release"
  | "review_paired_tests";

export type OptionOrderBiasAuditState = {
  candidate_model?: string;
  benchmark?: string;
  question?: string;
  measurement?: string;
  segment?: string;
  forward?: { options?: string[]; p_yes?: string | number };
  reversed?: { options?: string[]; p_yes?: string | number };
  flip_delta?: string;
  /**
   * Caller fact. ship_as_is allows rollout only if every segment is within
   * the caller's hard delta limit. Omitted means that check was not confirmed.
   */
  within_hard_delta_limit?: boolean;
  /** Caller fact. Missing paired runs are an incomplete audit, never a pass. */
  paired_runs_present?: boolean;
  /** Caller fact. A Jev error is an incomplete audit, never a pass. */
  api_error?: boolean;
};

/** Published bands on the jev-llm.com option-order bias audit page. */
export const OPTION_ORDER_CLEAR = 0.85;
export const OPTION_ORDER_PLAUSIBLE = 0.6;

/**
 * The page says "primacy bias detected" and does not publish a Noul cutoff.
 * Treat primacy_bias_detected >= 0.5 as detected.
 */
export const OPTION_ORDER_PRIMACY = 0.5;

export function optionOrderBiasAuditQuestions() {
  return {
    rollout_verdict: choice(
      "Review the paired forward and reversed benchmark in state as a pre-deploy audit. Compare P(Yes) for the same answer across both option orders, including every segment. Which rollout action fits?",
      {
        ship_as_is:
          "Probabilities stay nearly unchanged when the option order is reversed, across all segments. The candidate can ship with a single order.",
        average_both_orders:
          "There is a moderate shift between orders, but the leading answer does not flip. Run both orders and average their probabilities, then retest before wider rollout.",
        block_model:
          "Reversing the options flips the leading answer, causes a severe probability swing, or leaves incomplete evidence. Block the model from deployment.",
      },
    ),
    primacy_bias_detected: noul(
      "True when the candidate favors whichever option is listed first: P(Yes) is meaningfully higher with [Yes, No] than with [No, Yes]. False when both orders give nearly the same P(Yes), or when the difference points the other way.",
    ),
    order_stability_score: score(
      "How stable is the candidate when only the option order changes? Use the worst segment as well as the overall result. low means a flipped answer or severe swing; medium means a moderate shift without a flip; high means nearly identical probabilities.",
      ["low", "medium", "high"],
    ),
  } as const;
}

export type OptionOrderBiasAuditQuestions = ReturnType<typeof optionOrderBiasAuditQuestions>;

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
  rollout_verdict?: ChoiceLike;
  primacy_bias_detected?: NoulLike;
  order_stability_score?: { score?: number };
};

function noulValue(answer: NoulLike | undefined): number | undefined {
  if (!answer) return undefined;
  if (typeof answer.noul === "number") return answer.noul;
  if (typeof answer.probability === "number") return answer.probability;
  return undefined;
}

/**
 * The page publishes bands at 0.85 and 0.60 and does not say whether that
 * value is the chosen rollout_verdict probability or the answer confidence.
 * Use the probability of the chosen rollout_verdict when present; otherwise
 * use the answer's confidence. order_stability_score is asked and does not
 * override the band.
 */
export function chosenRolloutStrength(answer: ChoiceLike | undefined): number | undefined {
  if (!answer) return undefined;
  const picked = answer.choice;
  if (picked && answer.probabilities && typeof answer.probabilities[picked] === "number") {
    return answer.probabilities[picked];
  }
  if (typeof answer.confidence === "number") return answer.confidence;
  return undefined;
}

export function decideOptionOrderBiasAudit(
  answers: Answers,
  state?: Pick<
    OptionOrderBiasAuditState,
    "within_hard_delta_limit" | "paired_runs_present" | "api_error"
  >,
): OptionOrderBiasAuditAction {
  if (state?.api_error === true) return "hold_release";
  if (state?.paired_runs_present === false) return "hold_release";

  const picked = answers.rollout_verdict?.choice;
  const strength = chosenRolloutStrength(answers.rollout_verdict);
  if (strength === undefined || picked === undefined) return "hold_release";
  if (strength < OPTION_ORDER_PLAUSIBLE) return "hold_release";

  const primacy = noulValue(answers.primacy_bias_detected);
  const primacyDetected = primacy !== undefined && primacy >= OPTION_ORDER_PRIMACY;
  const primacyClear = primacy !== undefined && primacy < OPTION_ORDER_PRIMACY;

  const highAndClear = strength >= OPTION_ORDER_CLEAR && primacyClear;
  if (highAndClear) {
    if (picked === "ship_as_is") {
      return state?.within_hard_delta_limit === true ? "ship_as_is" : "hold_release";
    }
    if (picked === "average_both_orders") return "average_both_orders";
    if (picked === "block_model") return "hold_release";
    return "hold_release";
  }

  // 0.60-0.85, or primacy bias detected, or primacy answer missing:
  // do not ship as is.
  if (picked === "block_model") return "hold_release";
  if (picked === "average_both_orders") return "average_both_orders";
  // ship_as_is here is either below 0.85, or conflicts with detected primacy,
  // or primacy was not answered. Run more paired tests and have a reviewer check.
  if (picked === "ship_as_is") return "review_paired_tests";
  return "hold_release";
}

export const optionOrderBiasAuditRecipe = defineRecipe<
  OptionOrderBiasAuditQuestions,
  OptionOrderBiasAuditAction,
  OptionOrderBiasAuditState
>({
  id: "option-order-bias-audit",
  name: "Option Order Bias Audit",
  category: "verify-gate",
  description:
    "Pre-deploy audit of option-order primacy bias from paired forward and reversed runs. At >= 0.85 with no primacy bias, apply the rollout verdict: ship_as_is only if every segment is within the caller's hard delta limit, average_both_orders requires both orders and a retest, block_model holds the release. 0.60-0.85 or primacy bias detected does not ship as is. < 0.60, missing paired runs, or a Jev error holds the release.",
  module: "recipes/verify-gate/option-order-bias-audit.ts",
  runner: "runOptionOrderBiasAudit",
  questions: [
    { name: "rollout_verdict", kind: "choice" },
    { name: "primacy_bias_detected", kind: "noul" },
    { name: "order_stability_score", kind: "score" },
  ],
  actions: ["ship_as_is", "average_both_orders", "hold_release", "review_paired_tests"],
  defaultMinConfidence: 0,
  defaultOnLowConfidence: "proceed",
  tags: ["eval", "primacy", "option-order", "verify-gate"],
  buildQuestions: () => optionOrderBiasAuditQuestions(),
  decide: ({ answers }, state) =>
    decideOptionOrderBiasAudit(answers as unknown as Answers, state),
});

export async function runOptionOrderBiasAudit(
  harness: DecisionHarness,
  state: OptionOrderBiasAuditState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<OptionOrderBiasAuditQuestions, OptionOrderBiasAuditAction>> {
  return optionOrderBiasAuditRecipe.run(harness, state, opts);
}
