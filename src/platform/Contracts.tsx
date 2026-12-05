import { CANCELLATION_RULES, SINAL_RATE, SPLIT_FIRST_SHARE, type PaymentRule } from "../data";
import { formatLongDate } from "../dates";
import { PAYMENT_DATES, getFeatures, getPaymentMode, type Feature } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { BackLink } from "../ui/BackLink";
import { PaymentStatusBadge, StatusBadge } from "../ui/StatusBadge";

/** Bare contracts page: each feature's Standard contract and its terms. */
export default function Contracts() {
  const state = useEventState();

  return (
    <>
      <BackLink />
      <h1>Contracts</h1>
      <div className="page-intro">
        <p>One Standard contract per Event feature, signed when Ana requests it and countersigned when the supplier confirms.</p>
        <p>
          A sinal is {SINAL_RATE * 100}% of the price and counts toward it. Payments under these contracts leave the Wallet by
          Payment mode: {getPaymentMode(state) ?? "not chosen yet"}.
        </p>
      </div>
      <div className="table-scroll">
        <table className="data-table compact-table">
          <thead>
            <tr>
              <th>Standard contract</th>
              <th>Supplier</th>
              <th className="number">Price</th>
              <th>Feature status</th>
              <th>Payment status</th>
              <th>Signed</th>
              <th className="number">Sinal</th>
              <th>Payment rule</th>
              <th>Cancellation</th>
            </tr>
          </thead>
          <tbody>
            {getFeatures(state).map((feature) => (
              <tr key={feature.id}>
                <td className="strong">{feature.name}</td>
                <td>{feature.choiceName}</td>
                <td className="number">
                  {feature.includedWithVenue ? <span className="muted-text">Included with venue</span> : formatMoney(feature.price)}
                </td>
                <td>
                  <StatusBadge status={feature.status} />
                </td>
                <td>
                  <PaymentStatusBadge status={feature.paymentStatus} />
                </td>
                <td>{signedText(feature)}</td>
                <td className="number">
                  {feature.requiresSinal ? formatMoney(feature.sinal) : <span className="muted-text">None</span>}
                </td>
                <td>{feature.includedWithVenue ? <span className="muted-text">None</span> : describeRule(feature.paymentRule)}</td>
                <td className="wide-cell">{cancellationText(feature)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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
