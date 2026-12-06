// How Contracts, the contract drawer and the Review and sign all summary word a Standard contract's terms.

import { CANCELLATION_RULES, SPLIT_FIRST_SHARE, type PaymentRule } from "../data";
import { formatLongDate } from "../dates";
import { PAYMENT_DATES, type Feature } from "../event-state/eventState";

export function signedText(feature: Feature): string {
  if (feature.includedWithVenue) return "Part of the venue's contract";
  if (!feature.contractSigned) return "Not yet";
  return feature.status === "Awaiting confirmation" ? "By you, awaiting the supplier" : "By you and the supplier";
}

export function cancellationText(feature: Feature): string {
  if (feature.includedWithVenue) return CANCELLATION_RULES.includedWithVenue;
  return feature.requiresSinal ? CANCELLATION_RULES.withSinal : CANCELLATION_RULES.withoutSinal;
}

export function describeRule(rule: PaymentRule): string {
  const share = `${SPLIT_FIRST_SHARE * 100}%`;
  switch (rule) {
    case "Before":
      return `Before: everything on ${formatLongDate(PAYMENT_DATES.beforeParty)}`;
    case "At the start":
      return `At the start: everything on ${formatLongDate(PAYMENT_DATES.partyDay)}`;
    case "After":
      return `After: everything on ${formatLongDate(PAYMENT_DATES.dayAfter)}`;
    case "Split":
      return `Split: ${share} on ${formatLongDate(PAYMENT_DATES.beforeParty)}, the rest on ${formatLongDate(PAYMENT_DATES.dayAfter)}`;
  }
}

