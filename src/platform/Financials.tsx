import { Info, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { ACTIVE_EVENT, RATINGS } from "../data";
import {
  budgetGap,
  commissionTotal,
  committedTotal,
  getFeature,
  getFeatures,
  getPaymentMode,
  isFinalised,
  planTotal,
  totalPaid,
  walletBalance,
  withdrawn,
} from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { BackLink } from "../ui/BackLink";
import { Stat } from "../ui/Stat";
import { PaymentStatusBadge, StatusBadge } from "../ui/StatusBadge";

/** Financials: cost, committed against paid, budget against actual. */
export default function Financials() {
  const state = useEventState();
  const gap = budgetGap(state);
  const paid = totalPaid(state);

  return (
    <>
      <BackLink />
      <h1>Financials</h1>
      {isFinalised(state) && (
        <p className="notice">
          <Info size={16} aria-hidden="true" />
          The event is finalised: these are the final numbers.
        </p>
      )}
      <p className="page-intro">
        Venue {getFeature(state, "venue").choiceName} · Sound {getFeature(state, "sound").choiceName} · Payment mode{" "}
        {getPaymentMode(state) ?? "not chosen yet"}
      </p>

      <h2 className="section-heading">Budget against actual</h2>
      <div className="stat-grid">
        <Stat label="Budget" amount={ACTIVE_EVENT.budget} />
        <Stat label="Cost of the plan" amount={planTotal(state)} />
        {gap >= 0 ? (
          <Stat label="Under the budget" amount={gap} />
        ) : (
          <Stat label="Over the budget" amount={-gap} warning />
        )}
        <Stat label="Actually spent so far" amount={paid} />
      </div>

      <h2 className="section-heading">Committed against paid</h2>
      <div className="stat-grid">
        <Stat label="Committed (contracts signed)" amount={committedTotal(state)} />
        <Stat label="Paid" amount={paid} />
        <Stat label="Still to pay" amount={committedTotal(state) - paid} />
        <Stat label="Wallet balance" amount={walletBalance(state)} />
        {withdrawn(state) > 0 && <Stat label="Withdrawn" amount={withdrawn(state)} />}
      </div>
      <p>
        You paid no fee. Suppliers paid Bash <span className="numbers">{formatMoney(commissionTotal(state))}</span> in
        commission on what you have paid so far.
      </p>

      <h2 className="section-heading">Cost by feature</h2>
      <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            <th>Feature</th>
            <th>Supplier</th>
            <th className="number">Cost</th>
            <th>Committed</th>
            <th>Payment status</th>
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
              <td>{feature.contractSigned ? "Yes" : "No"}</td>
              <td>
                <PaymentStatusBadge status={feature.paymentStatus} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      {isFinalised(state) && (
        <>
          <h2 className="section-heading">Ana's ratings</h2>
          <ul className="ratings">
            {RATINGS.map((rating) => (
              <li key={rating.featureId} className="card rating">
                <span className="rating-supplier">{getFeature(state, rating.featureId).choiceName}</span>
                <Stars stars={rating.stars} />
                <span className="rating-comment">{rating.comment}</span>
              </li>
            ))}
          </ul>
          {walletBalance(state) > 0 && (
            <p>
              <span className="numbers">{formatMoney(walletBalance(state))}</span> is left in the{" "}
              <Link to="/platform/wallet">Wallet</Link>, ready to withdraw.
            </p>
          )}
        </>
      )}
    </>
  );
}

function Stars({ stars }: { stars: number }) {
  return (
    <span className="stars" role="img" aria-label={`${stars} of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={16} className={n <= stars ? "star-on" : "star-off"} aria-hidden="true" />
      ))}
    </span>
  );
}
