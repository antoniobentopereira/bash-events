// The event state (ADR 0002): Ana's event and its rules. Screens read from it; screens and
// the Tour change it only through the actions below. Each action takes a state and returns
// a new one, so the module is easy to test and to replay.

import { addDays } from "../dates";
import {
  ACTIVE_EVENT,
  CONFIRMATION_DATE,
  DAYS_BEFORE_PARTY,
  FEATURES,
  GUARDIAN_TIP,
  OPENING_DATE,
  SINAL_RATE,
  SPLIT_FIRST_SHARE,
  type BashsChoice,
  type FeatureData,
  type Package,
  type PaymentRule,
  type Supplier,
} from "../data";

export type FeatureStatus = "Not booked" | "Awaiting confirmation" | "Sinal needed" | "Ready";
export type PaymentStatus = "Payment due" | "Up to date" | "Paid in full" | "Included";
export type PaymentMode = "Automatic" | "Ask me first" | "Pay everything now";
export const PAYMENT_MODES: PaymentMode[] = ["Automatic", "Ask me first", "Pay everything now"];
/** Open: shown with Apply. Applied: Ana pressed Apply but has not picked the smaller Package yet. Done: it is picked. */
export type GuardianTipStatus = "Open" | "Applied" | "Done";

interface FeatureEntry {
  /** The chosen supplier and one of its Packages. */
  supplierId: string;
  packageId: string;
  status: FeatureStatus;
  /** What the Wallet has paid this supplier so far (sinal included), in reais. */
  paid: number;
}

export interface EventState {
  /** The Platform's "today", as YYYY-MM-DD. */
  today: string;
  features: Record<string, FeatureEntry>;
  guardianTipApplied: boolean;
  /** Everything Ana has deposited into the Wallet. */
  deposited: number;
  /** Everything Ana has taken back out of the Wallet. */
  withdrawn: number;
  /** How due payments leave the Wallet; null until Ana chooses. */
  paymentMode: PaymentMode | null;
  finalised: boolean;
  /** Ana pressed "Looks good" on her Agent's draft. */
  draftReviewed: boolean;
}

/** One Event feature as the screens see it. */
export interface Feature {
  id: string;
  name: string;
  includedWithVenue: boolean;
  supplier: Supplier;
  package: Package;
  /** How screens name the choice: the supplier, plus the Package where the supplier sells more than one. */
  choiceName: string;
  price: number;
  requiresSinal: boolean;
  /** The sinal amount in reais, 0 where none is required. */
  sinal: number;
  paymentRule: PaymentRule;
  status: FeatureStatus;
  /** Ana signed the Standard contract (on request). */
  contractSigned: boolean;
  /** Null before the feature is requested ("no payments yet"); Included for Included with venue features. */
  paymentStatus: PaymentStatus | null;
}

/** One payment in a feature's schedule. */
export interface Payment {
  featureId: string;
  label: "Sinal" | "Payment" | "First half" | "Second half";
  /** YYYY-MM-DD, or null for the sinal, which is paid at booking. */
  dueDate: string | null;
  amount: number;
  paid: boolean;
}

/** The dates the Payment rules point to. */
export const PAYMENT_DATES = {
  beforeParty: addDays(ACTIVE_EVENT.date, -DAYS_BEFORE_PARTY),
  partyDay: ACTIVE_EVENT.date,
  dayAfter: addDays(ACTIVE_EVENT.date, 1),
};

/** The event as Ana's Agent prepared it: where the Demo and the Tour start. */
export function agentsDraft(): EventState {
  const features: Record<string, FeatureEntry> = {};
  for (const data of FEATURES) {
    features[data.id] = {
      supplierId: data.draft.supplierId,
      packageId: data.draft.packageId,
      status: data.includedWithVenue ? "Ready" : "Not booked",
      paid: 0,
    };
  }
  return { today: OPENING_DATE, features, guardianTipApplied: false, deposited: 0, withdrawn: 0, paymentMode: null, finalised: false, draftReviewed: false };
}

// Actions. Each one skips anything already done (a feature already requested is not
// requested again), so the Tour script never fails after manual changes.

/**
 * Ana picks a supplier and one of its Packages for a feature in its marketplace; it replaces the
 * previous choice everywhere. A Package id names its supplier. Only while the feature is Not
 * booked: once requested, the contract is signed and changing it would mean cancelling (not modelled).
 */
export function choosePackage(state: EventState, id: string, packageId: string): EventState {
  const supplier = featureData(id).suppliers.find((s) => s.packages.some((p) => p.id === packageId));
  if (!supplier) throw new Error(`Unknown Package for ${id}: ${packageId}`);
  const entry = state.features[id];
  if (!canChoose(state, id) || entry.packageId === packageId) return state;
  return { ...state, features: { ...state.features, [id]: { ...entry, supplierId: supplier.id, packageId } } };
}

/** The choice can change only while the feature is Not booked (and not Included with venue). */
export function canChoose(state: EventState, id: string): boolean {
  return !featureData(id).includedWithVenue && state.features[id].status === "Not booked";
}

/**
 * Ana presses Apply on the Guardian's tip. It changes nothing by itself: she then picks the sound
 * supplier's smaller Package in the Sound marketplace (`choosePackage`).
 */
export function applyGuardianTip(state: EventState): EventState {
  if (state.guardianTipApplied) return state;
  return { ...state, guardianTipApplied: true };
}

/** Ana tells Bash her Agent's draft looks good: it ends "Review your Agent's draft". */
export function looksGood(state: EventState): EventState {
  if (state.draftReviewed) return state;
  return { ...state, draftReviewed: true };
}

/** Ana requests the feature from its chosen supplier, signing the Standard contract. */
export function requestFeature(state: EventState, id: string): EventState {
  return moveFeature(state, id, "Not booked", "Awaiting confirmation");
}

/**
 * Review and sign all: Ana signs, in one go, the Standard contract of every feature still Not booked
 * (her Agent prepared them; the summary lists them), requesting each one from its supplier.
 */
export function reviewAndSignAll(state: EventState): EventState {
  return contractsToSign(state).reduce((next, f) => requestFeature(next, f.id), state);
}

/** The supplier confirms on the Platform, countersigning the contract. */
export function confirmFeature(state: EventState, id: string): EventState {
  const next = getFeature(state, id).requiresSinal ? "Sinal needed" : "Ready";
  return applyPaymentMode(moveFeature(state, id, "Awaiting confirmation", next));
}

/** The features whose supplier has not confirmed yet, in the plan's order. */
export function awaitingConfirmation(state: EventState): Feature[] {
  return getFeatures(state).filter((f) => f.status === "Awaiting confirmation");
}

/** A demo stand-in: every supplier with a contract waiting confirms at once (the Demo control). */
export function everySupplierConfirms(state: EventState): EventState {
  return awaitingConfirmation(state).reduce((next, f) => confirmFeature(next, f.id), state);
}

/**
 * Ana pays the sinal from the Wallet, reserving the feature. Skipped while the Wallet cannot
 * cover it. The sinal counts toward the price, so it lowers the first payment due.
 */
export function paySinal(state: EventState, id: string): EventState {
  return applyPaymentMode(paySinalFromWallet(state, id));
}

/**
 * Pay sinais: Ana pays every sinal suppliers ask for, in one go. All or nothing: skipped while the
 * Wallet cannot cover them all (`sinaisShortfall` says how much is missing). The Payment mode runs
 * once, after every sinal is paid.
 */
export function paySinais(state: EventState): EventState {
  if (sinaisDue(state) === 0 || sinaisShortfall(state) > 0) return state;
  const sinalNeeded = FEATURES.filter((data) => state.features[data.id].status === "Sinal needed");
  return applyPaymentMode(sinalNeeded.reduce((next, data) => paySinalFromWallet(next, data.id), state));
}

/** Ana deposits the plan total into the Wallet: one deposit, topped up only if the plan grew. */
export function fundWallet(state: EventState): EventState {
  const missing = amountToFund(state);
  if (missing === 0) return state;
  return applyPaymentMode({ ...state, deposited: state.deposited + missing });
}

/** Ana picks how due payments leave the Wallet. Pay everything now settles everything at once. */
export function choosePaymentMode(state: EventState, mode: PaymentMode): EventState {
  if (state.paymentMode === mode) return state;
  return applyPaymentMode({ ...state, paymentMode: mode });
}

/** "Today" moves forward to a date (never back). With Automatic, payments due by then go out. */
export function advanceTo(state: EventState, date: string): EventState {
  if (date <= state.today) return state;
  return applyPaymentMode({ ...state, today: date });
}

/**
 * Ana approves the payments due now (the Ask me first moment): every payment due by today goes
 * out, as far as the Wallet covers it. Automatic does the same on its own.
 */
export function approvePayments(state: EventState): EventState {
  return getPaymentsDue(state).reduce(payFromWallet, state);
}

/**
 * Ana closes the event the day after the party: "today" moves to that day and she approves the
 * final payments, whatever the Payment mode. Only once the event is ready.
 */
export function finalise(state: EventState): EventState {
  if (state.finalised || !isEventReady(state)) return state;
  return { ...approvePayments(advanceTo(state, PAYMENT_DATES.dayAfter)), finalised: true };
}

/**
 * Ana takes an amount out of the Wallet, at any time, up to the whole balance (whole reais). It may
 * leave less than is still to pay on signed contracts: the Wallet warns her, and payments the
 * balance cannot cover wait until she funds it again.
 */
export function withdraw(state: EventState, amount: number): EventState {
  const taken = Math.min(Math.round(amount), walletBalance(state));
  if (taken <= 0) return state;
  return { ...state, withdrawn: state.withdrawn + taken };
}

/** Runs the chosen Payment mode after anything that can make a payment due. */
function applyPaymentMode(state: EventState): EventState {
  switch (state.paymentMode) {
    case "Automatic":
      return approvePayments(state);
    case "Pay everything now": {
      // Every remaining payment of every Ready feature, whatever its date. Sinals stay Ana's to pay.
      const ready = FEATURES.filter((data) => state.features[data.id].status === "Ready");
      const unpaid = ready.flatMap((data) => schedule(state, data)).filter((p) => !p.paid);
      return unpaid.reduce(payFromWallet, state);
    }
    case "Ask me first":
    case null:
      return state;
  }
}

/** One dated payment from the schedule, if the Wallet covers it. */
function payFromWallet(state: EventState, payment: Payment): EventState {
  if (walletBalance(state) < payment.amount) return state;
  return pay(state, payment.featureId, payment.amount);
}

function paySinalFromWallet(state: EventState, id: string): EventState {
  if (!canPaySinal(state, id)) return state;
  return moveFeature(pay(state, id, getFeature(state, id).sinal), id, "Sinal needed", "Ready");
}

/** Money out of the Wallet to a feature's supplier. */
function pay(state: EventState, id: string, amount: number): EventState {
  const entry = state.features[id];
  return { ...state, features: { ...state.features, [id]: { ...entry, paid: entry.paid + amount } } };
}

function moveFeature(state: EventState, id: string, from: FeatureStatus, to: FeatureStatus): EventState {
  featureData(id); // throws on an unknown feature
  const entry = state.features[id];
  if (entry.status !== from) return state;
  return { ...state, features: { ...state.features, [id]: { ...entry, status: to } } };
}

// Reads.

export function getFeatures(state: EventState): Feature[] {
  return FEATURES.map((data) => toFeature(state, data));
}

export function getFeature(state: EventState, id: string): Feature {
  return toFeature(state, featureData(id));
}

export function getToday(state: EventState): string {
  return state.today;
}

/** Whole days from "today" to the party day (0 on the day itself). */
export function daysToParty(state: EventState): number {
  const ms = Date.parse(`${ACTIVE_EVENT.date}T00:00:00Z`) - Date.parse(`${state.today}T00:00:00Z`);
  return Math.round(ms / 86_400_000);
}

export function readyCount(state: EventState): { ready: number; total: number } {
  const features = getFeatures(state);
  return { ready: features.filter((f) => f.status === "Ready").length, total: features.length };
}

/** The event is ready only when every Event feature is Ready. */
export function isEventReady(state: EventState): boolean {
  const { ready, total } = readyCount(state);
  return ready === total;
}

/** What the whole plan costs: every feature's price with its chosen Package. */
export function planTotal(state: EventState): number {
  return getFeatures(state).reduce((sum, f) => sum + f.price, 0);
}

/** The budget minus the plan total: positive is money saved, negative is over budget. */
export function budgetGap(state: EventState): number {
  return ACTIVE_EVENT.budget - planTotal(state);
}

/**
 * A feature's payments, from its Package's Payment rule: the sinal first (where required),
 * which counts toward the first payment, then the payments by due date. Paid ones are marked.
 */
export function getPayments(state: EventState, id: string): Payment[] {
  return schedule(state, featureData(id));
}

/**
 * Every unpaid payment of a Ready feature whose due date has come. Sinals are not listed: Ana
 * pays each one herself (Sinal needed), and features not confirmed yet owe nothing.
 */
export function getPaymentsDue(state: EventState): Payment[] {
  return FEATURES.flatMap((data) => paymentsDue(state, data));
}

/** What approving payments would send out now: the sum of the payments due. */
export function amountDueNow(state: EventState): number {
  return getPaymentsDue(state).reduce((sum, payment) => sum + payment.amount, 0);
}

/** The sinal can be paid once the supplier asks for it and the Wallet covers it. */
export function canPaySinal(state: EventState, id: string): boolean {
  return state.features[id].status === "Sinal needed" && walletBalance(state) >= getFeature(state, id).sinal;
}

/** What a deposit still needs to bring in so the Wallet covers the whole plan (0 once funded); withdrawals count. */
export function amountToFund(state: EventState): number {
  return Math.max(0, planTotal(state) - state.deposited + state.withdrawn);
}

export function getPaymentMode(state: EventState): PaymentMode | null {
  return state.paymentMode;
}

export function isFinalised(state: EventState): boolean {
  return state.finalised;
}

/** Everything Ana has taken back out of the Wallet. */
export function withdrawn(state: EventState): number {
  return state.withdrawn;
}

function paymentsDue(state: EventState, data: FeatureData): Payment[] {
  if (state.features[data.id].status !== "Ready") return [];
  return schedule(state, data).filter((p) => !p.paid && p.dueDate !== null && p.dueDate <= state.today);
}

function schedule(state: EventState, data: FeatureData): Payment[] {
  const chosen = chosenPackage(state, data);
  const sinal = sinalOf(chosen);
  const rows: Omit<Payment, "paid">[] = [];
  if (sinal > 0) rows.push({ featureId: data.id, label: "Sinal", dueDate: null, amount: sinal });

  let sinalLeft = sinal;
  for (const [label, dueDate, fullAmount] of ruleInstallments(chosen.paymentRule, chosen.price)) {
    const fromSinal = Math.min(sinalLeft, fullAmount);
    sinalLeft -= fromSinal;
    if (fullAmount > fromSinal) rows.push({ featureId: data.id, label, dueDate, amount: fullAmount - fromSinal });
  }

  // Payments go out whole and in order, so a row is paid once the running total is covered.
  let runningTotal = 0;
  return rows.map((row) => {
    runningTotal += row.amount;
    return { ...row, paid: state.features[data.id].paid >= runningTotal };
  });
}

function ruleInstallments(rule: PaymentRule, price: number): [Payment["label"], string, number][] {
  if (price === 0) return [];
  switch (rule) {
    case "Before":
      return [["Payment", PAYMENT_DATES.beforeParty, price]];
    case "At the start":
      return [["Payment", PAYMENT_DATES.partyDay, price]];
    case "After":
      return [["Payment", PAYMENT_DATES.dayAfter, price]];
    case "Split": {
      const firstHalf = Math.round(price * SPLIT_FIRST_SHARE);
      return [
        ["First half", PAYMENT_DATES.beforeParty, firstHalf],
        ["Second half", PAYMENT_DATES.dayAfter, price - firstHalf],
      ];
    }
  }
}

/** The prices Ana has committed to: every feature whose Standard contract is signed. */
export function committedTotal(state: EventState): number {
  return getFeatures(state)
    .filter((f) => f.contractSigned)
    .reduce((sum, f) => sum + f.price, 0);
}

/** What Ana still owes on signed contracts: their prices minus what has been paid. */
export function stillToPay(state: EventState): number {
  return committedTotal(state) - totalPaid(state);
}

/** Everything paid out of the Wallet to suppliers so far. */
export function totalPaid(state: EventState): number {
  return Object.values(state.features).reduce((sum, entry) => sum + entry.paid, 0);
}

/**
 * Supplier commission on what has been paid so far: each supplier's rate times what the Wallet has
 * paid it. Suppliers pay it out of their price, so nothing is added to Ana's plan or Wallet.
 */
export function commissionTotal(state: EventState): number {
  const total = FEATURES.reduce((sum, data) => sum + chosenSupplier(state, data).commissionRate * state.features[data.id].paid, 0);
  return Math.round(total);
}

/** What is in the Wallet now: deposits minus payments and withdrawals. */
export function walletBalance(state: EventState): number {
  return state.deposited - totalPaid(state) - state.withdrawn;
}

export type EventPhase = "Plan" | "Book" | "Pay" | "Run" | "Wrap up";
export const EVENT_PHASES: EventPhase[] = ["Plan", "Book", "Pay", "Run", "Wrap up"];
export type PhaseMarker = "done" | "now" | "later";

const NEXT_STEP_PHASE: Record<Exclude<NextStep, "All done">, EventPhase> = {
  "Review your Agent's draft": "Plan",
  "Review and sign all": "Book",
  "Waiting for suppliers": "Book",
  "Fund the Wallet": "Pay",
  "Pay sinais": "Pay",
  "Choose a Payment mode": "Pay",
  "Approve payments": "Pay",
  "The party is on": "Run",
  Finalise: "Wrap up",
  "Withdraw what's left": "Wrap up",
};

/** The Event phase a Next step belongs to, or null for All done. */
export function nextStepPhase(step: NextStep): EventPhase | null {
  return step === "All done" ? null : NEXT_STEP_PHASE[step];
}

/**
 * Each Event phase, marked done, now or later. The sidebar follows the Next step: its phase is
 * now, earlier phases are done, later ones later, so exactly one phase is now (none after All
 * done, when every phase is done). Under Ask me first a payment falling due brings back Approve
 * payments, so Pay is now again until Ana approves.
 */
export function eventPhases(state: EventState): { phase: EventPhase; marker: PhaseMarker }[] {
  const current = nextStepPhase(nextStep(state));
  const nowIndex = current === null ? EVENT_PHASES.length : EVENT_PHASES.indexOf(current);
  return EVENT_PHASES.map((phase, index) => ({
    phase,
    marker: index < nowIndex ? "done" : index === nowIndex ? "now" : "later",
  }));
}

export type NextStep =
  | "Review your Agent's draft"
  | "Review and sign all"
  | "Waiting for suppliers"
  | "Fund the Wallet"
  | "Pay sinais"
  | "Choose a Payment mode"
  | "Approve payments"
  | "The party is on"
  | "Finalise"
  | "Withdraw what's left"
  | "All done";

/** The draft is reviewed once Ana says it looks good, or once she requests a feature (signing means she reviewed it). */
export function isDraftReviewed(state: EventState): boolean {
  return state.draftReviewed || getFeatures(state).some((f) => f.contractSigned);
}

/**
 * The one action Bash suggests Ana does next: the first of these not done yet, in order. Approve
 * payments comes up only under Ask me first; Withdraw what's left only while money is left after
 * finalising (finalising pays everything, so the rest is hers).
 */
export function nextStep(state: EventState): NextStep {
  const statuses = getFeatures(state).map((f) => f.status);
  if (!isDraftReviewed(state)) return "Review your Agent's draft";
  if (statuses.includes("Not booked")) return "Review and sign all";
  if (statuses.includes("Awaiting confirmation")) return "Waiting for suppliers";
  if (amountToFund(state) > 0) return "Fund the Wallet";
  if (statuses.includes("Sinal needed")) return "Pay sinais";
  if (state.paymentMode === null) return "Choose a Payment mode";
  if (state.paymentMode === "Ask me first" && getPaymentsDue(state).length > 0) return "Approve payments";
  if (!state.finalised) return state.today > ACTIVE_EVENT.date ? "Finalise" : "The party is on";
  return walletBalance(state) > 0 ? "Withdraw what's left" : "All done";
}

/** The sinais suppliers ask for now: every Sinal needed feature's sinal, in reais. */
export function sinaisDue(state: EventState): number {
  return getFeatures(state).reduce((sum, f) => sum + (f.status === "Sinal needed" ? f.sinal : 0), 0);
}

/** What the Wallet lacks to pay every sinal due at once (0 when it covers them). */
export function sinaisShortfall(state: EventState): number {
  return Math.max(0, sinaisDue(state) - walletBalance(state));
}

/** The contracts Review and sign all would sign: every feature still Not booked, in the plan's order. */
export function contractsToSign(state: EventState): Feature[] {
  return getFeatures(state).filter((f) => f.status === "Not booked");
}

/** When the suppliers are expected to confirm: 14 March, or today once that day has passed. */
export function expectedConfirmation(state: EventState): string {
  return state.today > CONFIRMATION_DATE ? state.today : CONFIRMATION_DATE;
}

/** Done as soon as the sound supplier's smaller Package is the chosen one, however Ana got there. */
export function guardianTipStatus(state: EventState): GuardianTipStatus {
  if (state.features[GUARDIAN_TIP.featureId].packageId === GUARDIAN_TIP.packageId) return "Done";
  return state.guardianTipApplied ? "Applied" : "Open";
}

/** What the tip saves: the draft's sound Package price minus the smaller one's. */
export function guardianTipSaving(): number {
  const sound = featureData(GUARDIAN_TIP.featureId);
  return packageOf(sound, sound.draft.packageId).price - packageOf(sound, GUARDIAN_TIP.packageId).price;
}

/** How screens name a supplier and Package: the supplier, plus the Package where it sells more than one. */
export function choiceName(supplier: Supplier, chosen: Package): string {
  return supplier.packages.length > 1 ? `${supplier.name}, ${chosen.name}` : supplier.name;
}

/** Bash's Choice for a feature: the supplier and Package Bash's AI recommends, if it has one. */
export function bashsChoice(id: string): BashsChoice | undefined {
  return featureData(id).bashsChoice;
}

function featureData(id: string): FeatureData {
  const data = FEATURES.find((f) => f.id === id);
  if (!data) throw new Error(`Unknown feature: ${id}`);
  return data;
}

function chosenSupplier(state: EventState, data: FeatureData): Supplier {
  return data.suppliers.find((s) => s.id === state.features[data.id].supplierId)!;
}

function chosenPackage(state: EventState, data: FeatureData): Package {
  return packageOf(data, state.features[data.id].packageId);
}

function packageOf(data: FeatureData, packageId: string): Package {
  return data.suppliers.flatMap((s) => s.packages).find((p) => p.id === packageId)!;
}

function sinalOf(chosen: Package): number {
  return chosen.requiresSinal ? Math.round(chosen.price * SINAL_RATE) : 0;
}

function paymentStatus(state: EventState, data: FeatureData): PaymentStatus | null {
  if (data.includedWithVenue) return "Included";
  const { price } = chosenPackage(state, data);
  const { paid, status } = state.features[data.id];
  if (status === "Not booked") return null;
  if (price > 0 && paid >= price) return "Paid in full";
  return status === "Sinal needed" || paymentsDue(state, data).length > 0 ? "Payment due" : "Up to date";
}

function toFeature(state: EventState, data: FeatureData): Feature {
  const entry = state.features[data.id];
  const supplier = chosenSupplier(state, data);
  const chosen = chosenPackage(state, data);
  return {
    id: data.id,
    name: data.name,
    includedWithVenue: data.includedWithVenue,
    supplier,
    package: chosen,
    choiceName: choiceName(supplier, chosen),
    price: chosen.price,
    requiresSinal: chosen.requiresSinal,
    sinal: sinalOf(chosen),
    paymentRule: chosen.paymentRule,
    status: entry.status,
    contractSigned: !data.includedWithVenue && entry.status !== "Not booked",
    paymentStatus: paymentStatus(state, data),
  };
}
