// The Tour as a fixed script of event state actions (ADR 0002). Each step names the Platform
// screen to show, its caption, the actions it applies on arrival and, for a Choice point or an
// Action point, what the visitor decides or does by clicking in the real screen. The route never branches.

import { ACTIVE_EVENT, CONFIRMATION_DATE, GUARDIAN_TIP } from "../data";
import { formatLongDate } from "../dates";
import { studioSummary } from "../event-state/studioScene";
import type { CalloutPlace } from "./guide";
import {
  PAYMENT_DATES,
  PAYMENT_MODES,
  advanceTo,
  amountToFund,
  contractsToSign,
  looksGood,
  sinaisDue,
  timeJumpStops,
  agentsDraft,
  applyGuardianTip,
  approvePayments,
  canChoose,
  choosePaymentMode,
  choosePackage,
  everySupplierConfirms,
  finalise,
  fundWallet,
  getFeature,
  getPaymentMode,
  getPaymentsDue,
  getToday,
  guardianTipStatus,
  paySinais,
  reviewAndSignAll,
  type EventState,
  type PaymentMode,
} from "../event-state/eventState";

/**
 * The visitor's answers, by key: a feature id holds the Package picked for it (which names its supplier),
 * PAYMENT_MODE_CHOICE holds the Payment mode, and each Action point's kind is set once the visitor did it.
 */
export type TourChoices = Partial<Record<string, string>>;

export const PAYMENT_MODE_CHOICE = "paymentMode";

/**
 * A Choice point. Supplier: the visitor picks a supplier and Package for this feature in its
 * marketplace (`accepts` lists the Package ids that answer it; any of them when left out). Payment mode: the
 * visitor picks one in the Wallet.
 */
export type TourChoice = { kind: "supplier"; featureId: string; accepts?: string[] } | { kind: "paymentMode" };

/** The Action points: steps the visitor does in the real screen, with no decision to make. */
export type ActionPointKind = "signAll" | "fund" | "paySinais" | "approvePayments";

interface ActionPoint {
  /** The event state action the visitor does (replayed from the Tour's choices, once recorded there). */
  act: (state: EventState, choices: TourChoices) => EventState;
  /** Whether the state already shows it done (by the visitor, by hand, or because nothing is left to do). */
  isDone: (state: EventState) => boolean;
  /** Whether it is the visitor's turn at all (approving payments is, only under Ask me first). Always when left out. */
  appliesTo?: (state: EventState) => boolean;
  /** What the caption says while it waits. */
  waiting: string;
  /** The short confirmation shown once it is done. */
  confirmation: string;
  /** What the Tour's choices keep once the visitor did it ("yes" when left out). */
  record?: (state: EventState) => string;
  /** Whether the choices already hold it as done in this state (any record when left out). */
  recorded?: (state: EventState, choices: TourChoices) => boolean;
}

export const ACTION_POINTS: Record<ActionPointKind, ActionPoint> = {
  signAll: {
    act: reviewAndSignAll,
    isDone: (state) => contractsToSign(state).length === 0,
    waiting: "Your turn: press Review and sign all, then sign.",
    confirmation: "Contracts signed",
  },
  fund: {
    act: fundWallet,
    isDone: (state) => amountToFund(state) === 0,
    waiting: "Your turn: press Fund the Wallet, then pay by Pix.",
    confirmation: "Wallet funded",
  },
  paySinais: {
    act: paySinais,
    isDone: (state) => sinaisDue(state) === 0,
    waiting: "Your turn: press Pay sinais.",
    confirmation: "Sinais paid",
  },
  approvePayments: {
    // Approving happens at each stop of the time jump: the choices keep the last stop approved.
    act: (state, choices) => (approvedBy(choices, getToday(state)) ? approvePayments(state) : state),
    record: (state) => getToday(state),
    recorded: (state, choices) => approvedBy(choices, getToday(state)),
    // Asks the action itself, which returns the same state when it pays nothing, so a payment the
    // Wallet cannot cover never holds the Tour.
    isDone: (state) => approvePayments(state) === state,
    appliesTo: (state) => getPaymentMode(state) === "Ask me first",
    waiting: "Your turn: press Approve, with the amount due today.",
    confirmation: "Payments approved",
  },
};

/** Whether the visitor approved the payments due on this date (the choices keep the last stop approved). */
function approvedBy(choices: TourChoices, date: string): boolean {
  const last = choices.approvePayments;
  return !!last && last >= date;
}

/**
 * The time jump to the party night. Time moves through each date payments fall due, so each goes out
 * on its day under Automatic. Under Ask me first it holds on each stop (14 April, then the morning of
 * 21 April) until the visitor approves there; replaying approves the stops already approved.
 */
function jumpToParty(state: EventState, choices: TourChoices): EventState {
  // Today first, when the jump already holds on a stop (Continue tour), then each stop after it.
  const stops = getPaymentMode(state) === "Ask me first" ? [getToday(state), ...timeJumpStops(state)] : [];
  let next = state;
  for (const stop of stops) {
    next = advanceTo(next, stop);
    if (approvePayments(next) === next) continue; // nothing the Wallet can pay waits here
    if (!approvedBy(choices, stop)) return next;
    next = approvePayments(next);
  }
  return advanceTo(advanceTo(next, PAYMENT_DATES.beforeParty), PAYMENT_DATES.partyDay);
}

/** Step 12's caption at a stop of the time jump and on the landing, saying what this moment is (critique 4c F9). */
function timeJumpCaption(state: EventState): string | null {
  const mode = getPaymentMode(state);
  if (mode === "Ask me first" && awaitsAction(state, 12)) {
    const count = getPaymentsDue(state).length;
    return `${formatLongDate(getToday(state))}: ${count} ${count === 1 ? "payment falls" : "payments fall"} due. Under Ask me first, time stops here until Ana approves them.`;
  }
  if (getToday(state) !== ACTIVE_EVENT.date) return null;
  if (mode === "Ask me first") return "Party night. Ana approved each payment on its day: nothing left the Wallet without her. The final payments wait for the day after.";
  if (mode === "Automatic") return "Party night. Each payment left the Wallet on the day it fell due, with no clicks from Ana. The final payments wait for the day after.";
  if (mode === "Pay everything now") return "Party night. With Pay everything now, every payment left the Wallet the day Ana chose it: nothing waits for the day after.";
  return null;
}

/**
 * What a Tour step points at (the Tour's spotlight and callout find it on screen; TourGuide.tsx maps each name
 * to the screen's elements). "ring" is whatever carries the Choice point or Action point ring.
 */
export type TourTarget =
  | "introClip"
  | "nextStep"
  | "ring"
  | "activeEvent"
  | "paymentMode"
  | "guardianCard"
  | "studioCanvas"
  | "featureStatus"
  | "walletBalance"
  | "checkIn"
  | "commission"
  // Not targets of their own: what a caption stays clear of (`clear`).
  | "studioToolbar"
  | "contractsTable"
  | "financialsVitals";

export interface TourStep {
  /** The hash route the step shows, e.g. "/platform/event". */
  screen: string;
  caption: string;
  /**
   * The caption for where the visitor is within the step, when it differs from `caption` (critique 4c F5, F9):
   * the screen they moved to, or the moment (a time jump stop, the landing). Null keeps `caption`.
   */
  captionFor?: (state: EventState, pathname: string) => string | null;
  /** What the step does to the event state on arrival. Skips anything already done, so it never fails. */
  actions: (state: EventState, choices: TourChoices) => EventState;
  choice?: TourChoice;
  /** An Action point: the step holds until the visitor does this in the real screen. */
  actionPoint?: ActionPointKind;
  /** Step 1 shows the intro clip pop-up over its screen. */
  intro?: boolean;
  /** Step 12 plays the time jump overlay; under Ask me first it resumes after each approval. */
  timeJump?: boolean;
  /** Step 6: the 3D Studio's camera turns once, slowly, around the room (never under reduced motion, never elsewhere). */
  orbit?: boolean;
  /**
   * What the step points at, in order of preference: the first one on screen gets the spotlight and the
   * callout beside it. None (left out): the caption shows centred, with no spotlight.
   */
  target?: TourTarget[];
  /**
   * Where the caption goes on desktop, in order of preference, before the guide's usual order (beside the target,
   * then the corners). Each is taken only when it covers nothing to keep clear (critique F12).
   */
  place?: CalloutPlace[];
  /**
   * What else on screen the caption never covers, besides its target: what the caption names or explains,
   * and the controls the visitor reaches for next (critique F12).
   */
  clear?: TourTarget[];
}

const noActions = (state: EventState) => state;

export const TOUR_STEPS: TourStep[] = [
  {
    screen: "/platform",
    caption: "It starts on Ana's phone: she asks her Agent to plan Sofia's festa de 15 anos.",
    actions: noActions,
    intro: true,
    target: ["introClip"],
    // Once the strip has played: off the workspace's night blue event card, never night blue on night blue.
    clear: ["activeEvent"],
  },
  {
    screen: "/platform",
    caption: "Ana's Agent drafted the whole event on Bash. Ana opens her Workspace home to review it.",
    actions: noActions,
    target: ["activeEvent"],
  },
  {
    screen: "/platform/event",
    caption: "The Event overview. The Next step card always says what to do now; below it, every feature of the plan and where it stands.",
    actions: noActions,
    target: ["nextStep"],
    // Juliana's card sits beside the Next step card; step 5 is hers.
    clear: ["guardianCard"],
  },
  {
    screen: "/platform/event",
    caption: "The venue is yours to choose. Click the venue's supplier to open the Marketplace and pick one of the venues.",
    captionFor: (_, pathname) =>
      pathname === "/platform/marketplace/venue"
        ? `Pick a venue. Every one here fits ${ACTIVE_EVENT.guests} guests on the date; Bash's Choice is the best rated of them.`
        : pathname.startsWith("/platform/marketplace/venue/")
          ? "Press Choose to make it Sofia's venue. The line above the button says what it does to the budget."
          : null,
    // The visitor's click chooses the venue, which also ends the draft review; replaying reuses that choice.
    actions: (state, choices) => (choices.venue ? looksGood(choosePackage(state, "venue", choices.venue)) : state),
    choice: { kind: "supplier", featureId: "venue" },
    target: ["ring"],
  },
  {
    screen: "/platform/event",
    caption: "Juliana, Ana's Guardian, has a tip. Press Apply on the Guardian card: it switches Sound to the supplier's smaller system.",
    captionFor: (_, pathname) =>
      pathname.startsWith("/platform/marketplace/sound")
        ? "Juliana's tip is the Small system: choose it here, or press Apply on the Guardian card in the Event overview."
        : null,
    actions: (state, choices) =>
      choices.sound ? choosePackage(applyGuardianTip(state), "sound", choices.sound) : state,
    choice: { kind: "supplier", featureId: GUARDIAN_TIP.featureId, accepts: [GUARDIAN_TIP.packageId] },
    target: ["guardianCard", "ring"],
  },
  {
    screen: "/platform/studio",
    caption: "The 3D Studio: Ana sees the party in the venue she chose, before it exists.",
    // On the Studio itself the caption names what is on screen; elsewhere (the visitor wandered off) the general line.
    captionFor: (state, pathname) => {
      if (pathname !== "/platform/studio") return null;
      const { venueName, in3D, speakers } = studioSummary(state);
      // Juliana's tip (step 5) shows in the room; a visitor who put the Large system back gets no claim about it.
      const tip = guardianTipStatus(state) === "Done" && speakers === "Small" ? " Juliana's tip is in the room: the Small speakers." : "";
      return `This is ${venueName} on the night of the party, with the ${in3D} features that stand in the room.${tip} Drag to look around.`;
    },
    actions: noActions,
    orbit: true,
    target: ["studioCanvas"],
    // The controls the visitor reaches for next, though the spotlight leaves them dimmed.
    clear: ["studioToolbar"],
  },
  {
    screen: "/platform/contracts",
    caption:
      "Ana's Agent prepared every contract. Review and sign all: one signature requests every feature from its supplier under Bash's Standard contract.",
    actions: noActions,
    actionPoint: "signAll",
    target: ["ring"],
    // The contracts it explains: above the table, in the room beside the page's intro.
    clear: ["contractsTable"],
  },
  {
    screen: "/platform/event",
    caption:
      "Days pass, and the suppliers confirm on Bash, countersigning their contracts. Some features are Ready; those whose supplier requires a sinal show Sinal needed.",
    actions: (state) => everySupplierConfirms(advanceTo(state, CONFIRMATION_DATE)),
    target: ["featureStatus"],
  },
  {
    screen: "/platform/wallet",
    caption: "Payments go through the Wallet. Fund it with the plan total by Pix.",
    actions: noActions,
    actionPoint: "fund",
    target: ["ring"],
  },
  {
    screen: "/platform/wallet",
    caption: "Some suppliers ask for a sinal to reserve their feature. Pay every sinal from the Wallet in one go: the event is ready.",
    actions: noActions,
    actionPoint: "paySinais",
    target: ["ring"],
  },
  {
    screen: "/platform/wallet",
    caption:
      "How should payments leave the Wallet? Pick a Payment mode in the Wallet: Automatic, Ask me first or Pay everything now.",
    actions: (state, choices) => {
      const mode = paymentModeChoice(choices);
      return mode ? choosePaymentMode(state, mode) : state;
    },
    choice: { kind: "paymentMode" },
    target: ["paymentMode"],
  },
  {
    screen: "/platform/wallet",
    caption:
      "The weeks pass to the party night. Each payment leaves the Wallet on the day it falls due, as Ana's Payment mode says; with Ask me first, time stops on each of those days for Ana to approve them here.",
    captionFor: timeJumpCaption,
    actions: jumpToParty,
    actionPoint: "approvePayments",
    timeJump: true,
    target: ["ring", "walletBalance"],
  },
  {
    screen: "/platform/guests",
    caption:
      "Party night: guests check in with their QR codes, the run sheet keeps time, and when an alert comes in, Bash's Ops centre handles it with Juliana before Ana even notices.",
    actions: noActions,
    target: ["checkIn"],
  },
  {
    screen: "/platform/financials",
    caption:
      "The day after, Ana finalised the event: her one approval sent the final payments. She rated her suppliers, and Financials shows where her money went. Ana paid no fee: the suppliers paid Bash its commission.",
    // Under Pay everything now nothing was left to send: finalising only closed the event.
    captionFor: (state) =>
      getPaymentMode(state) === "Pay everything now"
        ? "The day after, Ana finalised the event: everything was already paid, so it simply closed. She rated her suppliers, and Financials shows where her money went. Ana paid no fee: the suppliers paid Bash its commission."
        : null,
    actions: (state) => finalise(state),
    target: ["commission"],
    // The final numbers stay in view above; the chart's heading and its first rows too, the caption takes the
    // corner below them.
    place: ["bottomRight"],
    clear: ["financialsVitals"],
  },
];

/** The step with this 1-based number. */
export function tourStep(n: number): TourStep {
  const step = TOUR_STEPS[n - 1];
  if (!step) throw new Error(`No Tour step ${n}`);
  return step;
}

/**
 * Applies step n's actions to the state as it is (used by Next and Continue tour), and its Action
 * point too once the visitor has done it (so Back and replays keep it).
 */
export function runStep(state: EventState, n: number, choices: TourChoices): EventState {
  const step = tourStep(n);
  const next = step.actions(state, choices);
  return step.actionPoint && choices[step.actionPoint] ? ACTION_POINTS[step.actionPoint].act(next, choices) : next;
}

/** The Tour's choices once the visitor did this Action point in this state. */
export function recordAction(state: EventState, kind: ActionPointKind, choices: TourChoices): TourChoices {
  return { ...choices, [kind]: ACTION_POINTS[kind].record?.(state) ?? "yes" };
}

/** Whether the Tour's choices already hold this Action point as done in this state. */
export function actionRecorded(state: EventState, kind: ActionPointKind, choices: TourChoices): boolean {
  const recorded = ACTION_POINTS[kind].recorded;
  return recorded ? recorded(state, choices) : !!choices[kind];
}

/**
 * The step a Platform action belongs to, when the Tour at step n has not reached it yet: the screens then hold
 * it back, so a click ahead of the script cannot leave the Tour contradicting the screen (critique 4c F1).
 * Looks good belongs to the venue Choice point, which reviews the draft itself. Null once the Tour got there.
 */
export function tourHolds(n: number, action: ActionPointKind | "looksGood"): number | null {
  if (action === "looksGood") {
    const venue = TOUR_STEPS.findIndex((s) => s.choice?.kind === "supplier" && s.choice.featureId === "venue") + 1;
    return n <= venue ? venue : null;
  }
  const at = TOUR_STEPS.findIndex((s) => s.actionPoint === action) + 1;
  return n < at ? at : null;
}

/** Rebuilds the state at step n from the Agent's draft, reusing the choices already made (Back). */
export function replayTo(n: number, choices: TourChoices): EventState {
  let state = agentsDraft();
  for (let i = 1; i <= n; i++) state = runStep(state, i, choices);
  return state;
}

/** Where a Choice point's answer is kept in TourChoices. */
export function choiceKey(choice: TourChoice): string {
  return choice.kind === "supplier" ? choice.featureId : PAYMENT_MODE_CHOICE;
}

/** Whether this answer (a Package for a feature id, or a Payment mode for PAYMENT_MODE_CHOICE) answers step n's Choice point. */
export function answersChoice(n: number, key: string, value: string): boolean {
  const choice = tourStep(n).choice;
  if (!choice || choiceKey(choice) !== key) return false;
  if (choice.kind === "paymentMode") return paymentModeChoice({ [PAYMENT_MODE_CHOICE]: value }) !== null;
  return !choice.accepts || choice.accepts.includes(value);
}

/** The Payment mode the visitor picked at the Choice point, if any. */
export function paymentModeChoice(choices: TourChoices): PaymentMode | null {
  const mode = choices[PAYMENT_MODE_CHOICE];
  return mode && (PAYMENT_MODES as string[]).includes(mode) ? (mode as PaymentMode) : null;
}

/** Step n's Action point, if it is one in this state (approving payments is one only under Ask me first). */
export function actionPointAt(state: EventState, n: number): ActionPointKind | null {
  const kind = tourStep(n).actionPoint;
  if (!kind) return null;
  const appliesTo = ACTION_POINTS[kind].appliesTo;
  return !appliesTo || appliesTo(state) ? kind : null;
}

/** Whether step n is an Action point the state does not show done yet: the Tour waits for the visitor. */
export function awaitsAction(state: EventState, n: number): boolean {
  const kind = actionPointAt(state, n);
  return !!kind && !ACTION_POINTS[kind].isDone(state);
}

/**
 * Whether the Tour can move past step n. An Action point holds it until the state shows it done. A Choice point is answered once the visitor picked,
 * when an accepted Package is already chosen (e.g. by hand), or when the feature can no longer
 * change (requested by hand before Continue tour), so the Tour never gets stuck. The Payment
 * mode can always change, so it always needs a pick in the Wallet.
 */
export function canLeaveStep(state: EventState, n: number, choices: TourChoices): boolean {
  if (awaitsAction(state, n)) return false;
  const choice = tourStep(n).choice;
  if (!choice) return true;
  if (choices[choiceKey(choice)]) return true;
  if (choice.kind === "paymentMode") return false;
  if (!canChoose(state, choice.featureId)) return true;
  return !!choice.accepts?.includes(getFeature(state, choice.featureId).package.id);
}
