// The Agents screen's timeline (ticket 32): what Ana's agent did to draft the event, then what it signed
// for her via the Mandate. The draft entries are read from the catalogue and the Agent's draft, so their
// numbers always match the Marketplace; only the signed entries read the event state.

import { ACTIVE_EVENT, MANDATE, OPENING_DATE } from "./data";
import { addDays, formatDayMonth } from "./dates";
import {
  agentsDraft,
  allSuppliers,
  bashsChoice,
  getFeatures,
  planTotal,
  suppliersThatFit,
  venueShortlist,
  type EventState,
  type SignedVia,
} from "./event-state/eventState";
import { formatMoney } from "./format";

export type AgentStep =
  | "brief"
  | "search"
  | "shortlist"
  | "pick"
  | "included"
  | "draft"
  | "dates"
  | "handover"
  | "signed"
  | "you-signed";

export interface AgentTimelineEntry {
  /** YYYY-MM-DD */
  date: string;
  step: AgentStep;
  /** "signed" entries are read from the event state; the rest are the draft's, always the same. */
  text: string;
}

/** What Ana's agent did, oldest first: the draft (always the same), then each day it signed contracts. */
export function agentTimeline(state: EventState): AgentTimelineEntry[] {
  return [...draftEntries(), ...signedEntries(state)];
}

function draftEntries(): AgentTimelineEntry[] {
  const draft = agentsDraft();
  const features = getFeatures(draft);
  const venue = features.find((f) => f.id === "venue")!;
  const partyDay = formatDayMonth(ACTIVE_EVENT.date);
  const day = (n: number) => addDays(MANDATE.grantedOn, n);

  const venueFit = suppliersThatFit("venue").length;
  const shortlist = venueShortlist().map((s) => s.name);

  const bookable = features.filter((f) => !f.includedWithVenue && f.category !== "venue");
  const categories = [...new Set(bookable.map((f) => f.category))];
  const searched = categories.reduce((n, c) => n + allSuppliers(c).length, 0);
  const exceptions = bookable
    .filter((f) => bashsChoice(draft, f.id)?.packageId !== f.package.id)
    .map((f) => `${f.name}: ${f.supplier.name}'s ${f.package.name}, to play safe on size`);
  const choice = exceptions.length ? `took Bash's Choice in each, except ${list(exceptions)}` : "took Bash's Choice in each";

  const included = features.filter((f) => f.includedWithVenue).map((f) => f.name);
  const total = planTotal(draft);
  const gap = ACTIVE_EVENT.budget - total;

  return [
    {
      date: day(0),
      step: "brief",
      text: `Took your brief and the Mandate: ${ACTIVE_EVENT.name}, ${ACTIVE_EVENT.guests} guests on ${partyDay} in ${ACTIVE_EVENT.place}, up to ${formatMoney(MANDATE.spendingLimit)}.`,
    },
    {
      date: day(0),
      step: "search",
      text: `Searched ${allSuppliers("venue").length} venues: ${venueFit} are free on ${partyDay}, hold ${ACTIVE_EVENT.guests} guests and are in the ${ACTIVE_EVENT.area}.`,
    },
    {
      date: day(1),
      step: "shortlist",
      text: `Shortlisted 3: ${list(shortlist)}. ${venue.supplier.name} is Bash's Choice, so it went into the draft.`,
    },
    {
      date: day(1),
      step: "pick",
      text: `Searched ${searched} suppliers in ${categories.length} categories for the rest and ${choice}.`,
    },
    ...(included.length
      ? [{ date: day(2), step: "included" as const, text: `Found ${list(included)} included with ${venue.supplier.name}.` }]
      : []),
    {
      date: day(2),
      step: "draft",
      text: `Drafted ${features.length} Event features for ${formatMoney(total)}, ${formatMoney(Math.abs(gap))} ${gap >= 0 ? "under" : "over"} your budget.`,
    },
    {
      date: day(3),
      step: "dates",
      text: `Asked every supplier if ${partyDay} is free and held no dates: nothing is booked until you approve.`,
    },
    { date: OPENING_DATE, step: "handover", text: "Handed you the Agent's draft to review: the choice of venue is yours." },
  ];
}

/**
 * One entry per day and signer: what the Agent signed via the Mandate, and what Ana signed herself
 * because it went over the Mandate's spending limit (so it is not the Agent's work, but it is the
 * Mandate's story).
 */
function signedEntries(state: EventState): AgentTimelineEntry[] {
  const groups = new Map<string, { date: string; via: SignedVia; count: number; total: number }>();
  for (const f of getFeatures(state)) {
    if (f.includedWithVenue || !f.signedOn || !f.signedVia) continue;
    const key = `${f.signedOn} ${f.signedVia}`;
    const group = groups.get(key) ?? { date: f.signedOn, via: f.signedVia, count: 0, total: 0 };
    groups.set(key, { ...group, count: group.count + 1, total: group.total + f.price });
  }
  return [...groups.keys()].sort().map((key): AgentTimelineEntry => {
    const { date, via, count, total } = groups.get(key)!;
    const contracts = `${count} Standard contract${count === 1 ? "" : "s"}`;
    return via === "Mandate"
      ? {
          date,
          step: "signed",
          text: `Signed ${contracts} for you via the Mandate, ${formatMoney(total)} in all, once you approved ${count === 1 ? "it" : "them"}.`,
        }
      : {
          date,
          step: "you-signed",
          text: `You signed ${contracts} yourself, ${formatMoney(total)} in all: over the Mandate's ${formatMoney(MANDATE.spendingLimit)} limit, so ${count === 1 ? "it" : "they"} needed you.`,
        };
  });
}

/** "A", "A and B", "A, B and C". */
function list(items: string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
