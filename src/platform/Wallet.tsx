import { Check, Lock, WalletCards } from "lucide-react";
import { useRef } from "react";
import { formatLongDate } from "../dates";
import {
  PAYMENT_DATES,
  PAYMENT_MODES,
  amountDueNow,
  amountToFund,
  approvePayments,
  canFinalise,
  choosePaymentMode,
  contractsToSign,
  getFeatures,
  getPaymentMode,
  getPaymentsDue,
  getToday,
  isEventReady,
  isFinalised,
  nextStep,
  paySinais,
  sinaisDue,
  sinaisShortfall,
  heldForSuppliers,
  totalPaid,
  walletBalance,
  withdrawn,
  type NextStep,
  type PaymentMode,
} from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { tourChosePaymentMode, useActionPointTarget, useChoicePointTarget, useTour, useTourHold, waitingChoice } from "../tour/tourStore";
import { TourHeldNote } from "../tour/TourHeldNote";
import { BackLink } from "../ui/BackLink";
import { WithdrawPanel } from "./WithdrawPanel";
import { FundWalletButton } from "./FundWalletDialog";
import { FinaliseButton } from "./FinaliseDialog";
import { PaymentsTable } from "./PaymentsTable";
import { useArrivalFocus } from "../ui/useArrivalFocus";
import { announce } from "../ui/Announcer";

/** The Next steps that happen in the Wallet, and the Wallet action that does each one. */
const WALLET_ACTION_OF_STEP: Partial<Record<NextStep, "fund" | "sinais" | "approve" | "finalise" | "withdraw">> = {
  "Fund the Wallet": "fund",
  "Pay sinais": "sinais",
  "Approve payments": "approve",
  Finalise: "finalise",
  "Withdraw what's left": "withdraw",
};

/** What each Payment mode does, shown under the picker. */
const MODE_NOTES: Record<PaymentMode, string> = {
  Automatic: "Each payment leaves on its date, as its Payment rule says.",
  "Ask me first": "Nothing leaves until you approve the payments due.",
  "Pay everything now": "Everything still to pay leaves today.",
};

/** The Wallet: balance, the Payment mode picker, every payment with its due date and status, and withdrawing. */
export default function Wallet() {
  const state = useEventState();
  const balance = walletBalance(state);
  const held = heldForSuppliers(state);
  const mode = getPaymentMode(state);
  const due = getPaymentsDue(state);
  const dueNow = formatMoney(amountDueNow(state));
  const unfunded = amountToFund(state);
  const sinais = sinaisDue(state);
  const sinalCount = getFeatures(state).filter((f) => f.status === "Sinal needed").length;
  const finalised = isFinalised(state);
  // At the Tour's Payment mode Choice point, even the mode already set can be picked.
  const atChoicePoint = waitingChoice(useTour())?.kind === "paymentMode";
  const ringed = useChoicePointTarget()?.kind === "paymentMode";
  // The Tour's Action points ring the button that does them.
  const ringSinais = useActionPointTarget("paySinais");
  // In the Tour, paying the sinais waits for its own step (critique 4c F1).
  const sinaisHeld = useTourHold("paySinais");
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

  // One filled action per screen, and it is the Next step's when that step happens here (critique
  // F1, F5): otherwise every Wallet action stays outlined, so the Wallet never disagrees with the card.
  const step = nextStep(state);
  const primary = WALLET_ACTION_OF_STEP[step] ?? null;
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

      {/*
        The balance as the Site draws the Wallet: a night card with the lock and what is held for suppliers; what
        has gone out is secondary text under it, so no second figure competes on another baseline (ticket 65 F14).
      */}
      <section className="wallet-balance-card" aria-label="Balance">
        <p className="wallet-balance-label">
          <WalletCards size={16} aria-hidden="true" />
          Balance
        </p>
        <p className="wallet-balance-figure numbers">{formatMoney(balance)}</p>
        <p className="wallet-balance-held">
          <Lock size={14} aria-hidden="true" />
          {held > 0 ? (
            <span>
              <span className="numbers">{formatMoney(held)}</span> held for suppliers
            </span>
          ) : (
            "Nothing held for suppliers yet"
          )}
        </p>
        <dl className="wallet-balance-out">
          <div>
            <dt>Paid to suppliers</dt>
            <dd className="numbers">{formatMoney(totalPaid(state))}</dd>
          </div>
          {withdrawn(state) > 0 && (
            <div>
              <dt>Withdrawn</dt>
              <dd className="numbers">{formatMoney(withdrawn(state))}</dd>
            </div>
          )}
        </dl>
      </section>

      {unfunded > 0 && (
        <div className="action-line">
          <span>
            {contractsToSign(state).length > 0 ? "Your plan needs" : "Signed contracts need"}{" "}
            <span className="numbers">{formatMoney(unfunded)}</span> more in the Wallet so payments can go out.
          </span>
          <FundWalletButton primary={primary === "fund"} afterFund={() => title.current?.focus()} />
        </div>
      )}

      {sinais > 0 && (
        <div className="action-line">
          <span>
            {sinalCount === 1 ? "1 supplier asks" : <><span className="numbers">{sinalCount}</span> suppliers ask</>} for a sinal
            to reserve their feature: <span className="numbers">{formatMoney(sinais)}</span> in all.
          </span>
          {sinaisHeld ? (
            <TourHeldNote step={sinaisHeld} />
          ) : (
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
          )}
          {!sinaisHeld && sinaisShortfall(state) > 0 && (
            <span className="muted-text">
              The Wallet is <span className="numbers">{formatMoney(sinaisShortfall(state))}</span> short: fund it first.
            </span>
          )}
        </div>
      )}

      <h2 ref={paymentModeHeading} tabIndex={-1} className="section-heading">
        Payment mode
      </h2>
      <p>
        {finalised
          ? `The event is finalised, so the Payment mode is closed: it was ${mode ?? "never chosen"}.`
          : `How due payments leave the Wallet: ${mode ?? "not chosen yet"}.`}
      </p>
      <div className={ringed ? "segmented choice-target" : "segmented"} role="group" aria-label="Payment mode">
        {PAYMENT_MODES.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === mode}
            disabled={finalised}
            onClick={() => pickMode(option)}
          >
            {option === mode && <Check size={14} aria-hidden="true" />}
            {option}
          </button>
        ))}
      </div>
      {!finalised && (
        <dl className="mode-notes">
          {PAYMENT_MODES.map((option) => (
            <div key={option}>
              <dt>{option}</dt>
              <dd>{MODE_NOTES[option]}</dd>
            </div>
          ))}
        </dl>
      )}

      {due.length > 0 && (
        <div className="action-line">
          <span>
            <span className="numbers">{due.length}</span> payment{due.length > 1 && "s"} due {due.every((p) => p.dueDate === getToday(state)) ? "today" : "now"},{" "}
            <span className="numbers">{dueNow}</span> in all.
          </span>
          <button type="button" className={primaryClass("approve", ringApprove)} onClick={() =>
              run(() => act(approvePayments), `Payments approved: ${dueNow}.`)
            }>
            <span>
              Approve <span className="numbers">{dueNow}</span>
            </span>
          </button>
        </div>
      )}

      <h2 className="section-heading">Payments</h2>
      <PaymentsTable />

      <h2 className="section-heading">After the party</h2>
      {!finalised && (
        <div className="action-line">
          <span className={canFinalise(state) ? undefined : "muted-text"}>
            {canFinalise(state)
              ? "The party is over. Finalising sends the final payments and closes the event."
              : !isEventReady(state)
                ? "Available once every feature is Ready and the party is over."
                : `Available from ${formatLongDate(PAYMENT_DATES.dayAfter)}, the day after the party.`}
          </span>
          <FinaliseButton primary={primary === "finalise"} afterFinalise={() => title.current?.focus()} />
        </div>
      )}
      {finalised && <p>The event is finalised: every final payment is paid.</p>}

      <h2 ref={withdrawHeading} tabIndex={-1} className="section-heading">
        Withdraw
      </h2>
      <WithdrawPanel primary={primary === "withdraw"} />
    </>
  );
}
