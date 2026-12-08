// The event state (ADR 0002): Ana's event and its rules. Screens read from it; screens and
// the Tour change it only through the actions below. Each action takes a state and returns
// a new one, so the module is easy to test and to replay.

import { addDays, formatDayMonth } from "../dates";
import { CATEGORIES, MARKETPLACE, includedWithVenue } from "../marketplace";
import {
  ACTIVE_EVENT,
  CONFIRMATION_DATE,
  DAYS_BEFORE_PARTY,
  DRAFT_FEATURES,
  GUARDIAN_TIP,
  MANDATE,
  OPENING_DATE,
  PARTY_NIGHT,
  RATINGS,
  SOUND_KEPT_COMMENT,
  SINAL_RATE,
  SPLIT_FIRST_SHARE,
  type BashsChoice,
  type Category,
  type CategoryId,
  type Package,
  type PaymentRule,
  type Supplier,
} from "../data";

export type FeatureStatus = "Not booked" | "Awaiting confirmation" | "Sinal needed" | "Ready";
export type PaymentStatus = "Payment due" | "Up to date" | "Paid in full" | "Included";
export type PaymentMode = "Automatic" | "Ask me first" | "Pay everything now";
export const PAYMENT_MODES: PaymentMode[] = ["Automatic", "Ask me first", "Pay everything now"];
/** Open: shown with Apply. Done: the smaller Package is picked (Apply picks it). Kept: Sound was requested with another Package. */
export type GuardianTipStatus = "Open" | "Done" | "Kept";

interface FeatureEntry {
  name: string;
  category: CategoryId;
  includedWithVenue: boolean;
  /** Ana added it from the Marketplace (not in the Agent's draft): removable while Not booked. */
  added: boolean;
  /** The chosen supplier and one of its Packages. */
  supplierId: string;
  packageId: string;
  status: FeatureStatus;
  /** What the Wallet has paid this supplier so far (sinal included), in reais. */
  paid: number;
  /**
   * Each payment made, in schedule order (payments go out whole and in order): the day it went out
   * (YYYY-MM-DD) and its place among every payment of the event, so notas are numbered as issued.
   */
  paidOn: { date: string; order: number }[];
  /** The day Ana signed the Standard contract (on request), YYYY-MM-DD; null until then. */
  signedOn: string | null;
  /** Who signed it: Ana's agent via the Mandate (within its spending limit) or Ana herself; null until signed. */
  signedVia: SignedVia | null;
  /** The day the supplier countersigned it (on confirming), YYYY-MM-DD; null until then. */
  countersignedOn: string | null;
}

/** Ana's agent signs via the Mandate within its spending limit; over it, Ana signs herself. */
export type SignedVia = "Mandate" | "Ana";

export interface EventState {
  /** The Platform's "today", as YYYY-MM-DD. */
  today: string;
  /** Every Event feature, by id, in display order (added features come last). */
  features: Record<string, FeatureEntry>;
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
  category: CategoryId;
  includedWithVenue: boolean;
  /** Added from the Marketplace, not part of the Agent's draft. */
  added: boolean;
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
  /** The day Ana signed it (YYYY-MM-DD), null until she does and for Included with venue features. */
  signedOn: string | null;
  /** Signed by Ana's agent via the Mandate, or by Ana herself over its limit; null until signed. */
  signedVia: SignedVia | null;
  /** The day the supplier countersigned it on confirming, null until then. */
  countersignedOn: string | null;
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
  /** The day it went out (YYYY-MM-DD), null while unpaid. */
  paidOn: string | null;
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
  for (const draft of DRAFT_FEATURES) {
    const { name, category, includedWithVenue, packageId } = draft;
    features[draft.id] = {
      name,
      category,
      includedWithVenue,
      added: false,
      supplierId: supplierOf(category, includedWithVenue, packageId).id,
      packageId,
      status: includedWithVenue ? "Ready" : "Not booked",
      paid: 0,
      paidOn: [],
      signedOn: null,
      signedVia: null,
      countersignedOn: null,
    };
  }
  return { today: OPENING_DATE, features, deposited: 0, withdrawn: 0, paymentMode: null, finalised: false, draftReviewed: false };
}

// Actions. Each one skips anything already done (a feature already requested is not
// requested again), so the Tour script never fails after manual changes.

/**
 * Ana picks a supplier and one of its Packages for a feature in its marketplace; it replaces the
 * previous choice everywhere. A Package id names its supplier. Only while the feature is Not
 * booked: once requested, the contract is signed and changing it would mean cancelling (not modelled).
 */
export function choosePackage(state: EventState, id: string, packageId: string): EventState {
  const entry = entryOf(state, id);
  const supplier = supplierOf(entry.category, false, packageId);
  if (!canChoose(state, id) || entry.packageId === packageId) return state;
  return { ...state, features: { ...state.features, [id]: { ...entry, supplierId: supplier.id, packageId } } };
}

/** The choice can change only while the feature is Not booked (and not Included with venue). */
export function canChoose(state: EventState, id: string): boolean {
  const entry = entryOf(state, id);
  return !entry.includedWithVenue && entry.status === "Not booked";
}

/**
 * "Add to event" in the Marketplace: a new Event feature, Not booked, with the chosen supplier and
 * Package. It takes its category's name, numbered when the event already has one ("DJ 3", "Bar 2").
 * Not once the event is finalised.
 */
export function addFeature(state: EventState, packageId: string): EventState {
  if (state.finalised) return state;
  const supplier = MARKETPLACE.find((s) => s.packages.some((p) => p.id === packageId));
  if (!supplier) throw new Error(`Unknown Package: ${packageId}`);
  const category = categoryOf(supplier.category);
  // The lowest number free as both an id and a name, so "DJ 3" is always dj-3, even after removals.
  const names = new Set(Object.values(state.features).map((f) => f.name));
  const nameFor = (n: number) => (n === 1 ? category.featureName : `${category.featureName} ${n}`);
  let n = 1;
  while (state.features[`${category.id}-${n}`] || names.has(nameFor(n))) n++;
  const name = nameFor(n);
  const entry: FeatureEntry = {
    name,
    category: category.id,
    includedWithVenue: false,
    added: true,
    supplierId: supplier.id,
    packageId,
    status: "Not booked",
    paid: 0,
    paidOn: [],
    signedOn: null,
    signedVia: null,
    countersignedOn: null,
  };
  return { ...state, features: { ...state.features, [`${category.id}-${n}`]: entry } };
}

/** A feature Ana added can be removed while it is Not booked; the Agent's draft features stay. */
export function canRemove(state: EventState, id: string): boolean {
  const entry = entryOf(state, id);
  return entry.added && entry.status === "Not booked";
}

/** Takes an added, Not booked feature out of the event. */
export function removeFeature(state: EventState, id: string): EventState {
  if (!canRemove(state, id)) return state;
  const features = { ...state.features };
  delete features[id];
  return { ...state, features };
}

/**
 * Ana presses Apply on the Guardian's tip: the sound supplier's smaller Package becomes the chosen
 * one, as long as Sound can still be chosen (not yet requested).
 */
export function applyGuardianTip(state: EventState): EventState {
  if (!canChoose(state, GUARDIAN_TIP.featureId)) return state;
  return choosePackage(state, GUARDIAN_TIP.featureId, GUARDIAN_TIP.packageId);
}

/** Ana tells Bash her Agent's draft looks good: it ends "Review your Agent's draft". */
export function looksGood(state: EventState): EventState {
  if (state.draftReviewed) return state;
  return { ...state, draftReviewed: true };
}

/** Ana requests the feature from its chosen supplier, signing the Standard contract. */
export function requestFeature(state: EventState, id: string): EventState {
  return sign(state, id, signerFor(state, [getFeature(state, id)]));
}

/** Who signs these contracts: Ana's agent via the Mandate while they stay within its limit, else Ana herself. */
function signerFor(state: EventState, toSign: Feature[]): SignedVia {
  return overMandateLimit(state, toSign) > 0 ? "Ana" : "Mandate";
}

/** Signs a Not booked feature's Standard contract today, requesting it from its supplier. */
function sign(state: EventState, id: string, signedVia: SignedVia): EventState {
  const next = moveFeature(state, id, "Not booked", "Awaiting confirmation");
  return next === state ? state : stamp(next, id, { signedOn: state.today, signedVia });
}

/**
 * Review and sign all: Ana signs, in one go, the Standard contract of every feature still Not booked
 * (her Agent prepared them; the summary lists them), requesting each one from its supplier.
 */
export function reviewAndSignAll(state: EventState): EventState {
  const toSign = contractsToSign(state);
  // One signature for all of them: over the Mandate's limit together, Ana signs every one herself.
  const signedVia = signerFor(state, toSign);
  return toSign.reduce((next, f) => sign(next, f.id, signedVia), state);
}

/** The supplier confirms on the Platform, countersigning the contract. */
export function confirmFeature(state: EventState, id: string): EventState {
  const next = getFeature(state, id).requiresSinal ? "Sinal needed" : "Ready";
  const moved = moveFeature(state, id, "Awaiting confirmation", next);
  if (moved === state) return state;
  return applyPaymentMode(stamp(moved, id, { countersignedOn: state.today }));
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
  const sinalNeeded = featureIds(state).filter((id) => state.features[id].status === "Sinal needed");
  return applyPaymentMode(sinalNeeded.reduce(paySinalFromWallet, state));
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
 * final payments, whatever the Payment mode. Only once the event is ready. The action itself jumps
 * to the day after (the Tour's step 13 runs it from party night); the screens offer it only when
 * `canFinalise` says the party is over.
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
      const ready = featureIds(state).filter((id) => state.features[id].status === "Ready");
      const unpaid = ready.flatMap((id) => schedule(state, id)).filter((p) => !p.paid);
      return unpaid.reduce(payFromWallet, state);
    }
    case "Ask me first":
    case null:
      return state;
  }
}

/**
 * One dated payment from the schedule, if the Wallet covers it and it is the feature's next one:
 * payments go out in order, so a later one never jumps one the Wallet could not cover.
 */
function payFromWallet(state: EventState, payment: Payment): EventState {
  if (walletBalance(state) < payment.amount) return state;
  const next = nextPayment(state, payment.featureId);
  if (next?.label !== payment.label || next.dueDate !== payment.dueDate) return state;
  return pay(state, payment.featureId, payment.amount);
}

function paySinalFromWallet(state: EventState, id: string): EventState {
  if (!canPaySinal(state, id)) return state;
  return moveFeature(pay(state, id, getFeature(state, id).sinal), id, "Sinal needed", "Ready");
}

/** Money out of the Wallet to a feature's supplier. */
function pay(state: EventState, id: string, amount: number): EventState {
  const entry = state.features[id];
  const order = Object.values(state.features).reduce((count, f) => count + f.paidOn.length, 0);
  const paidOn = [...entry.paidOn, { date: state.today, order }];
  return { ...state, features: { ...state.features, [id]: { ...entry, paid: entry.paid + amount, paidOn } } };
}

function moveFeature(state: EventState, id: string, from: FeatureStatus, to: FeatureStatus): EventState {
  const entry = entryOf(state, id);
  if (entry.status !== from) return state;
  return { ...state, features: { ...state.features, [id]: { ...entry, status: to } } };
}

/** Records the day a signature happened on a feature's contract. */
function stamp(state: EventState, id: string, signature: Partial<Pick<FeatureEntry, "signedOn" | "signedVia" | "countersignedOn">>): EventState {
  return { ...state, features: { ...state.features, [id]: { ...state.features[id], ...signature } } };
}

// Reads.

export function getFeatures(state: EventState): Feature[] {
  return featureIds(state).map((id) => toFeature(state, id));
}

export function getFeature(state: EventState, id: string): Feature {
  entryOf(state, id); // throws on an unknown feature
  return toFeature(state, id);
}

export function getToday(state: EventState): string {
  return state.today;
}

/**
 * Where the time jump to the party stops: under Ask me first, each day after today, up to the party
 * day, on which a payment falls due for Ana to approve (14 April and the morning of 21 April). None
 * under the other modes, which pay on their own.
 */
export function timeJumpStops(state: EventState): string[] {
  if (state.paymentMode !== "Ask me first") return [];
  const dates = featureIds(state)
    .filter((id) => state.features[id].status === "Ready")
    .flatMap((id) => schedule(state, id))
    .filter((p) => !p.paid && p.dueDate !== null && p.dueDate > state.today && p.dueDate <= PAYMENT_DATES.partyDay)
    .map((p) => p.dueDate as string);
  return [...new Set(dates)].sort();
}

/**
 * The Demo control's "Party day" jump makes sense only once something is booked (a contract requested,
 * beyond what is Included with venue): never a party with nothing planned (critique F12).
 */
export function canJumpToPartyDay(state: EventState): boolean {
  return featureIds(state).some((id) => !state.features[id].includedWithVenue && state.features[id].status !== "Not booked");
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

/** Ana can finalise once the party is over (from the day after) and every feature is Ready, until she has. */
export function canFinalise(state: EventState): boolean {
  return !state.finalised && isEventReady(state) && state.today > ACTIVE_EVENT.date;
}

/** Where the event is in time: before party day, the party night, or after it (finalising moves past it too). */
export type PartyMoment = "before" | "night" | "after";

export function partyMoment(state: EventState): PartyMoment {
  if (state.finalised || state.today > ACTIVE_EVENT.date) return "after";
  return state.today === ACTIVE_EVENT.date ? "night" : "before";
}

/** What Finalise sends: everything still owed on signed contracts, and how many suppliers it goes to. */
export function finalPayments(state: EventState): { amount: number; suppliers: number } {
  const suppliers = getFeatures(state).filter((f) => getPayments(state, f.id).some((p) => !p.paid)).length;
  return { amount: stillToPay(state), suppliers };
}

/**
 * How far signing these contracts (by default every one still to sign) would take the signed total
 * over the Mandate's spending limit, in reais: 0 when the Agent may sign them via the Mandate.
 */
export function overMandateLimit(state: EventState, toSign: Feature[] = contractsToSign(state)): number {
  const after = committedTotal(state) + toSign.reduce((sum, f) => sum + f.price, 0);
  return Math.max(0, after - MANDATE.spendingLimit);
}

/**
 * Ana's ratings of her suppliers, once the event is finalised. The sound comment follows the
 * Guardian's tip: it praises the smaller system only when Ana took it.
 */
export function ratings(state: EventState): { featureId: string; stars: number; comment: string }[] {
  if (!state.finalised) return [];
  const took = guardianTipStatus(state) === "Done";
  return RATINGS.map((r) =>
    r.featureId === GUARDIAN_TIP.featureId ? { ...r, comment: took ? r.comment : SOUND_KEPT_COMMENT } : r,
  );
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
 * The party in numbers, for the Tour's closing card: read from the event state, so they match
 * Financials. `came` is who checked in on the night; `venueExtra` is what the chosen venue costs over
 * the Agent's pick (0 or less when it costs no more), so an over-budget plan can name its cause.
 */
export function partyInNumbers(state: EventState): { came: number; suppliersPaid: number; under: number; ratings: number; venueExtra: number } {
  const venue = (s: EventState) => getFeatures(s).find((f) => f.category === "venue")?.price ?? 0;
  return {
    came: PARTY_NIGHT.checkedIn,
    suppliersPaid: getFeatures(state).filter((f) => f.paymentStatus === "Paid in full").length,
    under: budgetGap(state),
    ratings: ratings(state).length,
    venueExtra: venue(state) - venue(agentsDraft()),
  };
}

/**
 * A feature's payments, from its Package's Payment rule: the sinal first (where required),
 * which counts toward the first payment, then the payments by due date. Paid ones are marked.
 */
export function getPayments(state: EventState, id: string): Payment[] {
  entryOf(state, id); // throws on an unknown feature
  return schedule(state, id);
}

/**
 * Every unpaid payment of a Ready feature whose due date has come. Sinals are not listed: Ana
 * pays each one herself (Sinal needed), and features not confirmed yet owe nothing.
 */
export function getPaymentsDue(state: EventState): Payment[] {
  return featureIds(state).flatMap((id) => paymentsDue(state, id));
}

/** What approving payments would send out now: the sum of the payments due. */
export function amountDueNow(state: EventState): number {
  return getPaymentsDue(state).reduce((sum, payment) => sum + payment.amount, 0);
}

/**
 * One payment's own state, for the Wallet's expanded rows. It always agrees with the feature's
 * Payment status: an unpaid sinal the supplier asks for is Due now, never Scheduled.
 */
export type PaymentState = "Paid" | "Due now" | "Scheduled" | "On confirming" | "Once signed";

export function paymentState(state: EventState, payment: Payment): PaymentState {
  if (payment.paid) return "Paid";
  const { status } = state.features[payment.featureId];
  if (status === "Not booked") return "Once signed";
  if (payment.label === "Sinal") return status === "Sinal needed" ? "Due now" : "On confirming";
  const due = paymentsDue(state, payment.featureId).some((p) => p.label === payment.label);
  return due ? "Due now" : "Scheduled";
}

/** A feature's first unpaid payment; null once all are paid, and for features included with the venue. */
export function nextPayment(state: EventState, id: string): Payment | null {
  return getPayments(state, id).find((p) => !p.paid) ?? null;
}

/**
 * What a deposit to fund the Wallet covers: the plan total split by when its payments go out
 * (sinais at booking, then each Payment rule date), what is already in the Wallet (deposits minus
 * withdrawals), and what Ana deposits now (`amountToFund`).
 */
export function fundingBreakdown(state: EventState): {
  sinais: number;
  beforeParty: number;
  partyDay: number;
  dayAfter: number;
  alreadyIn: number;
  toDeposit: number;
} {
  const all = featureIds(state).flatMap((id) => schedule(state, id));
  const sum = (match: (p: Payment) => boolean) => all.filter(match).reduce((total, p) => total + p.amount, 0);
  const toDeposit = amountToFund(state);
  return {
    sinais: sum((p) => p.dueDate === null),
    beforeParty: sum((p) => p.dueDate === PAYMENT_DATES.beforeParty),
    partyDay: sum((p) => p.dueDate === PAYMENT_DATES.partyDay),
    dayAfter: sum((p) => p.dueDate === PAYMENT_DATES.dayAfter),
    alreadyIn: planTotal(state) - toDeposit,
    toDeposit,
  };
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

function paymentsDue(state: EventState, id: string): Payment[] {
  if (state.features[id].status !== "Ready") return [];
  return schedule(state, id).filter((p) => !p.paid && p.dueDate !== null && p.dueDate <= state.today);
}

function schedule(state: EventState, id: string): Payment[] {
  const chosen = chosenPackage(state, id);
  const sinal = sinalOf(chosen);
  const rows: Omit<Payment, "paid" | "paidOn">[] = [];
  if (sinal > 0) rows.push({ featureId: id, label: "Sinal", dueDate: null, amount: sinal });

  let sinalLeft = sinal;
  for (const [label, dueDate, fullAmount] of ruleInstallments(chosen.paymentRule, chosen.price)) {
    const fromSinal = Math.min(sinalLeft, fullAmount);
    sinalLeft -= fromSinal;
    if (fullAmount > fromSinal) rows.push({ featureId: id, label, dueDate, amount: fullAmount - fromSinal });
  }

  // Payments go out whole and in order, so a row is paid once the running total is covered.
  let runningTotal = 0;
  const { paid, paidOn } = state.features[id];
  return rows.map((row, index) => {
    runningTotal += row.amount;
    const isPaid = paid >= runningTotal;
    return { ...row, paid: isPaid, paidOn: isPaid ? (paidOn[index]?.date ?? null) : null };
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
  const total = featureIds(state).reduce((sum, id) => sum + chosenSupplier(state, id).commissionRate * state.features[id].paid, 0);
  return Math.round(total);
}

/** One category's line in Financials: its budget, what it costs now and what has been paid. */
export interface CategorySpend {
  category: CategoryId;
  /** The category's feature name ("DJ", "Venue"), shared by every feature in it. */
  name: string;
  /** What the Agent's draft priced the category at; 0 for a category Ana added. */
  budget: number;
  /** The current choices' prices. */
  cost: number;
  paid: number;
}

/**
 * Budget against cost by category. The Agent's draft split the budget: each category's budget is
 * what the draft priced it at, and what the draft left of the budget is not allocated. Features of
 * one category share a line; what is included with the venue has no line.
 */
export function budgetByCategory(state: EventState): { categories: CategorySpend[]; notAllocated: number } {
  const draft = agentsDraft();
  const lines = new Map<CategoryId, CategorySpend>();
  const line = (category: CategoryId) => {
    if (!lines.has(category)) lines.set(category, { category, name: categoryOf(category).featureName, budget: 0, cost: 0, paid: 0 });
    return lines.get(category)!;
  };
  for (const f of getFeatures(draft)) if (f.price > 0) line(f.category).budget += f.price;
  for (const f of getFeatures(state)) {
    if (f.price === 0) continue;
    line(f.category).cost += f.price;
    line(f.category).paid += state.features[f.id].paid;
  }
  return { categories: [...lines.values()], notAllocated: ACTIVE_EVENT.budget - planTotal(draft) };
}

/** One nota fiscal: the supplier issues it for one payment made from the Wallet. */
export interface NotaFiscal {
  number: string;
  /** The day the payment went out (YYYY-MM-DD). */
  date: string;
  featureId: string;
  feature: string;
  supplier: string;
  payment: Payment["label"];
  amount: number;
}

/**
 * The notas fiscais: one per payment made, newest first. Numbered in the order the payments went
 * out, so a nota keeps its number as later ones arrive.
 */
export function notasFiscais(state: EventState): NotaFiscal[] {
  const issued = featureIds(state)
    .flatMap((id) => schedule(state, id).filter((p) => p.paid).map((payment, index) => ({ payment, order: state.features[id].paidOn[index].order })))
    .sort((a, b) => a.order - b.order);
  const notas = issued.map(({ payment }, index): NotaFiscal => {
    const feature = getFeature(state, payment.featureId);
    return {
      number: String(FIRST_NOTA_NUMBER + index).padStart(6, "0"),
      date: payment.paidOn ?? state.today,
      featureId: feature.id,
      feature: feature.name,
      supplier: feature.supplier.name,
      payment: payment.label,
      amount: payment.amount,
    };
  });
  return notas.reverse();
}

/**
 * The rows of "Export for your accountant": a header, then one row per payment made, oldest
 * first, with plain amounts (no R$, two decimals) so a spreadsheet reads them as numbers.
 */
export function accountantExport(state: EventState): string[][] {
  const header = ["Date", "Nota fiscal", "Supplier", "Feature", "Payment", "Amount (R$)"];
  const rows = [...notasFiscais(state)]
    .reverse()
    .map((n) => [n.date, n.number, n.supplier, n.feature, n.payment, n.amount.toFixed(2)]);
  return [header, ...rows];
}

/** The demo's first nota number: a few hundred in, as if the suppliers' series had started before. */
const FIRST_NOTA_NUMBER = 4_101;

/** What is in the Wallet now: deposits minus payments and withdrawals. */
export function walletBalance(state: EventState): number {
  return state.deposited - totalPaid(state) - state.withdrawn;
}

/** Money in the Wallet that signed contracts still need, up to the balance: what the suppliers can count on. */
export function heldForSuppliers(state: EventState): number {
  return Math.min(walletBalance(state), stillToPay(state));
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

/** Who supplies the venue: features Included with venue come under its contract. */
export function venueName(state: EventState): string {
  return getFeatures(state).find((f) => f.category === "venue")?.supplier.name ?? "the venue";
}

/**
 * Done as soon as the sound supplier's smaller Package is the chosen one, however Ana got there;
 * Kept once Sound is requested with any other Package (Ana kept what she had).
 */
export function guardianTipStatus(state: EventState): GuardianTipStatus {
  if (state.features[GUARDIAN_TIP.featureId].packageId === GUARDIAN_TIP.packageId) return "Done";
  // Sound is requested with another Package: the choice is locked, so the tip can no longer apply.
  const sound = state.features[GUARDIAN_TIP.featureId];
  if (!sound.includedWithVenue && sound.status !== "Not booked") return "Kept";
  return "Open";
}

/** What the tip saves: the draft's sound Package price minus the smaller one's. */
export function guardianTipSaving(): number {
  const draft = DRAFT_FEATURES.find((f) => f.id === GUARDIAN_TIP.featureId)!;
  return packageById(draft.packageId).price - packageById(GUARDIAN_TIP.packageId).price;
}

/** What the tip suggests, named as screens do ("Onda Sonora, Small system"), for the sign-all note. */
export function guardianTipOffer(): { name: string; package: string; saving: number } {
  const pack = packageById(GUARDIAN_TIP.packageId);
  const supplier = supplierOf(GUARDIAN_TIP.featureId as CategoryId, false, GUARDIAN_TIP.packageId);
  return { name: supplier.name, package: pack.name, saving: guardianTipSaving() };
}

/** How screens name a supplier and Package: the supplier, plus the Package where it sells more than one. */
export function choiceName(supplier: Supplier, chosen: Package): string {
  return supplier.packages.length > 1 ? `${supplier.name}, ${chosen.name}` : supplier.name;
}

// The Marketplace.

/** Every Marketplace category with how many venues or suppliers it lists. */
export function marketplaceCategories(): { category: Category; supplierCount: number }[] {
  return CATEGORIES.map((category) => ({ category, supplierCount: allSuppliers(category.id).length }));
}

/** Every venue or supplier in a category ("Show all"). */
export function allSuppliers(category: CategoryId): Supplier[] {
  return MARKETPLACE.filter((s) => s.category === category);
}

/**
 * The suppliers in a category that fit Ana's event: free on its date, working in its area, and with
 * at least one Package for its guests (a venue: room for them all).
 */
export function suppliersThatFit(category: CategoryId): Supplier[] {
  return allSuppliers(category).filter((s) => fittingPackages(s).length > 0);
}

/** What the event already has in a category: its features there, in the plan's order. */
export function featuresInCategory(state: EventState, category: CategoryId): Feature[] {
  return getFeatures(state).filter((f) => f.category === category);
}

/**
 * Bash's Choice for a feature: of the Packages that fit the event, the best rated, then the
 * cheapest. When the event has several features in one category (DJ 1, DJ 2), each later one gets
 * the best Package from a supplier not already recommended for an earlier one. None for Included
 * with venue features.
 */
export function bashsChoice(state: EventState, id: string): BashsChoice | undefined {
  const entry = entryOf(state, id);
  if (entry.includedWithVenue) return undefined;
  const siblings = bookableIds(state).filter((other) => state.features[other].category === entry.category);
  return choicesFor(entry.category)[siblings.indexOf(id)];
}

/** Bash's Choice for a feature Ana would add from a category: the next one after those already in the event. */
export function bashsChoiceToAdd(state: EventState, category: CategoryId): BashsChoice | undefined {
  const count = bookableIds(state).filter((id) => state.features[id].category === category).length;
  return choicesFor(category)[count];
}

/**
 * Bash's Choice as a Marketplace category shows it: for the feature Choose would replace (`targetId`); else for one
 * Add to event would add; else, when nothing there can change or be added (a booked venue), the existing feature's
 * own, so the tag never moves to the visitor's pick (critique 4c F2).
 */
export function bashsChoiceInCategory(state: EventState, category: CategoryId, targetId: string | undefined): BashsChoice | undefined {
  if (targetId) return bashsChoice(state, targetId);
  if (canAddFeature(state, category)) return bashsChoiceToAdd(state, category);
  const existing = featuresInCategory(state, category).find((f) => !f.includedWithVenue);
  return existing && bashsChoice(state, existing.id);
}

/** The venues Ana's agent shortlisted: the first 3 of Bash's Choice ranking for venues, best first. */
export function venueShortlist(): Supplier[] {
  return choicesFor("venue")
    .slice(0, 3)
    .map((choice) => allSuppliers("venue").find((s) => s.id === choice.supplierId)!);
}

/** Bash's Choice for the 1st, 2nd, ... feature in a category: one per supplier, best first. */
function choicesFor(category: CategoryId): BashsChoice[] {
  const fitting = suppliersThatFit(category);
  const ranked = fitting
    .flatMap((supplier) => fittingPackages(supplier).map((pkg) => ({ supplier, pkg })))
    .sort((a, b) => b.pkg.rating - a.pkg.rating || a.pkg.price - b.pkg.price);
  const choices: BashsChoice[] = [];
  const taken = new Set<string>();
  for (const { supplier, pkg } of ranked) {
    if (taken.has(supplier.id)) continue;
    taken.add(supplier.id);
    const fit = `fit ${ACTIVE_EVENT.guests} guests on ${formatDayMonth(ACTIVE_EVENT.date)} in the ${ACTIVE_EVENT.area}`;
    // A supplier with several Packages is rated per Package: say whose rating it is (critique F9).
    const rated =
      supplier.packages.length > 1 ? `Its ${pkg.name} is rated ${pkg.rating.toFixed(1)}` : `Rated ${pkg.rating.toFixed(1)}`;
    choices.push({
      supplierId: supplier.id,
      packageId: pkg.id,
      match: Math.round(pkg.rating * 20),
      reason:
        choices.length === 0
          ? `${rated}, the best of the ${fitting.length} that ${fit}.`
          : `${rated}, the best of those that ${fit} and are not already recommended for your plan.`,
    });
  }
  return choices;
}

function fittingPackages(supplier: Supplier): Package[] {
  if (supplier.bookedDates.includes(ACTIVE_EVENT.date) || !supplier.areas.includes(ACTIVE_EVENT.area)) return [];
  return supplier.packages.filter((p) => p.maxGuests === undefined || p.maxGuests >= ACTIVE_EVENT.guests);
}

/**
 * Why a supplier (or one of its Packages) does not fit Ana's event, in a short phrase for "Show all",
 * or null when it fits.
 */
export function fitProblem(supplier: Supplier, pkg?: Package): string | null {
  if (supplier.bookedDates.includes(ACTIVE_EVENT.date)) return `Booked on ${formatDayMonth(ACTIVE_EVENT.date)}`;
  if (!supplier.areas.includes(ACTIVE_EVENT.area)) return `Does not work in the ${ACTIVE_EVENT.area}`;
  const fits = pkg ? fittingPackages(supplier).includes(pkg) : fittingPackages(supplier).length > 0;
  return fits ? null : `Too small for ${ACTIVE_EVENT.guests} guests`;
}

/**
 * The feature a Marketplace "Choose" replaces in a category: the one the visitor came from (an Event
 * feature's supplier link) when it can still be chosen, else the first in the category that can.
 * None when the event has no such feature there (then the page offers only "Add to event").
 */
export function featureToChange(state: EventState, category: CategoryId, fromFeatureId?: string): string | undefined {
  const changeable = featuresInCategory(state, category).filter((f) => canChoose(state, f.id));
  return (changeable.find((f) => f.id === fromFeatureId) ?? changeable[0])?.id;
}

/** Whether "Add to event" is offered in a category: not once finalised, and an event has one venue. */
export function canAddFeature(state: EventState, category: CategoryId): boolean {
  return !state.finalised && category !== "venue";
}

function categoryOf(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id)!;
}

function featureIds(state: EventState): string[] {
  return Object.keys(state.features);
}

function bookableIds(state: EventState): string[] {
  return featureIds(state).filter((id) => !state.features[id].includedWithVenue);
}

function entryOf(state: EventState, id: string): FeatureEntry {
  const entry = state.features[id];
  if (!entry) throw new Error(`Unknown feature: ${id}`);
  return entry;
}

/** The supplier selling a Package, which must be in the feature's category. */
function supplierOf(category: CategoryId, included: boolean, packageId: string): Supplier {
  const supplier = included
    ? includedWithVenue(category)
    : MARKETPLACE.find((s) => s.category === category && s.packages.some((p) => p.id === packageId));
  if (!supplier || !supplier.packages.some((p) => p.id === packageId)) throw new Error(`Unknown Package for ${category}: ${packageId}`);
  return supplier;
}

function packageById(packageId: string): Package {
  return MARKETPLACE.flatMap((s) => s.packages).find((p) => p.id === packageId)!;
}

function chosenSupplier(state: EventState, id: string): Supplier {
  const entry = state.features[id];
  return supplierOf(entry.category, entry.includedWithVenue, entry.packageId);
}

function chosenPackage(state: EventState, id: string): Package {
  return chosenSupplier(state, id).packages.find((p) => p.id === state.features[id].packageId)!;
}

function sinalOf(chosen: Package): number {
  return chosen.requiresSinal ? Math.round(chosen.price * SINAL_RATE) : 0;
}

function paymentStatus(state: EventState, id: string): PaymentStatus | null {
  const { paid, status, includedWithVenue: included } = state.features[id];
  if (included) return "Included";
  const { price } = chosenPackage(state, id);
  if (status === "Not booked") return null;
  if (price > 0 && paid >= price) return "Paid in full";
  return status === "Sinal needed" || paymentsDue(state, id).length > 0 ? "Payment due" : "Up to date";
}

function toFeature(state: EventState, id: string): Feature {
  const entry = state.features[id];
  const supplier = chosenSupplier(state, id);
  const chosen = chosenPackage(state, id);
  return {
    id,
    name: entry.name,
    category: entry.category,
    includedWithVenue: entry.includedWithVenue,
    added: entry.added,
    supplier,
    package: chosen,
    choiceName: choiceName(supplier, chosen),
    price: chosen.price,
    requiresSinal: chosen.requiresSinal,
    sinal: sinalOf(chosen),
    paymentRule: chosen.paymentRule,
    status: entry.status,
    contractSigned: entry.signedOn !== null,
    signedOn: entry.signedOn,
    signedVia: entry.signedVia,
    countersignedOn: entry.countersignedOn,
    paymentStatus: paymentStatus(state, id),
  };
}
