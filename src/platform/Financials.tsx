import { Link } from "react-router-dom";
import { ACTIVE_EVENT } from "../data";
import {
  budgetGap,
  committedTotal,
  getFeatures,
  isFinalised,
  planTotal,
  totalPaid,
  walletBalance,
  withdrawn,
} from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { formatMoney } from "../format";

/** Bare Financials: cost, committed against paid, budget against actual. */
export default function Financials() {
  const state = useEventState();
  const gap = budgetGap(state);
  const paid = totalPaid(state);

  return (
    <>
      <p>
        <Link to="/platform/event">← Event overview</Link>
      </p>
      <h1>Financials</h1>
      {isFinalised(state) && <p>The event is finalised: these are the final numbers.</p>}

      <h2>Budget against actual</h2>
      <p>
        Budget {formatMoney(ACTIVE_EVENT.budget)} · Cost of the plan {formatMoney(planTotal(state))} ·{" "}
        {gap >= 0 ? `${formatMoney(gap)} under the budget` : `${formatMoney(-gap)} over the budget`}
      </p>
      <p>
        Actually spent so far {formatMoney(paid)} of the {formatMoney(ACTIVE_EVENT.budget)} budget
      </p>

      <h2>Committed against paid</h2>
      <p>
        Committed (contracts signed) {formatMoney(committedTotal(state))} · Paid {formatMoney(paid)} · Still to pay{" "}
        {formatMoney(committedTotal(state) - paid)}
      </p>
      <p>
        Wallet balance {formatMoney(walletBalance(state))}
        {withdrawn(state) > 0 && <> · Withdrawn {formatMoney(withdrawn(state))}</>}
      </p>

      <h2>Cost by feature</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>Feature</th>
            <th>Supplier</th>
            <th>Cost</th>
            <th>Committed</th>
            <th>Payment status</th>
          </tr>
        </thead>
        <tbody>
          {getFeatures(state).map((feature) => (
            <tr key={feature.id}>
              <td>{feature.name}</td>
              <td>{feature.supplier.name}</td>
              <td>{feature.includedWithVenue ? "Included with venue" : formatMoney(feature.price)}</td>
              <td>{feature.contractSigned ? "Yes" : "No"}</td>
              <td>{feature.paymentStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
