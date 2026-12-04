// The event state (ADR 0002): Ana's event and its rules. Screens read from it; screens and
// the Tour change it only through the actions below. Each action takes a state and returns
// a new one, so the module is easy to test and to replay.

import { ACTIVE_EVENT, FEATURES, OPENING_DATE, SINAL_RATE, type FeatureData, type PaymentRule, type Supplier } from "../data";

export type FeatureStatus = "Not booked" | "Awaiting confirmation" | "Sinal needed" | "Ready";
export type PaymentStatus = "Payment due" | "Up to date" | "Paid in full";

interface FeatureEntry {
  supplierId: string;
  status: FeatureStatus;
}

export interface EventState {
  /** The Platform's "today", as YYYY-MM-DD. */
  today: string;
  features: Record<string, FeatureEntry>;
}

/** One Event feature as the screens see it. */
export interface Feature {
  id: string;
  name: string;
  includedWithVenue: boolean;
  supplier: Supplier;
  price: number;
  requiresSinal: boolean;
  /** The sinal amount in reais, 0 where none is required. */
  sinal: number;
  paymentRule: PaymentRule;
  status: FeatureStatus;
  /** Ana signed the Standard contract (on request). */
  contractSigned: boolean;
  paymentStatus: PaymentStatus;
}

/** The event as Ana's Agent prepared it: where the Demo and the Tour start. */
export function agentsDraft(): EventState {
  const features: Record<string, FeatureEntry> = {};
  for (const data of FEATURES) {
    features[data.id] = {
      supplierId: data.draftSupplierId,
      status: data.includedWithVenue ? "Ready" : "Not booked",
    };
  }
  return { today: OPENING_DATE, features };
}

// Actions. Each one skips anything already done (a feature already requested is not
// requested again), so the Tour script never fails after manual changes.

/** Ana requests the feature from its chosen supplier, signing the Standard contract. */
export function requestFeature(state: EventState, id: string): EventState {
  return moveFeature(state, id, "Not booked", "Awaiting confirmation");
}

/** The supplier confirms on the Platform, countersigning the contract. */
export function confirmFeature(state: EventState, id: string): EventState {
  const next = getFeature(state, id).requiresSinal ? "Sinal needed" : "Ready";
  return moveFeature(state, id, "Awaiting confirmation", next);
}

/** Ana pays the sinal, reserving the feature. Ticket 04 draws it from the Wallet. */
export function paySinal(state: EventState, id: string): EventState {
  return moveFeature(state, id, "Sinal needed", "Ready");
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

function featureData(id: string): FeatureData {
  const data = FEATURES.find((f) => f.id === id);
  if (!data) throw new Error(`Unknown feature: ${id}`);
  return data;
}

function toFeature(state: EventState, data: FeatureData): Feature {
  const entry = state.features[data.id];
  const supplier = data.options.find((s) => s.id === entry.supplierId)!;
  return {
    id: data.id,
    name: data.name,
    includedWithVenue: data.includedWithVenue,
    supplier,
    price: supplier.price,
    requiresSinal: supplier.requiresSinal,
    sinal: supplier.requiresSinal ? Math.round(supplier.price * SINAL_RATE) : 0,
    paymentRule: supplier.paymentRule,
    status: entry.status,
    contractSigned: !data.includedWithVenue && entry.status !== "Not booked",
    // Ticket 04 adds Payment rules, Payment modes and Paid in full.
    paymentStatus: entry.status === "Sinal needed" ? "Payment due" : "Up to date",
  };
}
