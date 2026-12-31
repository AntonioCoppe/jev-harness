import { choice, noul, score } from "@typesafe-ai/sdk";
import { defineRecipe } from "../../src/define-recipe.js";
import type { DecisionHarness } from "../../src/harness.js";
import type { DecisionResult } from "../../src/types.js";

export type CalendarActionChoice = "auto_add" | "confirm_with_user" | "skip";

export type ScreenshotCalendarGatingAction = "auto_add" | "confirm" | "manual_edit" | "skip";

export type ScreenshotCalendarGatingState = {
  captured_at: string;
  user_timezone: string;
  ocr_text: string;
  draft_event: {
    title?: string;
    start?: string;
    end?: string;
    location?: string;
    timezone?: string;
  };
};

/** Published bands on the jev-llm.com screenshot calendar gating page. */
export const CALENDAR_AUTO_ADD = 0.9;
export const CALENDAR_PLAUSIBLE = 0.6;
export const CALENDAR_COMPLETE = 0.9;
export const CALENDAR_TIMEZONE_MAX = 0.25;

export function screenshotCalendarGatingQuestions() {
  return {
    calendar_action: choice(
      "Inspect the screenshot OCR text and candidate parsed event in state. Decide whether the app should silently add it to the user's calendar, show a confirmation card first, or skip creating an event.",
      {
        auto_add:
          "The screenshot unambiguously names an event, exact calendar date, start time, and timezone (or matches the user's local timezone without conflict), and the draft matches the OCR text.",
        confirm_with_user:
          "The screenshot describes a likely event, but the date is relative ('next Friday'), the timezone or year is missing, multiple times appear, or the draft field might be misparsed.",
        skip: "The screenshot is not an actionable calendar event, is an already-past recap, or lacks enough schedule details to prefill a useful invite.",
      },
    ),
    has_complete_event: noul(
      "Does the screenshot text explicitly contain a concrete event title, specific date, and start time that match the candidate draft?",
    ),
    ambiguity_risk: score(
      "How much ambiguity or mismatch exists between the screenshot OCR text and the candidate calendar event?",
      ["clear exact event", "minor missing detail", "ambiguous date or timezone", "wrong or not an event"],
    ),
    needs_timezone_check: noul(
      "Is the event timezone missing, contradictory, or different from the user's local timezone such that the app should confirm it before saving?",
    ),
  } as const;
}

export type ScreenshotCalendarGatingQuestions = ReturnType<typeof screenshotCalendarGatingQuestions>;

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
  calendar_action?: ChoiceLike;
  has_complete_event?: NoulLike;
  ambiguity_risk?: { score?: number };
  needs_timezone_check?: NoulLike;
};

function noulValue(answer: NoulLike | undefined): number | undefined {
  if (!answer) return undefined;
  if (typeof answer.noul === "number") return answer.noul;
  if (typeof answer.probability === "number") return answer.probability;
  return undefined;
}

/**
 * The FAQ states the auto-add rule as calendar_action = auto_add >= 0.90.
 * Use the probability of the chosen calendar_action for the published bands.
 */
export function chosenCalendarStrength(answer: ChoiceLike | undefined): number | undefined {
  if (!answer) return undefined;
  const picked = answer.choice;
  if (picked && answer.probabilities && typeof answer.probabilities[picked] === "number") {
    return answer.probabilities[picked];
  }
  if (typeof answer.confidence === "number") return answer.confidence;
  return undefined;
}

export function decideScreenshotCalendarGating(answers: Answers): ScreenshotCalendarGatingAction {
  const picked = answers.calendar_action?.choice ?? "confirm_with_user";
  const strength = chosenCalendarStrength(answers.calendar_action);
  const complete = noulValue(answers.has_complete_event);
  const timezone = noulValue(answers.needs_timezone_check);

  if (strength === undefined) {
    return picked === "skip" ? "skip" : "manual_edit";
  }

  if (strength >= CALENDAR_AUTO_ADD) {
    const completeEnough = complete !== undefined && complete >= CALENDAR_COMPLETE;
    const timezoneOk = timezone !== undefined && timezone < CALENDAR_TIMEZONE_MAX;
    if (picked === "auto_add" && completeEnough && timezoneOk) return "auto_add";
    if (picked === "skip") return "skip";
    return "confirm";
  }

  if (strength >= CALENDAR_PLAUSIBLE) return "confirm";

  if (picked === "skip") return "skip";
  // Low band names a manual edit sheet for confirm_with_user, and does not name auto_add.
  // A low-confidence auto_add is not written; the manual edit sheet is the interpretation.
  return "manual_edit";
}

export const screenshotCalendarGatingRecipe = defineRecipe<
  ScreenshotCalendarGatingQuestions,
  ScreenshotCalendarGatingAction,
  ScreenshotCalendarGatingState
>({
  id: "screenshot-calendar-gating",
  name: "Screenshot Calendar Gating",
  category: "confidence-front-door",
  description:
    "Gate a parsed screenshot event before a calendar write. Auto-add only when calendar_action is auto_add at >= 0.90, has_complete_event >= 0.90, and needs_timezone_check < 0.25. 0.60-0.90 opens a confirmation card. < 0.60 shows a manual edit sheet, or skips when calendar_action is skip.",
  module: "recipes/confidence-front-door/screenshot-calendar-gating.ts",
  runner: "runScreenshotCalendarGating",
  questions: [
    { name: "calendar_action", kind: "choice" },
    { name: "has_complete_event", kind: "noul" },
    { name: "ambiguity_risk", kind: "score" },
    { name: "needs_timezone_check", kind: "noul" },
  ],
  actions: ["auto_add", "confirm", "manual_edit", "skip"],
  defaultMinConfidence: 0,
  defaultOnLowConfidence: "proceed",
  tags: ["calendar", "screenshot", "gate", "confidence-front-door"],
  buildQuestions: () => screenshotCalendarGatingQuestions(),
  decide: ({ answers }) => decideScreenshotCalendarGating(answers as unknown as Answers),
});

export async function runScreenshotCalendarGating(
  harness: DecisionHarness,
  state: ScreenshotCalendarGatingState,
  opts?: {
    mode?: "live" | "shadow";
    id?: string;
    minConfidence?: number;
    onLowConfidence?: "review" | "escalate_llm" | "suppress" | "proceed";
  },
): Promise<DecisionResult<ScreenshotCalendarGatingQuestions, ScreenshotCalendarGatingAction>> {
  return screenshotCalendarGatingRecipe.run(harness, state, opts);
}
