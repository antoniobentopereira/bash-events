// The Tour as a fixed script of event state actions (ADR 0002). Each step names the Platform
// screen to show, its caption, the actions it applies on arrival and, for a Choice point, the
// choice the visitor makes by clicking in the real screen. The route never branches.

import { CONFIRMATION_DATE, FEATURES, GUARDIAN_TIP } from "../data";
import {
  PAYMENT_DATES,
  PAYMENT_MODES,
  advanceTo,
  agentsDraft,
  applyGuardianTip,
  approvePayments,
  canChoose,
  choosePaymentMode,
  choosePackage,
  confirmFeature,
  finalise,
  fundWallet,
  getFeature,
  getPaymentMode,
  paySinal,
  requestFeature,
  type EventState,
  type PaymentMode,
} from "../event-state/eventState";

/**
 * The visitor's answers, by key: a feature id holds the Package picked for it (which names its supplier), PAYMENT_MODE_CHOICE
 * holds the Payment mode, and PAYMENTS_APPROVED is set once the visitor approved payments in step 11.
 */
export type TourChoices = Partial<Record<string, string>>;

export const PAYMENT_MODE_CHOICE = "paymentMode";
export const PAYMENTS_APPROVED = "paymentsApproved";

/**
 * A Choice point. Supplier: the visitor picks a supplier and Package for this feature in its
 * marketplace (`accepts` lists the Package ids that answer it; any of them when left out). Payment mode: the
 * visitor picks one in the Wallet.
 */
export type TourChoice = { kind: "supplier"; featureId: string; accepts?: string[] } | { kind: "paymentMode" };

export interface TourStep {
  /** The hash route the step shows, e.g. "/platform/event". */
  screen: string;
  caption: string;
  /** What the step does to the event state. Skips anything already done, so it never fails. */
  actions: (state: EventState, choices: TourChoices) => EventState;
  choice?: TourChoice;
  /** Step 1 shows the intro clip pop-up over its screen. */
  intro?: boolean;
  /** Step 11 shows the "6 weeks later" message (stand-in for the time jump animation). */
  timeJump?: boolean;
  /** With Ask me first, the step holds until the payments due are approved (step 11). */
  approval?: boolean;
}

const noActions = (state: EventState) => state;
const BOOKABLE = FEATURES.filter((f) => !f.includedWithVenue).map((f) => f.id);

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
    actions: (state, choices) => (choices.venue ? choosePackage(state, "venue", choices.venue) : state),
    choice: { kind: "supplier", featureId: "venue" },
  },
  {
    screen: "/platform/event",
    caption: "Choice point: Juliana, Ana's Guardian, has a tip. Press Apply on the Guardian card and pick the sound supplier's smaller Package.",
    actions: (state, choices) =>
      choices.sound ? choosePackage(applyGuardianTip(state), "sound", choices.sound) : state,
    choice: { kind: "supplier", featureId: GUARDIAN_TIP.featureId, accepts: [GUARDIAN_TIP.packageId] },
  },
  {
    screen: "/platform/studio",
    caption: "View in Studio: Ana walks through the party in 3D before it exists. (The 3D Studio is coming soon.)",
    actions: noActions,
  },
  {
    screen: "/platform/contracts",
    caption:
      "Ana requests every feature at once. Each request signs Bash's Standard contract for that supplier, and every feature is now Awaiting confirmation.",
    actions: (state) => BOOKABLE.reduce(requestFeature, state),
  },
  {
    screen: "/platform/event",
    caption:
      "A week later, the suppliers confirm on Bash, countersigning their contracts. Some features are Ready; those whose supplier requires a sinal show Sinal needed.",
    actions: (state) => BOOKABLE.reduce(confirmFeature, advanceTo(state, CONFIRMATION_DATE)),
  },
  {
    screen: "/platform/event",
    caption:
      "Ana funds the Wallet with the plan total by Pix, then pays each sinal from it. Every feature is Ready: the event is ready.",
    actions: (state) => BOOKABLE.reduce(paySinal, fundWallet(state)),
  },
  {
    screen: "/platform/wallet",
    caption:
      "Choice point: how should payments leave the Wallet? Pick a Payment mode in the Wallet: Automatic, Ask me first or Pay everything now.",
    actions: (state, choices) => {
      const mode = paymentModeChoice(choices);
      return mode ? choosePaymentMode(state, mode) : state;
    },
    choice: { kind: "paymentMode" },
  },
  {
    screen: "/platform/wallet",
    caption:
      "6 weeks later: it is the party night. The payments due by today follow Ana's Payment mode; with Ask me first, approve them here in the Wallet.",
    actions: (state, choices) => {
      const atParty = advanceTo(state, PAYMENT_DATES.partyDay);
      return choices[PAYMENTS_APPROVED] ? approvePayments(atParty) : atParty;
    },
    timeJump: true,
    approval: true,
  },
  {
    screen: "/platform/guests",
    caption:
      "Party night: guests check in with their QR codes, the run sheet keeps time, and when an alert comes in, Bash's Ops centre handles it with Juliana before Ana even notices.",
    actions: noActions,
  },
  {
    screen: "/platform/financials",
    caption:
      "The day after, Ana finalises the event: the final payments go out, she rates her suppliers, and Financials shows where her money went.",
    actions: (state) => finalise(state),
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

/**
 * With Ask me first, whether payments are due that approving would pay (step 11 waits for them).
 * Asks the action itself, which returns the same state when it pays nothing, so a payment the
 * Wallet cannot cover never holds the Tour.
 */
export function awaitsApproval(state: EventState, n: number): boolean {
  if (!tourStep(n).approval || getPaymentMode(state) !== "Ask me first") return false;
  return approvePayments(state) !== state;
}

/**
 * Whether the Tour can move past step n. A Choice point is answered once the visitor picked,
 * when an accepted Package is already chosen (e.g. by hand), or when the feature can no longer
 * change (requested by hand before Continue tour), so the Tour never gets stuck. The Payment
 * mode can always change, so it always needs a pick in the Wallet.
 */
export function canLeaveStep(state: EventState, n: number, choices: TourChoices): boolean {
  if (awaitsApproval(state, n)) return false;
  const choice = tourStep(n).choice;
  if (!choice) return true;
  if (choices[choiceKey(choice)]) return true;
  if (choice.kind === "paymentMode") return false;
  if (!canChoose(state, choice.featureId)) return true;
  return !!choice.accepts?.includes(getFeature(state, choice.featureId).package.id);
}
