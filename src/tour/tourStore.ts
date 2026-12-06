// Where the visitor is in the Tour, and the Tour controls (Take the tour, Next, Back, Exit,
// Continue tour). Every move changes the event state only through the Tour script.

import { useSyncExternalStore } from "react";
import { agentsDraft, getFeature, getToday, type EventState, type PaymentMode } from "../event-state/eventState";
import { getEventState, setEventState, subscribe as subscribeToEventState, useEventState } from "../event-state/store";
import {
  ACTION_POINTS,
  actionPointAt,
  actionRecorded,
  answersChoice,
  awaitsAction,
  canLeaveStep,
  choiceKey,
  PAYMENT_MODE_CHOICE,
  recordAction,
  replayTo,
  runStep,
  tourHolds,
  tourStep,
  TOUR_STEPS,
  type ActionPointKind,
  type TourChoice,
  type TourChoices,
} from "./tourScript";

export interface TourState {
  /** off: never started or finished. on: the caption box is showing. exited: left early, Continue tour resumes. */
  mode: "off" | "on" | "exited";
  /** The current step, 1-based. */
  step: number;
  choices: TourChoices;
  /** Counts arrivals at a step, so the screen follows the Tour even when the step number is unchanged. */
  visit: number;
  /** The short confirmation shown after the visitor acted ("Contracts signed"), before the Tour moves on. */
  confirmation: string | null;
  /** True once Next was pressed on the last step: the caption is the closing card (not a 15th step). */
  closing: boolean;
  /** The time jump the overlay plays (step 12), null when none is playing. */
  jump: TimeJumpRun | null;
}

/**
 * One run of the time jump overlay, from one moment to the next: a date, and whether it is a stop (the
 * morning payments fall due, under Ask me first) or else the plain day (from) or the party night (to).
 * The event state is already at `to`; the overlay only shows the time passing.
 */
export interface TimeJumpRun {
  id: number;
  from: string;
  fromStop: boolean;
  to: string;
  toStop: boolean;
}

/** How long the confirmation shows before the Tour moves on by itself. */
const CONFIRMATION_MS = 600;

let tour: TourState = { mode: "off", step: 1, choices: {}, visit: 0, confirmation: null, closing: false, jump: null };
let jumpRuns = 0;

/**
 * The time jump to show after a time jump step ran from `from`: none when time did not move (e.g. Continue
 * tour on a step already played, or the Tour not on such a step).
 */
function jumpRun(step: number, from: string, fromStop: boolean): TimeJumpRun | null {
  if (!tourStep(step).timeJump) return null;
  const state = getEventState();
  const to = getToday(state);
  const toStop = awaitsAction(state, step);
  // Time did not move: nothing to play (also Continue tour while it holds on a stop, which is already landed).
  if (to === from && (toStop || toStop === fromStop)) return null;
  return { id: ++jumpRuns, from, fromStop, to, toStop };
}
const listeners = new Set<() => void>();

function update(changes: Partial<TourState>): void {
  tour = { ...tour, ...changes };
  listeners.forEach((listener) => listener());
}

/** True while the Tour itself replaces the event state, so the Action point watch ignores it. */
let moving = false;

function setTourEventState(state: EventState): void {
  moving = true;
  try {
    setEventState(state);
  } finally {
    moving = false;
  }
}

/** Moves to a step whose actions already ran; `jumpFrom` is "today" before they did (for the time jump). */
function goTo(step: number, choices: TourChoices, jumpFrom?: string): void {
  const jump = jumpFrom ? jumpRun(step, jumpFrom, false) : null;
  update({ step, choices, visit: tour.visit + 1, confirmation: null, closing: false, jump });
  watchActionPoint();
}

/** Take the tour: always from the Agent's draft, at step 1. */
export function startTour(): void {
  setTourEventState(replayTo(1, {}));
  changedByHand = false;
  update({ mode: "on" });
  goTo(1, {});
}

/**
 * Whether Take the tour would replace progress made by hand (critique F13): the visitor changed the
 * event outside the Tour (a finished Tour's own result does not count). Continue tour never asks.
 */
export function startWouldReplaceProgress(): boolean {
  return changedByHand;
}

/** True once the visitor changed the event outside the Tour; cleared whenever the event restarts from the draft. */
let changedByHand = false;
subscribeToEventState(() => {
  if (!moving && tour.mode !== "on") changedByHand = true;
});

/** Start over (the Demo control): the event returns to the Agent's draft and any Tour in progress is forgotten. */
export function startOver(): void {
  setTourEventState(agentsDraft());
  changedByHand = false;
  update({ mode: "off", step: 1, choices: {}, visit: tour.visit + 1, confirmation: null, closing: false, jump: null });
}

/** Next: moves on unless a Choice point or Action point is still waiting; past the last step, the Tour ends. */
export function nextStep(): void {
  const { step } = tour;
  let { choices } = tour;
  const state = getEventState();
  if (tour.mode !== "on" || tour.closing || !canLeaveStep(state, step, choices)) return;

  // Where a Choice point lists the Packages it accepts, one already chosen by hand counts as the
  // visitor's answer (the smaller sound Package). The venue lists none, so it always needs a pick.
  const { choice } = tourStep(step);
  const actionPoint = actionPointAt(state, step);
  if (choice?.kind === "supplier" && !choices[choice.featureId]) {
    const packageId = getFeature(state, choice.featureId).package.id;
    if (answersChoice(step, choice.featureId, packageId)) choices = { ...choices, [choice.featureId]: packageId };
  }
  // An Action point the state already shows done (e.g. done by hand) counts as done, so Back keeps it.
  if (actionPoint && !actionRecorded(state, actionPoint, choices)) choices = recordAction(state, actionPoint, choices);

  if (step === TOUR_STEPS.length) {
    update({ closing: true });
    return;
  }
  setTourEventState(runStep(state, step + 1, choices));
  goTo(step + 1, choices, getToday(state));
}

/** Back: rebuilds the previous step from the Agent's draft, reusing the choices already made. */
export function previousStep(): void {
  if (tour.mode === "on" && tour.closing) {
    update({ closing: false });
    return;
  }
  if (tour.mode !== "on" || tour.step === 1) return;
  // Back onto the time jump plays it again from the step before (the approvals are kept, so it never stops).
  const before = tourStep(tour.step - 1).timeJump ? getToday(replayTo(tour.step - 2, tour.choices)) : undefined;
  setTourEventState(replayTo(tour.step - 1, tour.choices));
  goTo(tour.step - 1, tour.choices, before);
}

/** Ends the Tour from the closing card (Explore Bash yourself, or one of its links): the event state stays as it is. */
export function endTour(): void {
  update({ mode: "off", closing: false, confirmation: null, jump: null });
}

/** Exit: the event state stays as it is; the top bar offers Continue tour. */
export function exitTour(): void {
  update({ mode: "exited", closing: false, confirmation: null, jump: null });
}

/** Continue tour: back to the current step, re-running its actions over any changes made by hand. */
export function continueTour(): void {
  if (tour.mode !== "exited") return;
  const before = getToday(getEventState());
  setTourEventState(runStep(getEventState(), tour.step, tour.choices));
  update({ mode: "on" });
  goTo(tour.step, tour.choices, before);
}

/** Shows the confirmation, then moves on by itself (unless the visitor already moved, e.g. with Next). */
function confirmAndMoveOn(confirmation: string): void {
  const visit = tour.visit;
  update({ confirmation });
  setTimeout(() => {
    if (tour.mode === "on" && tour.visit === visit) nextStep();
  }, CONFIRMATION_MS);
}

/**
 * On the time jump, an approval does not move the Tour on: after the confirmation the jump resumes from
 * the stop, to the next stop or the party night (the step runs again with the approval recorded).
 */
function confirmAndResumeJump(confirmation: string): void {
  const visit = tour.visit;
  update({ confirmation });
  setTimeout(() => {
    if (tour.mode !== "on" || tour.visit !== visit) return;
    const from = getToday(getEventState());
    setTourEventState(runStep(getEventState(), tour.step, tour.choices));
    update({ confirmation: null, jump: jumpRun(tour.step, from, true) });
    watchActionPoint();
  }, CONFIRMATION_MS);
}

/** The time jump overlay finished playing (or was skipped): it closes. */
export function jumpLanded(id: number): void {
  if (tour.jump?.id === id) update({ jump: null });
}

/**
 * A marketplace reports the visitor's pick. If it answers the current Choice point, the choice is
 * recorded, a confirmation shows and the Tour moves on; returns whether it did.
 */
export function tourChosePackage(featureId: string, packageId: string): boolean {
  if (!tourChose(featureId, packageId)) return false;
  const feature = getFeature(getEventState(), featureId);
  confirmAndMoveOn(`${feature.name} chosen: ${feature.choiceName}`);
  return true;
}

/** The Wallet reports the visitor's Payment mode pick; same as `tourChosePackage`. */
export function tourChosePaymentMode(mode: PaymentMode): boolean {
  if (!tourChose(PAYMENT_MODE_CHOICE, mode)) return false;
  confirmAndMoveOn(`Payment mode: ${mode}`);
  return true;
}

function tourChose(key: string, value: string): boolean {
  if (tour.mode !== "on" || !answersChoice(tour.step, key, value)) return false;
  const choices = { ...tour.choices, [key]: value };
  // Re-run the step with its answer, so the live state matches a replay (e.g. the smaller sound Package picked
  // from the Features table still marks the Guardian's tip as applied).
  setTourEventState(runStep(getEventState(), tour.step, choices));
  update({ choices });
  return true;
}

/** The visit at which the current Action point was last seen still to do. */
let pendingVisit = -1;

/**
 * Watches every event state change: when the visitor does the current Action point in the real
 * screen (it was waiting, and now the state shows it done), it is recorded, the confirmation shows
 * and the Tour moves on. One already done on arrival just lets Next through.
 */
function watchActionPoint(): void {
  if (moving || tour.mode !== "on" || tour.confirmation) return;
  const state = getEventState();
  const kind = actionPointAt(state, tour.step);
  if (!kind || actionRecorded(state, kind, tour.choices)) return;
  if (awaitsAction(state, tour.step)) {
    pendingVisit = tour.visit;
    return;
  }
  if (pendingVisit !== tour.visit) return;
  update({ choices: recordAction(state, kind, tour.choices) });
  if (tourStep(tour.step).timeJump) confirmAndResumeJump(ACTION_POINTS[kind].confirmation);
  else confirmAndMoveOn(ACTION_POINTS[kind].confirmation);
}

subscribeToEventState(watchActionPoint);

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

/** Whether the Tour waits on this Action point: the button that does it gets the ring. */
export function useActionPointTarget(kind: ActionPointKind): boolean {
  const tour = useTour();
  const state = useEventState();
  return tour.mode === "on" && actionPointAt(state, tour.step) === kind && awaitsAction(state, tour.step);
}

/** The later step this action belongs to, while the Tour has not reached it (the screens hold it back), else null. */
export function useTourHold(action: ActionPointKind | "looksGood"): number | null {
  const tour = useTour();
  return tour.mode === "on" ? tourHolds(tour.step, action) : null;
}

/**
 * While the Tour shows a step that orbits the 3D Studio (step 6), a number that changes on each arrival there, so the
 * camera turns once per arrival; null otherwise.
 */
export function useTourOrbit(): number | null {
  const tour = useTour();
  return tour.mode === "on" && !tour.closing && tourStep(tour.step).orbit ? tour.visit : null;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTour(): TourState {
  return useSyncExternalStore(subscribe, () => tour);
}
