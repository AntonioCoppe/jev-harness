import { choice, noul, type Questions } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

/** The screen plan, encoded as one string (see decideGenerativeUi). */
export type GenerativeUiAction = string;

export type GenerativeUiComponent = {
  id: string;
  /** Noul question, e.g. "Does the user want to book time off?". */
  question: string;
  criteria?: { true: string; false: string };
};

export type GenerativeUiField = {
  /** Question key of the field's Choice, e.g. "expense_amount". */
  id: string;
  /** Component the field belongs to; the field is used only when that component is shown. */
  component: string;
  /** Choice question, e.g. "How much did the user spend on the thing they want to claim back?". */
  question: string;
  /** Options the app supplies, e.g. { amount_40: "£40" }. Code finds them; Jev only picks. */
  options: Record<string, string>;
  /** Noul asking whether the message gives this value at all, e.g. "Does `message` say how much the user spent?". */
  said_question: string;
  said_criteria?: { true: string; false: string };
};

export type GenerativeUiState = {
  /** What the user has typed so far. */
  message: string;
  /** Today's date, which the full demo sends for its date questions. */
  today?: string;
  /** Components to judge. Defaults to the five in the demo's published cut-down script. */
  components?: GenerativeUiComponent[];
  /**
   * Form fields to fill. Defaults to the expense amount, with options taken from the £ amounts
   * written in the message (no amount in the message: no Choice is asked).
   */
  fields?: GenerativeUiField[];
  /** Components already on screen from the previous tick; they keep their place. */
  on_screen?: string[];
};

type Answers = Record<
  string,
  { noul?: number; choice?: string; probabilities?: Record<string, number> } | undefined
>;

/** A component whose Noul is above this is shown (demo SHOW). */
export const GENERATIVE_UI_SHOW_ABOVE = 0.7;
/** Below this a component is hidden; from here up to SHOW_ABOVE it becomes a suggestion chip (demo HIDE). */
export const GENERATIVE_UI_HIDE_BELOW = 0.3;
/** With no component shown and out_of_scope above this, offer an answer from an LLM (demo OUT_OF_SCOPE). */
export const GENERATIVE_UI_OUT_OF_SCOPE_ABOVE = 0.7;
/** A field is filled only when the Noul for "does the message give this value?" is above this (demo SAID). */
export const GENERATIVE_UI_SAID_ABOVE = 0.7;

export const GENERATIVE_UI_OUT_OF_SCOPE_KEY = "out_of_scope";
export const generativeUiSaidKey = (fieldId: string): string => `${fieldId}_said`;

/** The five components in the demo page's published cut-down script (the full demo has eight). */
export const GENERATIVE_UI_COMPONENTS: GenerativeUiComponent[] = [
  {
    id: "leave_request_form",
    question: "Does the user want to book time off?",
    criteria: {
      true: "The user says they want or need to take one or more days off, including sick days.",
      false:
        "The message doesn't say the user wants to take time off; for example, it only asks about leave rules or balances.",
    },
  },
  {
    id: "team_calendar",
    question: "Would the user want to see when their teammates are off?",
    criteria: {
      true: "The user asks who is away, or is planning time off on specific days and would want to avoid clashing with teammates.",
      false: "The message isn't about anyone being away from work on particular days.",
    },
  },
  {
    id: "expense_claim_form",
    question: "Does the user want to claim back money they spent for work?",
    criteria: {
      true: "The user mentions a cost they paid for work, such as a taxi, train, client meal or equipment. Paying for something for work is reason enough to claim it.",
      false: "The message doesn't mention money the user spent that they want back.",
    },
  },
  {
    id: "payslip_summary",
    question: "Does the user want to see their pay or payslip?",
    criteria: {
      true: "The user asks about their salary, pay, tax, deductions or payslip.",
      false: "The message doesn't ask about the user's own pay.",
    },
  },
  {
    id: "manager_contact",
    question: "Does the user want to contact their manager?",
    criteria: {
      true: "The user wants to talk to, message or ask their manager about something.",
      false: "The message doesn't involve contacting the user's manager.",
    },
  },
];

/** Amounts written as £ in the message, as the demo script finds them. */
export function generativeUiAmounts(message: string): string[] {
  return [...message.matchAll(/£(\d+(?:\.\d{1,2})?)/g)].map((m) => m[1]!);
}

export const generativeUiAmountKey = (amount: string): string => `amount_${amount.replace(".", "_")}`;

/** Default field: the expense amount, options = £ amounts found in the message. */
export function generativeUiDefaultFields(message: string): GenerativeUiField[] {
  const amounts = generativeUiAmounts(message);
  return [
    {
      id: "expense_amount",
      component: "expense_claim_form",
      question: "How much did the user spend on the thing they want to claim back?",
      options: Object.fromEntries(amounts.map((a) => [generativeUiAmountKey(a), `£${a}`])),
      said_question: "Does `message` say how much the user spent?",
      said_criteria: {
        true: "The message gives the cost of the thing the user wants to claim back.",
        false: "The message doesn't give the cost of anything the user wants to claim back.",
      },
    },
  ];
}

export function generativeUiComponents(state: GenerativeUiState): GenerativeUiComponent[] {
  const components = state.components ?? GENERATIVE_UI_COMPONENTS;
  if (components.length === 0) throw new Error("generative-ui requires at least 1 component");
  const ids = components.map((c) => c.id);
  if (new Set(ids).size !== ids.length) throw new Error("generative-ui requires unique component ids");
  if (ids.includes(GENERATIVE_UI_OUT_OF_SCOPE_KEY)) {
    throw new Error(`generative-ui: component id "${GENERATIVE_UI_OUT_OF_SCOPE_KEY}" is reserved`);
  }
  return components;
}

export function generativeUiFields(state: GenerativeUiState): GenerativeUiField[] {
  return state.fields ?? generativeUiDefaultFields(state.message);
}

/**
 * Generative UI (TypeSafe "Generative UI with Jev" demo): each time the user stops typing, one
 * request asks one Noul per UI component ("does the user want it?"), one out-of-scope Noul, one
 * Choice per form field over options the app supplies, and one Noul per field value asking whether
 * the message gives it (speculative fan-out: field questions are asked before the app knows which
 * components will show). Code applies the demo's truth table:
 * component Noul > 0.7 -> show; 0.3 to 0.7 -> suggestion chip; < 0.3 -> hide. Shown components are
 * ordered by probability, and ones already on screen keep their place. No component shown and
 * out_of_scope > 0.7 -> offer an LLM answer; no component shown otherwise -> ask the user to keep
 * typing. A field is filled only when its component is shown and its "said" Noul > 0.7.
 * Shape: live-multi-judgment (many questions on the current draft, re-asked as the user types).
 *
 * Evidence: https://docs.typesafe.ai/demos/generative-ui (with a demo video). Distinct from
 * typewriter-panel (scores a draft's tone / clarity / intent; it does not pick UI components or
 * fill fields).
 *
 * Action string:
 *   "show:<ids>|chip:<ids>|fill:<field>=<option>,..." when at least one component is shown;
 *   "llm" or "keep_typing[|chip:<ids>]" when none is shown.
 */
export const generativeUiRecipe = defineRecipe<Questions, GenerativeUiAction, GenerativeUiState>({
  id: "generative-ui",
  name: "Generative UI",
  category: "live-multi-judgment",
  description:
    "As-you-type UI: one Noul per component + out-of-scope Noul + field Choices + 'value given' Nouls → show (> 0.7) / chip (0.3–0.7) / hide, LLM offer or keep typing, fill fields only when said > 0.7.",
  module: "recipes/live-multi-judgment/generative-ui.ts",
  runner: "runGenerativeUi",
  questions: [
    { name: "<component-id>", kind: "noul" },
    { name: "out_of_scope", kind: "noul" },
    { name: "<field-id>", kind: "choice" },
    { name: "<field-id>_said", kind: "noul" },
  ],
  actions: [
    "show:<ids>|chip:<ids>|fill:<field>=<option>",
    "llm",
    "keep_typing",
    "keep_typing|chip:<ids>",
  ],
  defaultMinConfidence: 0.5,
  defaultOnLowConfidence: "review",
  tags: ["generative-ui", "forms", "as-you-type", "fan-out", "live", "live-multi-judgment"],
  buildQuestions: (state) => buildGenerativeUiQuestions(state),
  entryState: (state) => ({
    message: state.message,
    ...(state.today ? { today: state.today } : {}),
  }),
  decide: ({ answers }, state) => decideGenerativeUi(answers as unknown as Answers, state),
});

function buildGenerativeUiQuestions(state: GenerativeUiState): Questions {
  const questions: Record<string, unknown> = {};
  for (const c of generativeUiComponents(state)) {
    questions[c.id] = c.criteria ? noul(c.question, c.criteria) : noul(c.question);
  }
  questions[GENERATIVE_UI_OUT_OF_SCOPE_KEY] = noul(
    "Is `message` about something an HR self-service portal doesn't handle?",
    {
      true: "The message is about something unrelated to the user's leave, pay, expenses, benefits, manager or company policies, such as the weather, general knowledge, coding help or chit-chat.",
      false:
        "The message is about the user's leave, pay, expenses, benefits, manager or company policies, or it is too short to tell.",
    },
  );
  for (const f of generativeUiFields(state)) {
    questions[generativeUiSaidKey(f.id)] = f.said_criteria
      ? noul(f.said_question, f.said_criteria)
      : noul(f.said_question);
    if (Object.keys(f.options).length > 0) questions[f.id] = choice(f.question, { ...f.options });
  }
  return questions as Questions;
}

function p(answers: Answers, key: string): number {
  return answers[key]?.noul ?? 0;
}

/** The demo's truth table, encoded as one action string. */
export function decideGenerativeUi(answers: Answers, state: GenerativeUiState): GenerativeUiAction {
  const components = generativeUiComponents(state);
  const order = new Map(components.map((c, i) => [c.id, i]));
  const byProb = (a: string, b: string) =>
    p(answers, b) - p(answers, a) || (order.get(a) ?? 0) - (order.get(b) ?? 0);

  const shown = components.filter((c) => p(answers, c.id) > GENERATIVE_UI_SHOW_ABOVE).map((c) => c.id);
  const chips = components
    .filter((c) => {
      const v = p(answers, c.id);
      return v >= GENERATIVE_UI_HIDE_BELOW && v <= GENERATIVE_UI_SHOW_ABOVE;
    })
    .map((c) => c.id)
    .sort(byProb);

  if (shown.length === 0) {
    const head =
      p(answers, GENERATIVE_UI_OUT_OF_SCOPE_KEY) > GENERATIVE_UI_OUT_OF_SCOPE_ABOVE
        ? "llm"
        : "keep_typing";
    return chips.length > 0 && head === "keep_typing" ? `${head}|chip:${chips.join(",")}` : head;
  }

  // Already on screen: keep their previous place; newly shown ones follow, by probability.
  const prev = (state.on_screen ?? []).filter((id) => shown.includes(id));
  const kept = [...new Set(prev)];
  const fresh = shown.filter((id) => !kept.includes(id)).sort(byProb);
  const showOrder = [...kept, ...fresh];

  const fills: string[] = [];
  for (const f of generativeUiFields(state)) {
    if (!shown.includes(f.component)) continue;
    if (!(p(answers, generativeUiSaidKey(f.id)) > GENERATIVE_UI_SAID_ABOVE)) continue;
    const picked = answers[f.id]?.choice;
    if (picked !== undefined && Object.keys(f.options).length > 0) fills.push(`${f.id}=${picked}`);
  }

  return [
    `show:${showOrder.join(",")}`,
    `chip:${chips.join(",")}`,
    `fill:${fills.join(",")}`,
  ].join("|");
}

export function generativeUiQuestions(state: GenerativeUiState): Questions {
  return buildGenerativeUiQuestions(state);
}

export type GenerativeUiQuestions = ReturnType<typeof generativeUiQuestions>;

export async function runGenerativeUi(
  harness: DecisionHarness,
  state: GenerativeUiState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<GenerativeUiQuestions, GenerativeUiAction>> {
  return generativeUiRecipe.run(harness, state, opts);
}
