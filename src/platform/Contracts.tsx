import { Link } from "react-router-dom";
import { CANCELLATION_RULES, SINAL_RATE, SPLIT_FIRST_SHARE, type PaymentRule } from "../data";
import { formatLongDate } from "../dates";
import { PAYMENT_DATES, getFeatures, getPaymentMode, type Feature } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { formatMoney } from "../format";

/** Bare contracts page: each feature's Standard contract and its terms. */
export default function Contracts() {
  const state = useEventState();

  return (
    <>
      <p>
        <Link to="/platform/event">← Event overview</Link>
      </p>
      <h1>Contracts</h1>
      <p>One Standard contract per Event feature, signed when Ana requests it and countersigned when the supplier confirms.</p>
      <p>Payments under these contracts leave the Wallet by Payment mode: {getPaymentMode(state) ?? "not chosen yet"}.</p>
      <table className="data-table">
        <thead>
          <tr>
            <th>Standard contract</th>
            <th>Supplier</th>
            <th>Price</th>
            <th>Signed</th>
            <th>Sinal</th>
            <th>Payment rule</th>
            <th>Cancellation</th>
          </tr>
        </thead>
        <tbody>
          {getFeatures(state).map((feature) => (
            <tr key={feature.id}>
              <td>{feature.name}</td>
              <td>{feature.supplier.name}</td>
              <td>{feature.includedWithVenue ? "Included with venue" : formatMoney(feature.price)}</td>
              <td>{signedText(feature)}</td>
              <td>
                {feature.requiresSinal ? `${formatMoney(feature.sinal)} (${SINAL_RATE * 100}%, counts toward the price)` : "None"}
              </td>
              <td>{feature.includedWithVenue ? "None" : describeRule(feature.paymentRule)}</td>
              <td>{cancellationText(feature)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function signedText(feature: Feature): string {
  if (feature.includedWithVenue) return "Part of the venue's contract";
  if (!feature.contractSigned) return "Not yet";
  return feature.status === "Awaiting confirmation" ? "By Ana, awaiting the supplier" : "By Ana and the supplier";
}

function cancellationText(feature: Feature): string {
  if (feature.includedWithVenue) return CANCELLATION_RULES.includedWithVenue;
  return feature.requiresSinal ? CANCELLATION_RULES.withSinal : CANCELLATION_RULES.withoutSinal;
}

function describeRule(rule: PaymentRule): string {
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
