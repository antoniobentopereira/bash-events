import {
  ChevronRight,
  CircleCheck,
  CircleDashed,
  CircleExclamationPoint,
  Clock,
  Hourglass,
  type LucideIcon,
} from "lucide-react";
import { useId, useState } from "react";
import { formatLongDate } from "../dates";
import {
  getFeatures,
  getPayments,
  getToday,
  nextPayment,
  paymentState,
  type EventState,
  type Feature,
  type Payment,
  type PaymentState,
} from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { PaymentStatusBadge } from "../ui/StatusBadge";
import { TableScroll } from "../ui/TableScroll";
import { StackLabel } from "../ui/StackLabel";

/**
 * The Wallet's payment schedule: one line per feature (its next payment, what is paid of its price,
 * its Payment status), each opening to its payments. A payment's own state sits in the same Status
 * column as plain icon and text, so it never reads as one of the status badges, and it always agrees
 * with the badge above it (an unpaid sinal the supplier asks for is Due now).
 */
export function PaymentsTable() {
  const state = useEventState();
  return (
    <TableScroll label="Payments">
      <table className="data-table payments-table stack-table">
        <caption className="visually-hidden">Payments by supplier, with what is due and when</caption>
        <thead>
          <tr>
            <th>Feature</th>
            <th>Supplier</th>
            <th>Next payment</th>
            <th className="number">Paid</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {getFeatures(state).map((feature) => (
            <FeatureRows key={feature.id} state={state} feature={feature} />
          ))}
        </tbody>
      </table>
    </TableScroll>
  );
}

function FeatureRows({ state, feature }: { state: EventState; feature: Feature }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const payments = getPayments(state, feature.id);
  const rowIds = payments.map((_, index) => `${id}-${index}`);
  const paid = payments.filter((p) => p.paid).reduce((sum, p) => sum + p.amount, 0);

  return (
    <>
      <tr className={open ? "payments-feature is-open" : "payments-feature"}>
        <td className="strong">
          {payments.length > 0 ? (
            <button
              type="button"
              className="payments-toggle"
              aria-expanded={open}
              aria-controls={rowIds.join(" ")}
              onClick={() => setOpen(!open)}
            >
              <ChevronRight size={16} aria-hidden="true" className="payments-chevron" />
              {feature.name}
              <span className="visually-hidden">
                : {payments.length} payment{payments.length > 1 && "s"}
              </span>
            </button>
          ) : (
            <span className="payments-name">{feature.name}</span>
          )}
        </td>
        <td data-label="Supplier">{feature.choiceName}</td>
        <td data-label="Next payment">
          <NextPayment state={state} feature={feature} />
        </td>
        <td className="number" data-label="Paid">
          {payments.length > 0 ? (
            <>
              {formatMoney(paid)} <span className="muted-text">of {formatMoney(feature.price)}</span>
            </>
          ) : (
            <span className="muted-text">–</span>
          )}
        </td>
        <td className="stack-status">
          <StackLabel>Status</StackLabel>
          <PaymentStatusBadge status={feature.paymentStatus} />
        </td>
      </tr>
      {payments.map((payment, index) => (
        <tr key={rowIds[index]} id={rowIds[index]} className="payments-line" hidden={!open}>
          <td colSpan={2}>{payment.label}</td>
          <td data-label="Due">{dueText(state, payment, "At booking")}</td>
          <td className="number" data-label="Amount">{formatMoney(payment.amount)}</td>
          <td className="stack-status">
            <StackLabel>Status</StackLabel>
            <LineState state={paymentState(state, payment)} />
          </td>
        </tr>
      ))}
    </>
  );
}

/** When a payment is due: its date ("Today" first when that is today), or (for a sinal) at booking. */
function dueText(state: EventState, payment: Payment, atBooking: string): string {
  if (!payment.dueDate) return atBooking;
  return payment.dueDate === getToday(state) ? `Today, ${formatLongDate(payment.dueDate)}` : formatLongDate(payment.dueDate);
}

function NextPayment({ state, feature }: { state: EventState; feature: Feature }) {
  if (feature.includedWithVenue) return <span className="muted-text">With the venue</span>;
  const next = nextPayment(state, feature.id);
  if (!next) return <span className="muted-text">All paid</span>;
  return (
    <span className="payments-next">
      {next.label}, {dueText(state, next, "at booking")}{" "}
      <span className="numbers">{formatMoney(next.amount)}</span>
    </span>
  );
}

const LINE_ICONS: Record<PaymentState, LucideIcon> = {
  Paid: CircleCheck,
  "Due now": CircleExclamationPoint,
  Scheduled: Clock,
  "On confirming": Hourglass,
  "Once signed": CircleDashed,
};

/** A payment's own state: plain icon and text, never a status badge. */
function LineState({ state }: { state: PaymentState }) {
  const Icon = LINE_ICONS[state];
  return (
    <span className={state === "Due now" ? "row-status row-status-due" : "row-status"}>
      <Icon size={14} aria-hidden="true" />
      {state}
    </span>
  );
}
