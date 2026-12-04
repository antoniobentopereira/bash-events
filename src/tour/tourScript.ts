// The Tour as a fixed script of event state actions (ADR 0002). Each step names the Platform
// screen to show, its caption, the actions it applies on arrival and, for a Choice point, the
// choice the visitor makes by clicking in the real screen. The route never branches.

import { GUARDIAN_TIP } from "../data";
import { agentsDraft, applyGuardianTip, canChooseSupplier, chooseSupplier, getFeature, type EventState } from "../event-state/eventState";

/** The visitor's answers at Choice points: the supplier picked, by feature id. */
export type TourChoices = Partial<Record<string, string>>;

/** A Choice point: the visitor picks a supplier for this feature in its marketplace. */
export interface TourChoice {
  featureId: string;
  /** The suppliers that answer it; any of the feature's suppliers when left out. */
  accepts?: string[];
}

export interface TourStep {
  /** The hash route the step shows, e.g. "/platform/event". */
  screen: string;
  caption: string;
  /** What the step does to the event state. Skips anything already done, so it never fails. */
  actions: (state: EventState, choices: TourChoices) => EventState;
  choice?: TourChoice;
  /** Step 1 shows the intro clip pop-up over its screen. */
  intro?: boolean;
}

const noActions = (state: EventState) => state;

export const TOUR_STEPS: TourStep[] = [
  {
    screen: "/platform",
    caption: "It starts on Ana's phone: she asks her Agent to plan Sofia's festa de 15 anos.",
    actions: noActions,
    intro: true,
  },
  {
    screen: "/platform",
    caption: "Ana's Agent drafted the whole event on Bash. Ana opens her Workspace home to review it.",
    actions: noActions,
  },
  {
    screen: "/platform/event",
    caption:
      "The Event overview: every Event feature with its supplier and status, the Studio preview, the Guardian card and the countdown to the party.",
    actions: noActions,
  },
  {
    screen: "/platform/event",
    caption: "Choice point: the venue is yours to choose. Click the venue's supplier to open the marketplace and pick Venue A, B or C.",
    // The visitor's click chooses the venue; replaying reuses that choice.
    actions: (state, choices) => (choices.venue ? chooseSupplier(state, "venue", choices.venue) : state),
    choice: { featureId: "venue" },
  },
  {
    screen: "/platform/event",
    caption: "Choice point: Juliana, Ana's Guardian, has a tip. Press Apply on the Guardian card and pick the smaller sound system.",
    actions: (state, choices) =>
      choices.sound ? chooseSupplier(applyGuardianTip(state), "sound", choices.sound) : state,
    choice: { featureId: GUARDIAN_TIP.featureId, accepts: [GUARDIAN_TIP.supplierId] },
  },
  {
    screen: "/platform/studio",
    caption: "View in Studio: Ana walks through the party in 3D before it exists. (The 3D Studio is coming soon.)",
    actions: noActions,
  },
];

/** The step with this 1-based number. */
export function tourStep(n: number): TourStep {
  const step = TOUR_STEPS[n - 1];
  if (!step) throw new Error(`No Tour step ${n}`);
  return step;
}

/** Applies step n's actions to the state as it is (used by Next and Continue tour). */
export function runStep(state: EventState, n: number, choices: TourChoices): EventState {
  return tourStep(n).actions(state, choices);
}

/** Rebuilds the state at step n from the Agent's draft, reusing the choices already made (Back). */
export function replayTo(n: number, choices: TourChoices): EventState {
  let state = agentsDraft();
  for (let i = 1; i <= n; i++) state = runStep(state, i, choices);
  return state;
}

/** Whether picking this supplier answers step n's Choice point. */
export function answersChoice(n: number, featureId: string, supplierId: string): boolean {
  const choice = tourStep(n).choice;
  if (!choice || choice.featureId !== featureId) return false;
  return !choice.accepts || choice.accepts.includes(supplierId);
}

/**
 * Whether the Tour can move past step n. A Choice point is answered once the visitor picked,
 * when an accepted supplier is already chosen (e.g. by hand), or when the feature can no longer
 * change (requested by hand before Continue tour), so the Tour never gets stuck.
 */
export function canLeaveStep(state: EventState, n: number, choices: TourChoices): boolean {
  const choice = tourStep(n).choice;
  if (!choice) return true;
  if (choices[choice.featureId]) return true;
  if (!canChooseSupplier(state, choice.featureId)) return true;
  return !!choice.accepts?.includes(getFeature(state, choice.featureId).supplier.id);
}
