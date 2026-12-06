// The Tour as a fixed script of event state actions (ADR 0002). Each step names the Platform
// screen to show, its caption, the actions it applies on arrival and, for a Choice point or an
// Action point, what the visitor decides or does by clicking in the real screen. The route never branches.

import { CONFIRMATION_DATE, GUARDIAN_TIP } from "../data";
import {
  PAYMENT_DATES,
  PAYMENT_MODES,
  advanceTo,
  amountToFund,
  contractsToSign,
  looksGood,
  sinaisDue,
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
  /** The event state action the visitor does (replayed from the Tour's choices). */
  act: (state: EventState) => EventState;
  /** Whether the state already shows it done (by the visitor, by hand, or because nothing is left to do). */
  isDone: (state: EventState) => boolean;
  /** Whether it is the visitor's turn at all (approving payments is, only under Ask me first). Always when left out. */
  appliesTo?: (state: EventState) => boolean;
  /** What the caption says while it waits. */
  waiting: string;
  /** The short confirmation shown once it is done. */
  confirmation: string;
}

export const ACTION_POINTS: Record<ActionPointKind, ActionPoint> = {
  signAll: {
    act: reviewAndSignAll,
    isDone: (state) => contractsToSign(state).length === 0,
    waiting: "Your turn: press Review and sign all above, then sign.",
    confirmation: "Contracts signed",
  },
  fund: {
    act: fundWallet,
    isDone: (state) => amountToFund(state) === 0,
    waiting: "Your turn: press Fund the Wallet above, then pay by Pix.",
    confirmation: "Wallet funded",
  },
  paySinais: {
    act: paySinais,
    isDone: (state) => sinaisDue(state) === 0,
    waiting: "Your turn: press Pay sinais above.",
    confirmation: "Sinais paid",
  },
  approvePayments: {
    act: approvePayments,
    // Asks the action itself, which returns the same state when it pays nothing, so a payment the
    // Wallet cannot cover never holds the Tour.
    isDone: (state) => approvePayments(state) === state,
    appliesTo: (state) => getPaymentMode(state) === "Ask me first",
    waiting: "Your turn: press Approve, with the amount due, in the Wallet above.",
    confirmation: "Payments approved",
  },
};

/**
 * What a Tour step points at (the Tour's spotlight and callout find it on screen; TourGuide.tsx maps each name
 * to the screen's elements). "ring" is whatever carries the Choice point or Action point ring.
 */
export type TourTarget =
  | "introClip"
  | "nextStep"
  | "ring"
  | "guardianCard"
  | "studioCard"
  | "featureStatus"
  | "timeJump"
  | "walletBalance"
  | "checkIn"
  | "commission";

export interface TourStep {
  /** The hash route the step shows, e.g. "/platform/event". */
  screen: string;
  caption: string;
  /** What the step does to the event state on arrival. Skips anything already done, so it never fails. */
  actions: (state: EventState, choices: TourChoices) => EventState;
  choice?: TourChoice;
  /** An Action point: the step holds until the visitor does this in the real screen. */
  actionPoint?: ActionPointKind;
  /** Step 1 shows the intro clip pop-up over its screen. */
  intro?: boolean;
  /** Step 12 shows the "6 weeks later" message (stand-in for the time jump animation). */
  timeJump?: boolean;
  /**
   * What the step points at, in order of preference: the first one on screen gets the spotlight and the
   * callout beside it. None (left out): the caption shows centred, with no spotlight.
   */
  target?: TourTarget[];
}

const noActions = (state: EventState) => state;

export const TOUR_STEPS: TourStep[] = [
  {
    screen: "/platform",
    caption: "It starts on Ana's phone: she asks her Agent to plan Sofia's festa de 15 anos.",
    actions: noActions,
    intro: true,
    target: ["introClip"],
  },
  {
    screen: "/platform",
    caption: "Ana's Agent drafted the whole event on Bash. Ana opens her Workspace home to review it.",
    actions: noActions,
  },
  {
    screen: "/platform/event",
    caption:
      "The Event overview. The Next step card always says what to do now, and the sidebar's Event phases show where the event is, from Plan to Wrap up.",
    actions: noActions,
    target: ["nextStep"],
  },
  {
    screen: "/platform/event",
    caption: "The venue is yours to choose. Click the venue's supplier to open the Marketplace and pick one of the venues.",
    // The visitor's click chooses the venue, which also ends the draft review; replaying reuses that choice.
    actions: (state, choices) => (choices.venue ? looksGood(choosePackage(state, "venue", choices.venue)) : state),
    choice: { kind: "supplier", featureId: "venue" },
    target: ["ring"],
  },
  {
    screen: "/platform/event",
    caption: "Juliana, Ana's Guardian, has a tip. Press Apply on the Guardian card: it switches Sound to the supplier's smaller system.",
    actions: (state, choices) =>
      choices.sound ? choosePackage(applyGuardianTip(state), "sound", choices.sound) : state,
    choice: { kind: "supplier", featureId: GUARDIAN_TIP.featureId, accepts: [GUARDIAN_TIP.packageId] },
    target: ["guardianCard", "ring"],
  },
  {
    screen: "/platform/studio",
    caption: "View in Studio: Ana walks through the party in 3D before it exists. (The 3D Studio is coming soon.)",
    actions: noActions,
    target: ["studioCard"],
  },
  {
    screen: "/platform/contracts",
    caption:
      "Ana's agent prepared every contract. Review and sign all: one signature requests every feature from its supplier under Bash's Standard contract.",
    actions: noActions,
    actionPoint: "signAll",
    target: ["ring"],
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
    target: ["ring"],
  },
  {
    screen: "/platform/wallet",
    caption:
      "6 weeks later: it is the party night. The payments due by today follow Ana's Payment mode; with Ask me first, approve them here in the Wallet.",
    actions: (state) => advanceTo(state, PAYMENT_DATES.partyDay),
    actionPoint: "approvePayments",
    timeJump: true,
    target: ["timeJump", "ring", "walletBalance"],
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
      "The day after, Ana finalises the event: the final payments go out, she rates her suppliers, and Financials shows where her money went. Ana paid no fee: the suppliers paid Bash its commission.",
    actions: (state) => finalise(state),
    target: ["commission"],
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
  return step.actionPoint && choices[step.actionPoint] ? ACTION_POINTS[step.actionPoint].act(next) : next;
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
