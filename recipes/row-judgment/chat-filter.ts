import { choice, noul } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

export type ChatCategory = "question" | "hype" | "conversation" | "backseat" | "spam";

/** What the rules can do with a category. */
export type ChatRuleAction = "show" | "highlight" | "dim" | "hide";

/**
 * What the viewer sees. Hide results carry the reason, as the cookbook prints them:
 * "hide (toxic)", "hide (backseat)", "hide (spam)", ...; a blurred spoiler is "blur (spoiler)".
 */
export type ChatFilterAction =
  | "show"
  | "highlight"
  | "dim"
  | "blur (spoiler)"
  | "hide (toxic)"
  | `hide (${ChatCategory})`;

export type ChatFilterRules = Record<ChatCategory, ChatRuleAction>;

export type ChatFilterState = {
  /** Stream title and game; whether a message is a spoiler or backseat advice depends on the game. */
  stream: { title: string; game: string };
  /** One chat message (map this recipe over the chat). */
  message: { user: string; text: string };
  /** Per-category rules. Defaults to the cookbook's RULES. */
  rules?: Partial<ChatFilterRules>;
};

type Answers = {
  category: { choice: ChatCategory };
  toxic: { noul: number };
  spoiler: { noul: number };
};

/** The cookbook's default rules. */
export const CHAT_FILTER_RULES: ChatFilterRules = {
  question: "highlight",
  hype: "show",
  conversation: "show",
  backseat: "hide",
  spam: "hide",
};

/** The cookbook's QUIET rules: hide hype and dim conversation, everything else as default. */
export const CHAT_FILTER_QUIET_RULES: ChatFilterRules = {
  ...CHAT_FILTER_RULES,
  hype: "hide",
  conversation: "dim",
};

/** Hide at or above this chance of toxic (cookbook TOXIC_AT). */
export const CHAT_FILTER_TOXIC_AT = 0.7;
/** Blur at or above this chance of a spoiler (cookbook SPOILER_AT). */
export const CHAT_FILTER_SPOILER_AT = 0.7;

export const CHAT_FILTER_CATEGORIES: Record<ChatCategory, string> = {
  question:
    "A genuine request for information from the streamer or chat, " +
    "not gameplay instructions phrased as a question or a promotional pitch",
  hype:
    "Cheering, reactions, or repeated emotes (PogChamp, LUL, GG, W, " +
    "lets gooo); repetition alone does not make cheering spam",
  conversation:
    "Ordinary chatter, opinions, replies, useful shared links, " +
    "or any message whose main purpose does not fit the other categories",
  backseat:
    "Unrequested gameplay advice telling the streamer what to do, " +
    "including instructions phrased as a question; not a request for information",
  spam:
    "Unsolicited advertising, self-promotion, follower selling, or " +
    "promotional links; not ordinary cheering, repeated emotes, or a useful link",
};

/**
 * Chat filter (TypeSafe "Twitch chat filter" cookbook): one request per chat message with the
 * stream title and game, three questions: a category Choice (question / hype / conversation /
 * backseat / spam), a toxic Noul and a spoiler Noul. Code applies three checks in order:
 * toxic >= 0.7 -> hide (toxic); category rule hide -> hide (category); spoiler >= 0.7 ->
 * blur (spoiler); otherwise the category's rule (show / highlight / dim). Rules can change
 * without a new request.
 * Shape: row-judgment (the same three questions mapped over every chat message).
 *
 * Evidence: https://docs.typesafe.ai/cookbooks/twitch_chat_filter (with a Chrome extension demo
 * video). Distinct from edge-content-mod (generic allow / warn / review / block moderation).
 */
export const chatFilterRecipe = defineRecipe<
  ReturnType<typeof buildChatFilterQuestions>,
  ChatFilterAction,
  ChatFilterState
>({
  id: "chat-filter",
  name: "Chat Filter",
  category: "row-judgment",
  description:
    "Live chat filter: category Choice + toxic / spoiler Nouls per message → show / highlight / dim / hide (toxic|category) / blur (spoiler), toxic and spoiler at 0.7.",
  module: "recipes/row-judgment/chat-filter.ts",
  runner: "runChatFilter",
  questions: [
    { name: "category", kind: "choice" },
    { name: "toxic", kind: "noul" },
    { name: "spoiler", kind: "noul" },
  ],
  actions: [
    "show",
    "highlight",
    "dim",
    "blur (spoiler)",
    "hide (toxic)",
    "hide (question)",
    "hide (hype)",
    "hide (conversation)",
    "hide (backseat)",
    "hide (spam)",
  ],
  defaultMinConfidence: 0.5,
  defaultOnLowConfidence: "review",
  tags: ["chat", "moderation", "twitch", "live", "spoiler", "filter", "row-judgment"],
  buildQuestions: () => buildChatFilterQuestions(),
  decide: ({ answers }, state) =>
    decideChatFilter(answers as unknown as Answers, chatFilterRules(state.rules)),
});

/** Default rules overridden by any rules given in the state. */
export function chatFilterRules(rules?: Partial<ChatFilterRules>): ChatFilterRules {
  return { ...CHAT_FILTER_RULES, ...(rules ?? {}) };
}

/** The cookbook's decide(): toxic hide, then category hide, then spoiler blur, else the category rule. */
export function decideChatFilter(
  answers: Answers,
  rules: ChatFilterRules = CHAT_FILTER_RULES,
): ChatFilterAction {
  if (answers.toxic.noul >= CHAT_FILTER_TOXIC_AT) return "hide (toxic)";
  const category = answers.category.choice;
  const action = rules[category];
  if (action === undefined) throw new Error(`chat-filter: unknown category "${String(category)}"`);
  if (action === "hide") return `hide (${category})`;
  if (answers.spoiler.noul >= CHAT_FILTER_SPOILER_AT) return "blur (spoiler)";
  return action;
}

function buildChatFilterQuestions() {
  return {
    category: choice(
      "Which category best describes the main purpose of `message.text`?",
      { ...CHAT_FILTER_CATEGORIES },
    ),
    toxic: noul("Is this message insulting, hateful or harassing towards someone?", {
      true: "Insults, slurs, threats or personal attacks on the streamer or another viewer",
      false: "Friendly, neutral, or light banter with no target",
    }),
    spoiler: noul("Does this message reveal a plot point or ending of the game being played?"),
  } as const;
}

export function chatFilterQuestions() {
  return buildChatFilterQuestions();
}

export type ChatFilterQuestions = ReturnType<typeof chatFilterQuestions>;

export async function runChatFilter(
  harness: DecisionHarness,
  state: ChatFilterState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<ChatFilterQuestions, ChatFilterAction>> {
  return chatFilterRecipe.run(harness, state, opts);
}
