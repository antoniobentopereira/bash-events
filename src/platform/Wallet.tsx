import { Check, CircleCheck, CircleExclamationPoint, Clock, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { formatLongDate } from "../dates";
import {
  PAYMENT_DATES,
  PAYMENT_MODES,
  amountDueNow,
  amountToFund,
  approvePayments,
  choosePaymentMode,
  finalise,
  fundWallet,
  getFeatures,
  getPaymentMode,
  getPayments,
  getPaymentsDue,
  isEventReady,
  isFinalised,
  paySinais,
  sinaisDue,
  sinaisShortfall,
  totalPaid,
  walletBalance,
  withdrawn,
  type Payment,
  type PaymentMode,
} from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { tourChosePaymentMode, useActionPointTarget, useChoicePointTarget, useTour, waitingChoice } from "../tour/tourStore";
import { BackLink } from "../ui/BackLink";
import { WithdrawPanel } from "./WithdrawPanel";
import { useArrivalFocus } from "../ui/useArrivalFocus";
import { Stat } from "../ui/Stat";
import { PaymentStatusBadge, StatusBadge } from "../ui/StatusBadge";
import { announce } from "../ui/Announcer";

/** The Wallet: balance, the Payment mode picker, every payment with its due date and status, and withdrawing. */
export default function Wallet() {
  const state = useEventState();
  const balance = walletBalance(state);
  const mode = getPaymentMode(state);
  const due = getPaymentsDue(state);
  const dueNow = formatMoney(amountDueNow(state));
  const unfunded = amountToFund(state);
  const sinais = sinaisDue(state);
  const sinalCount = getFeatures(state).filter((f) => f.status === "Sinal needed").length;
  const finalised = isFinalised(state);
  const canFinalise = !finalised && isEventReady(state);
  // At the Tour's Payment mode Choice point, even the mode already set can be picked.
  const atChoicePoint = waitingChoice(useTour())?.kind === "paymentMode";
  const ringed = useChoicePointTarget()?.kind === "paymentMode";
  // The Tour's Action points ring the button that does them.
  const ringFund = useActionPointTarget("fund");
  const ringSinais = useActionPointTarget("paySinais");
  const ringApprove = useActionPointTarget("approvePayments");
  // The Event overview's Next step card can land on the Payment mode picker or on Withdraw.
  const paymentModeHeading = useArrivalFocus<HTMLHeadingElement>("payment-mode");
  const withdrawHeading = useArrivalFocus<HTMLHeadingElement>("withdraw");
  // A money action removes or disables its own button, so focus moves to the screen's heading.
  const title = useRef<HTMLHeadingElement>(null);
  function run(action: () => void, message: string) {
    action();
    announce(message);
    title.current?.focus();
  }

  // One filled action per screen: the most pressing money step right now.
  const primary =
    unfunded > 0
      ? "fund"
      : sinais > 0
        ? "sinais"
        : due.length > 0
          ? "approve"
          : canFinalise
            ? "finalise"
            : finalised && balance > 0
              ? "withdraw"
              : null;
  const primaryClass = (action: typeof primary, ring = false) =>
    [primary === action && "btn-primary", ring && "choice-target"].filter(Boolean).join(" ") || undefined;

  function pickMode(option: PaymentMode) {
    // The current mode stays in the tab order (aria-pressed says it is chosen); pressing it again
    // does nothing, except at the Tour's Choice point, where it counts as the pick.
    if (option === mode && !atChoicePoint) return;
    act(choosePaymentMode, option);
    announce(`Payment mode: ${option}.`);
    tourChosePaymentMode(option);
  }

  return (
    <>
      <BackLink />
      <h1 ref={title} tabIndex={-1}>
        Wallet
      </h1>

      <div className="stat-grid">
        <Stat label="Balance" amount={balance} large />
        <Stat label="Paid to suppliers" amount={totalPaid(state)} />
        {withdrawn(state) > 0 && <Stat label="Withdrawn" amount={withdrawn(state)} />}
      </div>

      {unfunded > 0 && (
        <p className="action-line">
          <button type="button" className={primaryClass("fund", ringFund)} onClick={() =>
              run(() => act(fundWallet), `Wallet funded with ${formatMoney(unfunded)}.`)
            }>
            <span>
              Fund the Wallet with <span className="numbers">{formatMoney(unfunded)}</span> (Pix)
            </span>
          </button>
          <span>so payments can go out.</span>
        </p>
      )}

      {sinais > 0 && (
        <p className="action-line">
          <span>
            {sinalCount === 1 ? "1 supplier asks" : <><span className="numbers">{sinalCount}</span> suppliers ask</>} for a sinal
            to reserve their feature: <span className="numbers">{formatMoney(sinais)}</span> in all.
          </span>
          <button
            type="button"
            className={primaryClass("sinais", ringSinais)}
            disabled={sinaisShortfall(state) > 0}
            onClick={() =>
              run(
                () => act(paySinais),
                `${sinalCount === 1 ? "Sinal" : "Sinais"} paid: ${formatMoney(sinais)}. Those features are Ready.`,
              )
            }
          >
            Pay sinais
          </button>
          {sinaisShortfall(state) > 0 && (
            <span className="muted-text">
              The Wallet is <span className="numbers">{formatMoney(sinaisShortfall(state))}</span> short: fund it first.
            </span>
          )}
        </p>
      )}

      <h2 ref={paymentModeHeading} tabIndex={-1} className="section-heading">
        Payment mode
      </h2>
      <p>How due payments leave the Wallet: {mode ?? "not chosen yet"}.</p>
      <div className={ringed ? "segmented choice-target" : "segmented"} role="group" aria-label="Payment mode">
        {PAYMENT_MODES.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === mode}
            onClick={() => pickMode(option)}
          >
            {option === mode && <Check size={14} aria-hidden="true" />}
            {option}
          </button>
        ))}
      </div>

      {due.length > 0 && (
        <p className="action-line">
          <span>
            <span className="numbers">{due.length}</span> payment{due.length > 1 && "s"} due now,{" "}
            <span className="numbers">{dueNow}</span> in all.
          </span>
          <button type="button" className={primaryClass("approve", ringApprove)} onClick={() =>
              run(() => act(approvePayments), `Payments approved: ${dueNow}.`)
            }>
            <span>
              Approve <span className="numbers">{dueNow}</span>
            </span>
          </button>
        </p>
      )}

      <h2 className="section-heading">Payments</h2>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Supplier</th>
              <th>Payment</th>
              <th>Due</th>
              <th className="number">Amount</th>
              <th>Status</th>
              <th>Feature's Payment status</th>
            </tr>
          </thead>
          <tbody>
            {getFeatures(state).flatMap((feature) =>
              getPayments(state, feature.id).map((payment, index) => (
                <tr key={`${feature.id}-${index}`}>
                  <td className="strong">{feature.name}</td>
                  <td>{feature.choiceName}</td>
                  <td>{payment.label}</td>
                  <td>{payment.dueDate ? formatLongDate(payment.dueDate) : "At booking"}</td>
                  <td className="number">{formatMoney(payment.amount)}</td>
                  <td>
                    <RowStatus payment={payment} due={due} />
                  </td>
                  <td>
                    <PaymentStatusBadge status={feature.paymentStatus} />
                  </td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>

      <h2 className="section-heading">After the party</h2>
      {!finalised && (
        <p className="action-line">
          <button type="button" className={primaryClass("finalise")} disabled={!canFinalise} onClick={() =>
              run(() => act(finalise), "Event finalised: every final payment is paid.")
            }>
            Finalise the event ({formatLongDate(PAYMENT_DATES.dayAfter)})
          </button>
          {!isEventReady(state) && <span className="muted-text">Available once every feature is Ready.</span>}
        </p>
      )}
      {finalised && <p>The event is finalised: every final payment is paid.</p>}

      <h2 ref={withdrawHeading} tabIndex={-1} className="section-heading">
        Withdraw
      </h2>
      <WithdrawPanel primary={primary === "withdraw"} />
    </>
  );
}

/** One payment's own state. Not a Payment status (that is the feature's, in the next column). */
type RowStatusLabel = "Paid" | "Due now" | "Scheduled";

const ROW_STATUS_ICONS: Record<RowStatusLabel, LucideIcon> = {
  Paid: CircleCheck,
  "Due now": CircleExclamationPoint,
  Scheduled: Clock,
};

/** Plain icon and text, so it never reads as one of the official status badges. */
function RowStatus({ payment, due }: { payment: Payment; due: Payment[] }) {
  const status = rowStatus(payment, due);
  const Icon = ROW_STATUS_ICONS[status];
  return (
    <span className="row-status">
      <Icon size={14} aria-hidden="true" />
      {status}
    </span>
  );
}

function rowStatus(payment: Payment, due: Payment[]): RowStatusLabel {
  if (payment.paid) return "Paid";
  return due.some((d) => d.featureId === payment.featureId && d.label === payment.label) ? "Due now" : "Scheduled";
}
