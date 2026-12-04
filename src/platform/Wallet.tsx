import { Link } from "react-router-dom";
import { formatLongDate } from "../dates";
import {
  PAYMENT_DATES,
  PAYMENT_MODES,
  advanceTo,
  amountToFund,
  choosePaymentMode,
  finalise,
  fundWallet,
  getFeatures,
  getPaymentMode,
  getPayments,
  getPaymentsDue,
  getToday,
  isEventReady,
  isFinalised,
  totalPaid,
  walletBalance,
  withdraw,
  withdrawn,
  type Payment,
  type PaymentMode,
} from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { approvePaymentsNow, tourChosePaymentMode, useTour, waitingChoice } from "../tour/tourStore";

/** Bare Wallet: balance, the Payment mode picker and every payment with its due date and status. */
export default function Wallet() {
  const state = useEventState();
  const balance = walletBalance(state);
  const mode = getPaymentMode(state);
  const due = getPaymentsDue(state);
  const unfunded = amountToFund(state);
  const today = getToday(state);
  // At the Tour's Payment mode Choice point, even the mode already set can be picked.
  const atChoicePoint = waitingChoice(useTour())?.kind === "paymentMode";

  function pickMode(option: PaymentMode) {
    act(choosePaymentMode, option);
    tourChosePaymentMode(option);
  }

  return (
    <>
      <p>
        <Link to="/platform/event">← Event overview</Link>
      </p>
      <h1>Wallet</h1>
      <p>
        <strong>
          Balance <span className="numbers">{formatMoney(balance)}</span>
        </strong> · Paid to suppliers {formatMoney(totalPaid(state))}
        {withdrawn(state) > 0 && <> · Withdrawn {formatMoney(withdrawn(state))}</>}
      </p>
      {unfunded > 0 && (
        <p>
          <button type="button" onClick={() => act(fundWallet)}>
            Fund the Wallet with {formatMoney(unfunded)} (Pix)
          </button>{" "}
          so payments can go out.
        </p>
      )}

      <h2>Payment mode</h2>
      <p>How due payments leave the Wallet: {mode ?? "not chosen yet"}.</p>
      <p>
        {PAYMENT_MODES.map((option) => (
          <button key={option} type="button" disabled={option === mode && !atChoicePoint} onClick={() => pickMode(option)}>
            {option}
          </button>
        ))}
      </p>

      {due.length > 0 && (
        <p>
          {due.length} payment{due.length > 1 && "s"} due now.{" "}
          <button type="button" onClick={approvePaymentsNow}>
            Approve payments
          </button>
        </p>
      )}

      <h2>Payments</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>Feature</th>
            <th>Supplier</th>
            <th>Payment</th>
            <th>Due</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Feature's Payment status</th>
          </tr>
        </thead>
        <tbody>
          {getFeatures(state).flatMap((feature) =>
            getPayments(state, feature.id).map((payment, index) => (
              <tr key={`${feature.id}-${index}`}>
                <td>{feature.name}</td>
                <td>{feature.supplier.name}</td>
                <td>{payment.label}</td>
                <td>{payment.dueDate ? formatLongDate(payment.dueDate) : "At booking"}</td>
                <td>{formatMoney(payment.amount)}</td>
                <td>{rowStatus(payment, due)}</td>
                <td>{feature.paymentStatus}</td>
              </tr>
            )),
          )}
        </tbody>
      </table>

      {/* Stand-ins for time passing, until the Tour's time jump drives it. */}
      <h2>Time</h2>
      <p>
        Move "today" to:{" "}
        {[PAYMENT_DATES.beforeParty, PAYMENT_DATES.partyDay].map((date) => (
          <button key={date} type="button" disabled={date <= today} onClick={() => act(advanceTo, date)}>
            {formatLongDate(date)}
          </button>
        ))}
      </p>

      <h2>After the party</h2>
      {!isFinalised(state) && (
        <p>
          <button type="button" disabled={!isEventReady(state)} onClick={() => act(finalise)}>
            Finalise the event ({formatLongDate(PAYMENT_DATES.dayAfter)})
          </button>{" "}
          {!isEventReady(state) && "Available once every feature is Ready."}
        </p>
      )}
      {isFinalised(state) && (
        <p>
          The event is finalised.{" "}
          {balance > 0 ? (
            <button type="button" onClick={() => act(withdraw)}>
              Withdraw {formatMoney(balance)}
            </button>
          ) : (
            "Nothing left to withdraw."
          )}
        </p>
      )}
    </>
  );
}

function rowStatus(payment: Payment, due: Payment[]): string {
  if (payment.paid) return "Paid";
  return due.some((d) => d.featureId === payment.featureId && d.label === payment.label) ? "Due now" : "Scheduled";
}
