import { noul, score } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

export type PromptCoachAction = string;

export type PromptCoachSize = "small" | "medium" | "large";
export type PromptCoachPartId =
  | "goal"
  | "quality"
  | "tools"
  | "freedom"
  | "check"
  | "delivery"
  | "autonomy";
export type PromptCoachStatus = "done" | "stronger" | "missing" | "worth" | "optional";

export type PromptCoachFlagId =
  | "is_task"
  | "goal"
  | "why"
  | "quality_concrete"
  | "quality_vague"
  | "tools_named"
  | "tools_open"
  | "tools_limited"
  | "freedom_open"
  | "freedom_strict"
  | "steps"
  | "check"
  | "delivery"
  | "work_alone"
  | "check_in";

export type PromptCoachFlags = Record<PromptCoachFlagId, boolean>;

export type PromptCoachMemory = {
  flags?: Partial<PromptCoachFlags>;
  size?: PromptCoachSize;
};

export type PromptCoachState = {
  /** The prompt draft so far. Unfilled starter lines with [blanks] are dropped before judging. */
  prompt: string;
  /** Flags and detected size from the previous tick, so ticks do not flicker while typing. */
  memory?: PromptCoachMemory;
  /** Manual task size. When set, it replaces the detected size for which parts are required. */
  sizeOverride?: PromptCoachSize;
  /** Parts the author skipped. A skipped part is optional. */
  skipped?: PromptCoachPartId[];
};

type Answers = Record<string, { noul?: number; score?: number } | undefined>;

/** A yes starts at ON and only drops below OFF, so ticks don't flicker while typing. */
export const PROMPT_COACH_ON = 0.6;
export const PROMPT_COACH_OFF = 0.4;

const PART_ORDER: PromptCoachPartId[] = [
  "goal",
  "quality",
  "tools",
  "freedom",
  "check",
  "delivery",
  "autonomy",
];

type Need = "need" | "worth" | "optional";

const NEEDS: Record<PromptCoachSize, Record<PromptCoachPartId, Need>> = {
  small: {
    goal: "need",
    quality: "optional",
    tools: "optional",
    freedom: "optional",
    check: "optional",
    delivery: "optional",
    autonomy: "optional",
  },
  medium: {
    goal: "need",
    quality: "need",
    tools: "optional",
    freedom: "optional",
    check: "worth",
    delivery: "worth",
    autonomy: "optional",
  },
  large: {
    goal: "need",
    quality: "need",
    tools: "worth",
    freedom: "need",
    check: "need",
    delivery: "need",
    autonomy: "worth",
  },
};

/** Starter [blanks] from the public prompt-coach parts. A line that still holds one is not judged. */
const BLANKS = [
  "[what to make or change]",
  "[who it is for or what it unblocks]",
  "[what it does or feels like]",
  "[link, file or example]",
  "[tools you already have]",
  "[place]",
  "[link, file or summary]",
];

const about = (question: string, yes: string, no: string) => noul(question, { true: yes, false: no });

/** Question wording copied from sfrieson/prompt-coach src/questions.ts. */
export function promptCoachQuestions() {
return {
  is_task: about(
    "Is `prompt` asking an AI agent to do some work or answer something?",
    "A request, task or question, even a rough or unfinished one",
    "Random characters, a greeting, or a fragment with no request in it",
  ),
  size: score("How big is the job that `prompt` asks for?", [
    "A tiny contained change or a quick question, such as fixing a typo, renaming something or changing one value",
    "One well-defined piece of work, such as adding a feature, writing one document or tracking down a bug",
    "A large or open-ended project with many parts, such as building an app, a website or a system",
  ]),

  goal: about(
    "Does `prompt` say what the agent should make, change or find out?",
    "Names a result to produce, a change to make, or a question to answer",
    "Only gives background, a topic or a complaint, with nothing to do",
  ),
  why: about(
    "Does `prompt` say why the author wants this, or what it will be used for?",
    "Gives a reason, a purpose, an audience, or the problem being solved",
    "Says what to do but nothing about why or who it is for",
  ),

  quality_concrete: about(
    "Beyond naming what to do, does `prompt` say how to judge whether it was done well?",
    "Gives a quality, condition, example or reference the result must meet, such as how it must behave or what it must avoid",
    "Only names the thing or topic, or uses general praise such as nice. Instructions about how the agent should work, such as tools, testing, asking or handing back, do not count",
  ),
  quality_vague: about(
    "Does `prompt` ask for quality in general words?",
    "Words such as nice, good, clean, great or professional",
    "Says nothing about how good the result should be",
  ),

  tools_named: about(
    "Does `prompt` name a tool, library, language, service, skill, file or source for the agent to work with?",
    "Names at least one specific thing for the agent to use or look at",
    "Names nothing to use. A thing that is only the subject of the work does not count",
  ),
  tools_open: about(
    "Does `prompt` leave the agent free to pick or find tools?",
    "Says the agent may use, search for or choose other tools, libraries or sources",
    "Says nothing about the agent choosing tools",
  ),
  tools_limited: about(
    "Does `prompt` limit which tools or dependencies the agent may use?",
    "Says to use only certain things, or not to add or look for new ones",
    "Sets no limit on tools",
  ),

  freedom_open: about(
    "Does the author of `prompt` explicitly hand any decision to the agent?",
    "Says something like you choose, your call, use whatever you want, suggest an approach, change the plan if needed, or I have no strong opinion",
    "Only says what is wanted. Details that are simply left unmentioned do not count",
  ),
  freedom_strict: about(
    "Does `prompt` tell the agent to stick to a set approach or to leave certain things alone?",
    "Says to follow a given plan, or says what must not be changed or touched",
    "Puts no limit on how the agent goes about it. Asking it to test, commit or send the work is not a limit",
  ),
  steps: about(
    "Does `prompt` spell out a procedure for how to do the job?",
    "Walks through the job itself as several steps in order, like a recipe or standard operating procedure",
    "States what is wanted. One task followed by a closing instruction to test, commit or send it is not a procedure",
  ),

  check: about(
    "Does `prompt` tell the agent to check its own work?",
    "Asks the agent to test, run, verify, review or confirm what it did. A product feature that checks other things does not count",
    "Does not ask the agent to check what it did",
  ),
  delivery: about(
    "Does `prompt` say where to put the finished work, or what to send back to the author?",
    "Names a destination or a hand-back, such as a file path, pull request, repository, deployment, link, summary or reply",
    "Only describes the thing to make or change. What the product itself sends or shows to its users does not count",
  ),

  work_alone: about(
    "Does `prompt` tell the agent to carry on without asking the author?",
    "Says to work autonomously, to run to the end, or not to ask questions",
    "Says nothing about working without the author",
  ),
  check_in: about(
    "Does `prompt` tell the agent when to stop and get the author's input?",
    "Says to ask, confirm, wait for approval, or show a plan before going on",
    "Says nothing about pausing for the author",
  ),
};
}

export type PromptCoachQuestions = ReturnType<typeof promptCoachQuestions>;

/** Lines that still hold a starter's [blank] haven't been written yet, so they don't count. */
export function promptCoachWithoutBlanks(text: string): string {
  return text
    .split("\n")
    .filter((line) => !BLANKS.some((blank) => line.includes(blank)))
    .join("\n")
    .trim();
}

export function promptCoachSizeOf(scoreValue: number, previous?: PromptCoachSize): PromptCoachSize {
  const lean = 0.15;
  const low = 0.6 + (previous === "small" ? lean : previous ? -lean : 0);
  const high = 1.45 + (previous === "large" ? -lean : previous ? lean : 0);
  return scoreValue < low ? "small" : scoreValue < high ? "medium" : "large";
}

const FLAG_IDS: PromptCoachFlagId[] = [
  "is_task",
  "goal",
  "why",
  "quality_concrete",
  "quality_vague",
  "tools_named",
  "tools_open",
  "tools_limited",
  "freedom_open",
  "freedom_strict",
  "steps",
  "check",
  "delivery",
  "work_alone",
  "check_in",
];

function flagsOf(answers: Answers, previous?: Partial<PromptCoachFlags>): PromptCoachFlags {
  const flags = {} as PromptCoachFlags;
  for (const id of FLAG_IDS) {
    const p = answers[id]?.noul ?? 0;
    flags[id] = p >= (previous?.[id] ? PROMPT_COACH_OFF : PROMPT_COACH_ON);
  }
  return flags;
}

export type PromptCoachPartResult = { id: PromptCoachPartId; status: PromptCoachStatus };

export function decidePromptCoachParts(
  answers: Answers,
  state: PromptCoachState,
): { size: PromptCoachSize; parts: PromptCoachPartResult[]; missing: number; memory: PromptCoachMemory } {
  const f = flagsOf(answers, state.memory?.flags);
  const detected = promptCoachSizeOf(answers.size?.score ?? 0, state.memory?.size);
  const size = state.sizeOverride ?? detected;

  const covered: Record<PromptCoachPartId, boolean> = {
    goal: f.goal,
    quality: f.quality_concrete,
    tools: f.tools_limited || f.tools_open || f.tools_named,
    freedom: f.freedom_strict || f.freedom_open || f.steps || f.check_in,
    check: f.check,
    delivery: f.delivery,
    autonomy: f.check_in || f.work_alone,
  };

  const parts = PART_ORDER.map((id): PromptCoachPartResult => {
    const need = NEEDS[size][id];
    const found = covered[id];
    if (state.skipped?.includes(id)) return { id, status: "optional" };

    if (id === "goal" && found && !f.why && size !== "small") {
      return { id, status: "stronger" };
    }
    if (found) return { id, status: "done" };
    if (id === "quality" && f.quality_vague && need !== "optional") {
      return { id, status: "stronger" };
    }
    if (need === "need") return { id, status: "missing" };
    if (need === "worth") return { id, status: "worth" };
    return { id, status: "optional" };
  });

  return {
    size,
    parts,
    missing: parts.filter((p) => p.status === "missing").length,
    memory: { flags: f, size: detected },
  };
}

export function decidePromptCoach(answers: Answers, state: PromptCoachState): PromptCoachAction {
  const judged = promptCoachWithoutBlanks(state.prompt ?? "");
  if (!judged) return "empty";
  const isTask = answers.is_task?.noul ?? 0;
  if (isTask < 1 - PROMPT_COACH_ON) return "not_a_task";
  const result = decidePromptCoachParts(answers, state);
  const parts = result.parts.map((p) => p.id + ":" + p.status).join("|");
  return "size:" + result.size + "|" + parts + "|missing:" + String(result.missing);
}

/**
 * Prompt coach (sfrieson/prompt-coach, public repo created Dec 24 2026): each pause while drafting
 * an agent prompt, one request asks 16 Nouls and one size Score. Code turns the probabilities into
 * seven checklist parts. A yes starts at 0.6 and stays yes until it drops below 0.4. Task size
 * decides which parts are required, worth adding, or optional. is_task below 0.4 means the draft
 * is not a task yet.
 *
 * Distinct from notes-coverage-tick (Scores over a transcript, covered stays covered) and from
 * typewriter-panel (tone, clarity, urgency, AI-written, intent on a draft).
 *
 * Evidence: https://github.com/sfrieson/prompt-coach
 * Related earlier checklist: https://github.com/sfrieson/rogoff-prompt
 */
export const promptCoachRecipe = defineRecipe<PromptCoachQuestions, PromptCoachAction, PromptCoachState>({
  id: "prompt-coach",
  name: "Prompt Coach",
  category: "live-multi-judgment",
  description:
    "As-you-type prompt checklist: 16 Nouls + one size Score -> seven part statuses (done / stronger / missing / worth / optional), with 0.6/0.4 hysteresis and size-dependent requirements.",
  module: "recipes/live-multi-judgment/prompt-coach.ts",
  runner: "runPromptCoach",
  questions: [
    { name: "is_task", kind: "noul" },
    { name: "size", kind: "score" },
    { name: "goal", kind: "noul" },
    { name: "why", kind: "noul" },
    { name: "quality_concrete", kind: "noul" },
    { name: "quality_vague", kind: "noul" },
    { name: "tools_named", kind: "noul" },
    { name: "tools_open", kind: "noul" },
    { name: "tools_limited", kind: "noul" },
    { name: "freedom_open", kind: "noul" },
    { name: "freedom_strict", kind: "noul" },
    { name: "steps", kind: "noul" },
    { name: "check", kind: "noul" },
    { name: "delivery", kind: "noul" },
    { name: "work_alone", kind: "noul" },
    { name: "check_in", kind: "noul" },
  ],
  actions: [
    "size:<size>|goal:<status>|quality:<status>|tools:<status>|freedom:<status>|check:<status>|delivery:<status>|autonomy:<status>|missing:<n>",
    "not_a_task",
    "empty",
  ],
  defaultMinConfidence: 0.5,
  defaultOnLowConfidence: "review",
  tags: ["live", "prompt", "checklist", "as-you-type", "fan-out", "live-multi-judgment"],
  buildQuestions: () => promptCoachQuestions(),
  entryState: (state) => ({ prompt: promptCoachWithoutBlanks(state.prompt) }),
  decide: ({ answers }, state) => decidePromptCoach(answers as unknown as Answers, state),
});

export async function runPromptCoach(
  harness: DecisionHarness,
  state: PromptCoachState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<PromptCoachQuestions, PromptCoachAction>> {
  return promptCoachRecipe.run(harness, state, opts);
}
