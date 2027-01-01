import { choice, score } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

export type TaskShiftChoice = "same_task" | "partial_shift" | "new_task";
export type RerouteChoice = "reroute" | "keep_route";

export type TaskShiftRoutingAction =
  | "reroute"
  | "keep_route"
  | "keep_unless_task_type_differs"
  | "keep_route_review";

export type TaskShiftRoutingState = {
  last_human_message: string;
  new_human_message: string;
  /**
   * Optional caller fact. The middle band keeps the current model unless the
   * new message's task type maps to a different route. That mapping is code's,
   * not one of the three questions. When omitted, the middle partial_shift
   * case returns keep_unless_task_type_differs.
   */
  new_task_type_maps_to_different_route?: boolean;
};

/** Published bands on the jev-llm.com mid-thread task-shift routing page. */
export const TASK_SHIFT_CLEAR = 0.85;
export const TASK_SHIFT_PLAUSIBLE = 0.6;

export function taskShiftRoutingQuestions() {
  return {
    task_shift: choice(
      "Compare `new_human_message` with `last_human_message` in the same coding thread. How much has the task shifted?",
      {
        same_task:
          "The new message continues the same task: a follow-up, clarification, correction, or next step on the same work, such as asking for a test or a small adjustment",
        partial_shift:
          "The new message stays on the same feature or area but changes the kind of work, such as moving from fixing a bug to investigating its cause or extending the feature",
        new_task:
          "The new message starts a different task, such as dropping a bugfix to ask for a design, or moving to an unrelated part of the product",
      },
    ),
    shift_degree: score(
      "How far has the task in `new_human_message` moved from the task in `last_human_message`? Score low when it continues the same work, medium when the area stays but the kind of work changes, and high when it is a different task.",
      ["low", "medium", "high"],
    ),
    reroute_mid_thread: choice(
      "Should the harness reconsider which model or workflow handles the rest of the thread, given how `new_human_message` relates to `last_human_message`?",
      {
        reroute:
          "The task has shifted enough that the current model or workflow may no longer fit; reconsider the route for the rest of the thread",
        keep_route:
          "The new message continues the same task, so keep the current model and workflow",
      },
    ),
  } as const;
}

export type TaskShiftRoutingQuestions = ReturnType<typeof taskShiftRoutingQuestions>;

type ChoiceLike = {
  choice?: string;
  confidence?: number;
  probabilities?: Record<string, number>;
};

type Answers = {
  task_shift?: ChoiceLike;
  shift_degree?: { score?: number };
  reroute_mid_thread?: ChoiceLike;
};

/**
 * The page calls the gated value the "shift probability" and does not say
 * whether that is the chosen task_shift probability or the answer confidence.
 * Use the probability of the chosen task_shift when present; otherwise use
 * the answer's confidence. shift_degree is asked and does not override the band.
 */
export function chosenTaskShiftStrength(answer: ChoiceLike | undefined): number | undefined {
  if (!answer) return undefined;
  const picked = answer.choice;
  if (picked && answer.probabilities && typeof answer.probabilities[picked] === "number") {
    return answer.probabilities[picked];
  }
  if (typeof answer.confidence === "number") return answer.confidence;
  return undefined;
}

export function decideTaskShiftRouting(
  answers: Answers,
  state?: Pick<TaskShiftRoutingState, "new_task_type_maps_to_different_route">,
): TaskShiftRoutingAction {
  const shift = answers.task_shift?.choice;
  const reroute = answers.reroute_mid_thread?.choice;
  const strength = chosenTaskShiftStrength(answers.task_shift);

  if (strength === undefined) return "keep_route_review";

  if (strength >= TASK_SHIFT_CLEAR) {
    if (shift === "new_task" || reroute === "reroute") return "reroute";
    return "keep_route";
  }

  if (strength >= TASK_SHIFT_PLAUSIBLE) {
    if (shift === "partial_shift") {
      const maps = state?.new_task_type_maps_to_different_route;
      if (maps === true) return "reroute";
      if (maps === false) return "keep_route";
      return "keep_unless_task_type_differs";
    }
    return "keep_route";
  }

  return "keep_route_review";
}

export const taskShiftRoutingRecipe = defineRecipe<
  TaskShiftRoutingQuestions,
  TaskShiftRoutingAction,
  TaskShiftRoutingState
>({
  id: "task-shift-routing",
  name: "Task Shift Routing",
  category: "confidence-front-door",
  description:
    "Compare the last and new human message in a coding thread and decide whether to keep the current model route or reroute mid-thread. Bands on the chosen task_shift probability: >= 0.85 reroute when task_shift is new_task or reroute_mid_thread is reroute, otherwise keep; 0.60-0.85 keep unless task_shift is partial_shift, which keeps the current model unless the new message's task type maps to a different route; < 0.60 keep the current route and log for review.",
  module: "recipes/confidence-front-door/task-shift-routing.ts",
  runner: "runTaskShiftRouting",
  questions: [
    { name: "task_shift", kind: "choice" },
    { name: "shift_degree", kind: "score" },
    { name: "reroute_mid_thread", kind: "choice" },
  ],
  actions: ["reroute", "keep_route", "keep_unless_task_type_differs", "keep_route_review"],
  defaultMinConfidence: 0,
  defaultOnLowConfidence: "proceed",
  tags: ["routing", "task-shift", "mid-thread", "confidence-front-door"],
  buildQuestions: () => taskShiftRoutingQuestions(),
  decide: ({ answers }, state) =>
    decideTaskShiftRouting(answers as unknown as Answers, state),
});

export async function runTaskShiftRouting(
  harness: DecisionHarness,
  state: TaskShiftRoutingState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<TaskShiftRoutingQuestions, TaskShiftRoutingAction>> {
  return taskShiftRoutingRecipe.run(harness, state, opts);
}
