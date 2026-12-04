// Where the visitor is in the Tour, and the Tour controls (Take the tour, Next, Back, Play,
// Exit, Continue tour). Every move changes the event state only through the Tour script.

import { useSyncExternalStore } from "react";
import { approvePayments, getFeature, type PaymentMode } from "../event-state/eventState";
import { act, getEventState, setEventState, useEventState } from "../event-state/store";
import {
  answersChoice,
  canLeaveStep,
  choiceKey,
  PAYMENT_MODE_CHOICE,
  PAYMENTS_APPROVED,
  replayTo,
  runStep,
  tourStep,
  TOUR_STEPS,
  type TourChoice,
  type TourChoices,
} from "./tourScript";

export interface TourState {
  /** off: never started or finished. on: the caption box is showing. exited: left early, Continue tour resumes. */
  mode: "off" | "on" | "exited";
  /** The current step, 1-based. */
  step: number;
  choices: TourChoices;
  playing: boolean;
  /** Counts arrivals at a step, so the screen follows the Tour even when the step number is unchanged. */
  visit: number;
}

let tour: TourState = { mode: "off", step: 1, choices: {}, playing: false, visit: 0 };
const listeners = new Set<() => void>();

function update(changes: Partial<TourState>): void {
  tour = { ...tour, ...changes };
  listeners.forEach((listener) => listener());
}

function goTo(step: number, choices: TourChoices): void {
  update({ step, choices, visit: tour.visit + 1, playing: tour.playing && step < TOUR_STEPS.length });
}

/** Take the tour: always from the Agent's draft, at step 1. */
export function startTour(): void {
  setEventState(replayTo(1, {}));
  update({ mode: "on", playing: false });
  goTo(1, {});
}

/** Next: moves on unless a Choice point is still waiting; past the last step, the Tour ends. */
export function nextStep(): void {
  const { step } = tour;
  let { choices } = tour;
  if (tour.mode !== "on" || !canLeaveStep(getEventState(), step, choices)) return;

  // Where a Choice point lists the Packages it accepts, one already chosen by hand counts as the
  // visitor's answer (the smaller sound Package). The venue lists none, so it always needs a pick.
  const choice = tourStep(step).choice;
  if (choice?.kind === "supplier" && !choices[choice.featureId]) {
    const packageId = getFeature(getEventState(), choice.featureId).package.id;
    if (answersChoice(step, choice.featureId, packageId)) choices = { ...choices, [choice.featureId]: packageId };
  }

  if (step === TOUR_STEPS.length) {
    update({ mode: "off", playing: false });
    return;
  }
  setEventState(runStep(getEventState(), step + 1, choices));
  goTo(step + 1, choices);
}

/** Back: rebuilds the previous step from the Agent's draft, reusing the choices already made. */
export function previousStep(): void {
  if (tour.mode !== "on" || tour.step === 1) return;
  setEventState(replayTo(tour.step - 1, tour.choices));
  goTo(tour.step - 1, tour.choices);
}

export function setPlaying(playing: boolean): void {
  update({ playing });
}

/** Exit: the event state stays as it is; the top bar offers Continue tour. */
export function exitTour(): void {
  update({ mode: "exited", playing: false });
}

/** Continue tour: back to the current step, re-running its actions over any changes made by hand. */
export function continueTour(): void {
  if (tour.mode !== "exited") return;
  setEventState(runStep(getEventState(), tour.step, tour.choices));
  update({ mode: "on" });
  goTo(tour.step, tour.choices);
}

/**
 * A marketplace reports the visitor's pick. If it answers the current Choice point, the choice is
 * recorded and the Tour moves on; returns whether it did.
 */
export function tourChosePackage(featureId: string, packageId: string): boolean {
  return tourChose(featureId, packageId);
}

/** The Wallet reports the visitor's Payment mode pick; same as `tourChosePackage`. */
export function tourChosePaymentMode(mode: PaymentMode): boolean {
  return tourChose(PAYMENT_MODE_CHOICE, mode);
}

function tourChose(key: string, value: string): boolean {
  if (tour.mode !== "on" || !answersChoice(tour.step, key, value)) return false;
  const choices = { ...tour.choices, [key]: value };
  // Re-run the step with its answer, so the live state matches a replay (e.g. the smaller sound Package picked
  // from the Features table still marks the Guardian's tip as applied).
  setEventState(runStep(getEventState(), tour.step, choices));
  update({ choices });
  nextStep();
  return true;
}

/**
 * "Approve payments", pressed in the Wallet (or by Play after its pause). At the Tour's approval
 * step the approval is also remembered, so Back and replays keep it.
 */
export function approvePaymentsNow(): void {
  act(approvePayments);
  if (tour.mode !== "on" || !tourStep(tour.step).approval) return;
  update({ choices: { ...tour.choices, [PAYMENTS_APPROVED]: "yes" } });
}

/** The Choice point the current step is still waiting on, if any. */
export function waitingChoice(state: TourState): TourChoice | null {
  if (state.mode !== "on") return null;
  const choice = tourStep(state.step).choice;
  if (!choice || state.choices[choiceKey(choice)]) return null;
  return choice;
}

/**
 * The Choice point the visitor still has to answer on screen, if any: its target gets the red
 * Choice point ring. Gone once the choice is made (or the Tour could move on without it).
 */
export function useChoicePointTarget(): TourChoice | null {
  const tour = useTour();
  const state = useEventState();
  const choice = waitingChoice(tour);
  return choice && !canLeaveStep(state, tour.step, tour.choices) ? choice : null;
}

/** The feature whose supplier Choice point is waiting (its targets get the ring), if any. */
export function useRingedFeature(): string | null {
  const target = useChoicePointTarget();
  return target?.kind === "supplier" ? target.featureId : null;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTour(): TourState {
  return useSyncExternalStore(subscribe, () => tour);
}
