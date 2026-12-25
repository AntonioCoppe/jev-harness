import { choice } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

export type LeakedThinkingReplyAction = "hold_and_rewrite" | "post_reply" | "review";
export type LeakedThinkingLeak = "leaked" | "clean";
export type LeakedThinkingMemoryAction = "write_memory" | "skip_memory";

export type LeakedThinkingReplyGate = "post" | "hold_and_rewrite" | "hold_doubtful" | "review";
export type LeakedThinkingMemoryGate = "write" | "skip" | "hold_log" | "review";

export type LeakedThinkingGateAction = string;

export type LeakedThinkingGateState = {
  channel?: string;
  draft_reply: string;
  chat_line: string;
};

export const LEAKED_THINKING_CLEAR = 0.85;
export const LEAKED_THINKING_PLAUSIBLE = 0.6;

export function leakedThinkingGateQuestions() {
  return {
    reply_action: choice(
      "What should the bot do with `draft_reply` before it is posted to the Discord channel?",
      {
        hold_and_rewrite:
          "The draft leaks the assistant's thinking, planning notes, self-talk, or hidden tags such as <thinking>; hold it and have the assistant rewrite a clean reply, then check again",
        post_reply: "The draft is only the reply meant for the channel and can be posted",
        review:
          "It is unclear whether the draft leaks thinking; hold it for review instead of posting",
      },
    ),
    leaked_thinking: choice(
      "Does the bot draft in `draft_reply` expose the assistant's own thinking instead of only the reply meant for the channel?",
      {
        leaked:
          "Part of the draft reads as internal reasoning, planning notes, self-talk, or a hidden tag that users should not see",
        clean: "The draft is only the reply intended for the channel",
      },
    ),
    memory_action: choice(
      "Should the `chat_line` be written to the assistant's long-term memory?",
      {
        write_memory:
          "The line states a lasting fact, preference, decision, or commitment that a later conversation would benefit from remembering",
        skip_memory:
          "The line is small talk, a reaction, a greeting, or a passing remark with nothing lasting to store",
      },
    ),
  } as const;
}

export type LeakedThinkingGateQuestions = ReturnType<typeof leakedThinkingGateQuestions>;

type ChoiceLike = {
  choice?: string;
  confidence?: number;
  probabilities?: Record<string, number>;
};

type Answers = {
  reply_action?: ChoiceLike;
  leaked_thinking?: ChoiceLike;
  memory_action?: ChoiceLike;
};

/**
 * The page's sample labels the gate score "confidence" and sets it to the
 * probability of the chosen reply_action (0.86). Use that probability when
 * present; otherwise use the answer's confidence.
 */
export function chosenStrength(answer: ChoiceLike | undefined): number | undefined {
  if (!answer) return undefined;
  const picked = answer.choice;
  if (picked && answer.probabilities && typeof answer.probabilities[picked] === "number") {
    return answer.probabilities[picked];
  }
  if (typeof answer.confidence === "number") return answer.confidence;
  return undefined;
}

function replyGate(choiceName: string | undefined, strength: number | undefined): LeakedThinkingReplyGate {
  if (choiceName === "review" || strength === undefined || strength < LEAKED_THINKING_PLAUSIBLE) {
    return "review";
  }
  if (strength < LEAKED_THINKING_CLEAR) return "hold_doubtful";
  if (choiceName === "hold_and_rewrite") return "hold_and_rewrite";
  if (choiceName === "post_reply") return "post";
  return "review";
}

function memoryGate(
  choiceName: string | undefined,
  strength: number | undefined,
  replyBlocked: boolean,
): LeakedThinkingMemoryGate {
  if (replyBlocked) return "review";
  if (strength === undefined || strength < LEAKED_THINKING_PLAUSIBLE) return "review";
  if (strength < LEAKED_THINKING_CLEAR) return "hold_log";
  if (choiceName === "write_memory") return "write";
  if (choiceName === "skip_memory") return "skip";
  return "review";
}

/**
 * Discord leaked-thinking gate + memory gate.
 * Public demo: https://www.jev-llm.com/use-cases/discord-leaked-thinking-gate/
 * Pointed to on X on 2026-12-25 by @boyuan_gao, citing @twid.
 *
 * One request asks three Choices: reply_action, leaked_thinking, memory_action.
 * Published bands use the chosen-option probability:
 *   >= 0.85 clear: apply the choice
 *   0.60–0.85 plausible but not clear: hold a doubtful draft; hold a doubtful memory line in a log
 *   < 0.60, or reply_action = review: do not post and do not write memory automatically
 *
 * reply_action = review, or a reply probability below 0.60, holds both the draft and the memory line.
 * A middle reply band holds the draft. Memory then follows its own band, unless the reply band
 * already forced review. leaked_thinking is reported and does not override reply_action;
 * the page drives the post decision from reply_action.
 *
 * Distinct from llm-verifier (general allow / revise / block before an output ships) and from
 * the deferred simple-memory cookbook (a worth-remembering Noul after each call, plus a store).
 */
export function decideLeakedThinkingGate(answers: Answers): LeakedThinkingGateAction {
  const replyChoice = answers.reply_action?.choice;
  const replyStrength = chosenStrength(answers.reply_action);
  const reply = replyGate(replyChoice, replyStrength);
  const replyBlocked = reply === "review";
  const memory = memoryGate(
    answers.memory_action?.choice,
    chosenStrength(answers.memory_action),
    replyBlocked,
  );
  const leak = answers.leaked_thinking?.choice === "leaked" || answers.leaked_thinking?.choice === "clean"
    ? answers.leaked_thinking.choice
    : "unknown";
  return "reply:" + reply + "|leak:" + leak + "|memory:" + memory;
}

export const leakedThinkingGateRecipe = defineRecipe<
  LeakedThinkingGateQuestions,
  LeakedThinkingGateAction,
  LeakedThinkingGateState
>({
  id: "leaked-thinking-gate",
  name: "Leaked Thinking Gate",
  category: "verify-gate",
  description:
    "Before a bot posts, reply_action (hold_and_rewrite / post_reply / review) plus leaked_thinking, and memory_action (write_memory / skip_memory). Bands: >= 0.85 apply, 0.60-0.85 hold, < 0.60 or reply review holds both.",
  module: "recipes/verify-gate/leaked-thinking-gate.ts",
  runner: "runLeakedThinkingGate",
  questions: [
    { name: "reply_action", kind: "choice" },
    { name: "leaked_thinking", kind: "choice" },
    { name: "memory_action", kind: "choice" },
  ],
  actions: [
    "reply:<post|hold_and_rewrite|hold_doubtful|review>|leak:<leaked|clean|unknown>|memory:<write|skip|hold_log|review>",
  ],
  defaultMinConfidence: 0,
  defaultOnLowConfidence: "proceed",
  tags: ["discord", "guardrail", "leaked-thinking", "memory", "verify-gate"],
  buildQuestions: () => leakedThinkingGateQuestions(),
  decide: ({ answers }) => decideLeakedThinkingGate(answers as unknown as Answers),
});

export async function runLeakedThinkingGate(
  harness: DecisionHarness,
  state: LeakedThinkingGateState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<LeakedThinkingGateQuestions, LeakedThinkingGateAction>> {
  return leakedThinkingGateRecipe.run(harness, state, opts);
}
