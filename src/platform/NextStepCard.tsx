import { ArrowRight, CircleArrowRight, Clock, PartyPopper } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ACTIVE_EVENT } from "../data";
import { formatLongDate } from "../dates";
import {
  amountDueNow,
  approvePayments,
  daysToParty,
  expectedConfirmation,
  getFeatures,
  getPaymentsDue,
  looksGood,
  paySinais,
  sinaisDue,
  sinaisShortfall,
  nextStep,
  walletBalance,
  type FeatureStatus,
  type NextStep,
} from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { useActionPointTarget, useChoicePointTarget, useTour, useTourHold } from "../tour/tourStore";
import { TourHeldNote } from "../tour/TourHeldNote";
import { announce } from "../ui/Announcer";
import { DemoButton } from "../ui/DemoButton";
import { InfoPopover } from "../ui/InfoPopover";
import { openDemoControl } from "./DemoControl";
import { SignAllButton } from "./SignAllDialog";
import { FundWalletButton } from "./FundWalletDialog";
import { FinaliseButton } from "./FinaliseDialog";

/**
 * The Next step card: the one action Bash suggests Ana does now, read from the event state. It holds
 * the Event overview's one filled action. Most actions happen in place (Review and sign all opens its
 * summary here); a few link to the screen where they happen, and while Ana waits on suppliers it shows
 * a waiting note instead (outside the Tour, with a demo pointer to the Demo control, where the visitor
 * answers for the suppliers). After an action the card's heading takes focus, so the new step is heard.
 */
export function NextStepCard() {
  const state = useEventState();
  const heading = useRef<HTMLHeadingElement>(null);
  const step = nextStep(state);
  const features = getFeatures(state);
  const count = (status: FeatureStatus) => features.filter((f) => f.status === status).length;
  const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
  // The Tour's Action points ring the button that does them.
  const ringSinais = useActionPointTarget("paySinais");
  const ringApprove = useActionPointTarget("approvePayments");
  const primary = (ring: boolean) => (ring ? "btn-primary choice-target" : "btn-primary");
  const inTour = useTour().mode === "on";
  const looksGoodHeld = useTourHold("looksGood");
  const sinaisHeld = useTourHold("paySinais");
  // While the Tour waits on a Choice point, the card's action steps back so the ringed choice leads.
  const choiceWaiting = useChoicePointTarget() !== null;
  /** Runs a state action, says what happened and moves focus to the card's (new) heading. */
  function run(action: () => void, message: string) {
    action();
    announce(message);
    heading.current?.focus();
  }
  const dueCount = getPaymentsDue(state).length;
  const dueNow = formatMoney(amountDueNow(state));

  const body: Record<NextStep, { text: ReactNode; action: ReactNode }> = {
    "Review your Agent's draft": {
      text: "Your Agent drafted every feature within the budget. Check the venue and suppliers below, then tell Bash.",
      // In the Tour, the venue Choice point reviews the draft: Looks good is held (critique 4c F1).
      action: looksGoodHeld ? (
        <TourHeldNote step={looksGoodHeld}>Choosing the venue, at step {looksGoodHeld}, tells Bash the draft looks good.</TourHeldNote>
      ) : (
        <button type="button" className={choiceWaiting ? undefined : "btn-primary"} onClick={() =>
            run(() => act(looksGood), "Draft reviewed. Next step: review and sign all.")
          }>
          Looks good
        </button>
      ),
    },
    "Review and sign all": {
      text: `${plural(count("Not booked"), "feature")} to request. Signing sends each one to its supplier under Bash's Standard contract.`,
      action: <SignAllButton primary={!choiceWaiting} afterSign={() => heading.current?.focus()} />,
    },
    "Waiting for suppliers": {
      text: `${plural(count("Awaiting confirmation"), "supplier")} confirming on Bash, countersigning their contracts.`,
      action: (
        <>
          <p className="next-step-wait">
            <Clock size={16} aria-hidden="true" />
            Expected by {formatLongDate(expectedConfirmation(state))}
          </p>
          {!inTour && (
            <p className="demo-pointer">
              <span className="demo-tag">demo</span>
              <span>In this demo, you confirm for the suppliers.</span>
              <DemoButton onClick={openDemoControl}>Open the Demo control</DemoButton>
            </p>
          )}
        </>
      ),
    },
    "Fund the Wallet": {
      text: (
        <>
          The Wallet needs this much more so each sinal <InfoPopover term="Sinal" /> and payment can go out on time.
          Deposit it by Pix.
        </>
      ),
      action: <FundWalletButton primary afterFund={() => heading.current?.focus()} />,
    },
    "Pay sinais": {
      text: (
        <>
          {count("Sinal needed") === 1 ? "1 supplier asks" : `${count("Sinal needed")} suppliers ask`} for a sinal{" "}
          <InfoPopover term="Sinal" /> to reserve their feature:{" "}
          <span className="numbers">{formatMoney(sinaisDue(state))}</span> in all, from the Wallet.
        </>
      ),
      action: sinaisHeld ? (
        <TourHeldNote step={sinaisHeld} />
      ) : (
        <>
          <button type="button" className={primary(ringSinais)} disabled={sinaisShortfall(state) > 0} onClick={() => {
              act(paySinais);
              announce(`Sinais paid: ${formatMoney(sinaisDue(state))}.`);
              heading.current?.focus();
            }}>
            Pay sinais
          </button>
          {sinaisShortfall(state) > 0 && (
            <p className="next-step-wait">
              The Wallet is <span className="numbers">{formatMoney(sinaisShortfall(state))}</span> short: fund it first.
            </p>
          )}
        </>
      ),
    },
    "Choose a Payment mode": {
      text: (
        <>
          Every feature is Ready. Each supplier's Payment rule <InfoPopover term="Payment rule" /> sets when it is paid; your
          Payment mode <InfoPopover term="Payment mode" /> sets how payments leave the Wallet.
        </>
      ),
      action: (
        <Link to="/platform/wallet" state={{ focus: "payment-mode" }} data-focus="payment-mode" className="btn btn-primary">
          Choose in the Wallet
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      ),
    },
    "Approve payments": {
      text: (
        <>
          {plural(dueCount, "payment")} due now, <span className="numbers">{dueNow}</span> in all.
          Under Ask me first, nothing leaves the Wallet until you approve.
        </>
      ),
      action: (
        <button type="button" className={primary(ringApprove)} onClick={() =>
            run(() => act(approvePayments), `Payments approved: ${dueNow}.`)
          }>
          <span>
            Approve <span className="numbers">{dueNow}</span>
          </span>
        </button>
      ),
    },
    "The party is on": {
      text:
        daysToParty(state) > 0
          ? `Everything is booked and paying on schedule. In ${plural(daysToParty(state), "day")}, the run sheet keeps the night on time.`
          : "Tonight is the night: guests check in with their QR codes and the run sheet keeps time.",
      action: (
        <Link to="/platform/guests" className="btn btn-primary">
          Open the run sheet
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      ),
    },
    Finalise: {
      text: "The party is over. Finalise to send the final payments and close the event.",
      action: <FinaliseButton primary afterFinalise={() => heading.current?.focus()} />,
    },
    "Withdraw what's left": {
      text: (
        <>
          Every supplier is paid. <span className="numbers">{formatMoney(walletBalance(state))}</span> is left in the
          Wallet, and it is yours to take back.
        </>
      ),
      action: (
        <Link to="/platform/wallet" state={{ focus: "withdraw" }} data-focus="withdraw" className="btn btn-primary">
          Withdraw in the Wallet
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      ),
    },
    "All done": {
      text: `${ACTIVE_EVENT.name} is closed and every supplier is paid. See where the money went and how you rated your suppliers.`,
      action: (
        <Link to="/platform/financials" className="btn btn-primary">
          See Financials and ratings
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      ),
    },
  };

  const Icon = step === "All done" || step === "The party is on" ? PartyPopper : CircleArrowRight;
  return (
    <section className="card next-step" aria-labelledby="next-step-title">
      <h2 id="next-step-title" ref={heading} tabIndex={-1}>
        <span className="next-step-label">
          <Icon size={14} aria-hidden="true" />
          {step === "All done" ? "Wrapped up" : "Next step"}
        </span>
        <span className="next-step-title">{step}</span>
      </h2>
      <p className="next-step-text">{body[step].text}</p>
      {body[step].action}
    </section>
  );
}
