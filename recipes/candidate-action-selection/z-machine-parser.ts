import { choice, noul, score } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

export type ZMachineVerb = "light" | "take" | "examine" | "move" | "drop" | "unsupported";
export type ZMachineTarget =
  | "brass_lantern"
  | "keys"
  | "food"
  | "stream"
  | "building_exit"
  | "none";

export type ZMachineParserAction = string;

export type ZMachineParserState = {
  room_state: string;
  player_input: string;
};

/** Published bands on the jev-llm.com Z-machine page. */
export const Z_MACHINE_CLEAR = 0.85;
export const Z_MACHINE_PLAUSIBLE = 0.6;

/**
 * The page says "needs_clarification high" and does not publish a numeric cutoff.
 * Treat the Noul as high when yes is at least as likely as no (>= 0.5).
 * That midpoint is an interpretation, not a published threshold.
 */
export const Z_MACHINE_CLARIFY_HIGH = 0.5;

const REVERSIBLE_VERBS = new Set(["examine", "move"]);

export function zMachineParserQuestions() {
  return {
    verb: choice(
      "Given the current room state and the player's raw input (allowing casual phrasing and typos), pick the single Z-machine verb the player intends.",
      {
        light: "Switch on, ignite, or burn a light source such as a brass lantern",
        take: "Pick up, grab, or loot an item currently in the room",
        examine: "Look at, inspect, or check what is inside an object or feature",
        move: "Enter, exit, or travel through an available room exit",
        drop: "Put down or leave behind a carried item",
        unsupported: "The input does not map to any valid action in this room",
      },
    ),
    target: choice(
      "Pick the single in-scope object or exit in the current room that the player's command refers to. Never pick an item not present in the room.",
      {
        brass_lantern: "The shiny brass lantern / lamp in the room",
        keys: "The set of keys in the room",
        food: "The tasty food in the room",
        stream: "The stream outside the building",
        building_exit: "Entering or leaving the building (in / out)",
        none: "No valid in-scope object or exit matches the command",
      },
    ),
    command_fit: score(
      "How cleanly does the player's input translate to a valid Z-machine command in the current room?",
      ["none", "low", "medium", "high"],
    ),
    needs_clarification: noul(
      "The command is ambiguous, references an item not in scope, or cannot be safely translated without asking the player.",
    ),
  } as const;
}

export type ZMachineParserQuestions = ReturnType<typeof zMachineParserQuestions>;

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
  verb?: ChoiceLike;
  target?: ChoiceLike;
  command_fit?: { score?: number };
  needs_clarification?: NoulLike;
};

/**
 * The page sample sets gate confidence to 0.89, and the FAQ says the sample
 * turn scores the light/burn verb at 89%. Use the chosen verb probability.
 */
export function chosenVerbStrength(answer: ChoiceLike | undefined): number | undefined {
  if (!answer) return undefined;
  const picked = answer.choice;
  if (picked && answer.probabilities && typeof answer.probabilities[picked] === "number") {
    return answer.probabilities[picked];
  }
  if (typeof answer.confidence === "number") return answer.confidence;
  return undefined;
}

function clarificationProbability(answer: NoulLike | undefined): number | undefined {
  if (!answer) return undefined;
  if (typeof answer.noul === "number") return answer.noul;
  if (typeof answer.probability === "number") return answer.probability;
  return undefined;
}

export function decideZMachineParser(answers: Answers): ZMachineParserAction {
  const verb = answers.verb?.choice ?? "unsupported";
  const target = answers.target?.choice ?? "none";
  const strength = chosenVerbStrength(answers.verb);
  const clarify = clarificationProbability(answers.needs_clarification);

  const clarifyHigh = clarify !== undefined && clarify >= Z_MACHINE_CLARIFY_HIGH;
  const untranslatable = verb === "unsupported" || target === "none";
  if (clarifyHigh || untranslatable || strength === undefined || strength < Z_MACHINE_PLAUSIBLE) {
    return "clarify";
  }
  if (strength < Z_MACHINE_CLEAR) {
    if (REVERSIBLE_VERBS.has(verb)) return `execute:${verb}:${target}`;
    return `preview:${verb}:${target}`;
  }
  return `execute:${verb}:${target}`;
}

export const zMachineParserRecipe = defineRecipe<
  ZMachineParserQuestions,
  ZMachineParserAction,
  ZMachineParserState
>({
  id: "z-machine-parser",
  name: "Z-machine Parser",
  category: "candidate-action-selection",
  description:
    "Translate a casual text-adventure command into a Z-machine verb and in-scope target. Bands on the chosen verb probability: >= 0.85 execute, 0.60-0.85 execute only examine/move else preview, < 0.60 or needs_clarification high asks the player.",
  module: "recipes/candidate-action-selection/z-machine-parser.ts",
  runner: "runZMachineParser",
  questions: [
    { name: "verb", kind: "choice" },
    { name: "target", kind: "choice" },
    { name: "command_fit", kind: "score" },
    { name: "needs_clarification", kind: "noul" },
  ],
  actions: ["execute:<verb>:<target>", "preview:<verb>:<target>", "clarify"],
  defaultMinConfidence: 0,
  defaultOnLowConfidence: "proceed",
  tags: ["games", "z-machine", "parser", "candidate-action-selection"],
  buildQuestions: () => zMachineParserQuestions(),
  decide: ({ answers }) => decideZMachineParser(answers as unknown as Answers),
});

export async function runZMachineParser(
  harness: DecisionHarness,
  state: ZMachineParserState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<ZMachineParserQuestions, ZMachineParserAction>> {
  return zMachineParserRecipe.run(harness, state, opts);
}
