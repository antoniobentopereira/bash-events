import { CircleCheck, Landmark, ShieldCheck, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { formatLongDate } from "../dates";
import { PAYMENT_DATES, amountToFund, fundWallet, fundingBreakdown } from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { useActionPointTarget, useTourHold } from "../tour/tourStore";
import { TourHeldNote } from "../tour/TourHeldNote";
import { announce } from "../ui/Announcer";
import { PixCode } from "./PixCode";

/** How long the mock Pix payment takes to arrive, then how long "Paid" shows before the dialog closes. */
const ARRIVES_MS = 2200;
const PAID_MS = 1200;

type Phase = "summary" | "waiting" | "paid";

/**
 * "Fund the Wallet": a button that opens a summary of the deposit (the amount, what it covers, the
 * escrow line), then a mock Pix QR that turns to "Paid" after a moment. Only then does the Wallet
 * get the money (`fundWallet`), as the dialog closes, so the Tour's Fund Action point passes on Paid.
 * A native modal dialog: focus stays inside, Escape or the backdrop closes it (cancelling the payment
 * until it is Paid), and closing returns focus to the button, or, once funded and the button is gone,
 * wherever `afterFund` sends it.
 */
export function FundWalletButton({ primary = false, afterFund }: { primary?: boolean; afterFund: () => void }) {
  const state = useEventState();
  const dialog = useRef<HTMLDialogElement>(null);
  const status = useRef<HTMLHeadingElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const titleId = useId();
  const coversId = useId();
  const [phase, setPhase] = useState<Phase>("summary");
  // The figures are read when the dialog opens, so nothing shifts while Ana pays.
  const [figures, setFigures] = useState(() => fundingBreakdown(state));
  const [isOpen, setIsOpen] = useState(false);
  const ringed = useActionPointTarget("fund");
  const held = useTourHold("fund");

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Nothing to fund: no button, unless the dialog is open (it closes itself, then the button goes).
  if (amountToFund(state) === 0 && !isOpen) return null;
  if (held && !isOpen) return <TourHeldNote step={held} />;
  const amount = formatMoney(figures.toDeposit);

  function open() {
    setFigures(fundingBreakdown(state));
    setPhase("summary");
    setIsOpen(true);
    dialog.current?.showModal();
  }

  function pay() {
    setPhase("waiting");
    requestAnimationFrame(() => status.current?.focus());
    timer.current = window.setTimeout(() => {
      setPhase("paid");
      announce(`Paid: ${amount} arrived by Pix.`);
      timer.current = window.setTimeout(() => dialog.current?.close(), PAID_MS);
    }, ARRIVES_MS);
  }

  /** Every way the dialog closes ends here: once Paid, the money lands in the Wallet. */
  function closed() {
    window.clearTimeout(timer.current);
    setIsOpen(false);
    if (phase !== "paid") {
      setPhase("summary");
      return;
    }
    act(fundWallet);
    announce(`Wallet funded with ${amount}.`);
    setPhase("summary");
    afterFund();
  }

  const covers: [string, number][] = [
    ["Sinais, at booking", figures.sinais],
    [`Payments before the party, ${formatLongDate(PAYMENT_DATES.beforeParty)}`, figures.beforeParty],
    [`Payments on the night, ${formatLongDate(PAYMENT_DATES.partyDay)}`, figures.partyDay],
    [`Payments the day after, ${formatLongDate(PAYMENT_DATES.dayAfter)}`, figures.dayAfter],
  ];

  return (
    <>
      <button
        type="button"
        className={[primary && "btn-primary", ringed && "choice-target"].filter(Boolean).join(" ") || undefined}
        aria-haspopup="dialog"
        onClick={open}
      >
        <span>
          Fund the Wallet with <span className="numbers">{formatMoney(amountToFund(state))}</span> (Pix)
        </span>
      </button>
      <dialog
        ref={dialog}
        className="sign-all fund"
        aria-labelledby={titleId}
        onClose={closed}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <div className="sign-all-panel">
          <header className="sign-all-header">
            <div>
              <h2 id={titleId}>Fund the Wallet</h2>
              <p className="fund-amount numbers">{amount}</p>
            </div>
            <button type="button" className="btn-small sign-all-close" onClick={() => dialog.current?.close()}>
              <X size={16} aria-hidden="true" />
              Close
            </button>
          </header>

          {phase === "summary" ? (
            <>
              <div className="fund-body">
                <section aria-labelledby={coversId}>
                  <h3 id={coversId} className="fund-subhead">
                    What it covers
                  </h3>
                  <dl className="fund-lines">
                    {covers
                      .filter(([, value]) => value > 0)
                      .map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd className="numbers">{formatMoney(value)}</dd>
                        </div>
                      ))}
                    {figures.alreadyIn > 0 && (
                      <div>
                        <dt>Already deposited</dt>
                        <dd className="numbers">−{formatMoney(figures.alreadyIn)}</dd>
                      </div>
                    )}
                    <div className="fund-total">
                      <dt>To deposit now</dt>
                      <dd className="numbers">{amount}</dd>
                    </div>
                  </dl>
                </section>
                <p className="fund-escrow">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <span>
                    <strong>The money stays in your Wallet until a payment goes out.</strong> Each supplier is paid on
                    its Payment rule's date, and what is free can be withdrawn at any time.
                  </span>
                </p>
              </div>
              <footer className="sign-all-footer">
                <p className="sign-all-signature">
                  <Landmark size={16} aria-hidden="true" />
                  <span>From your bank account, by Pix. No fee: suppliers pay Bash's commission.</span>
                </p>
                <div className="sign-all-actions">
                  <button type="button" onClick={() => dialog.current?.close()}>
                    Cancel
                  </button>
                  <button type="button" className={ringed ? "btn-primary choice-target" : "btn-primary"} onClick={pay}>
                    <span>
                      Pay <span className="numbers">{amount}</span> with Pix
                    </span>
                  </button>
                </div>
              </footer>
            </>
          ) : (
            <div className="fund-body fund-pix" data-phase={phase}>
              <div className="fund-qr">
                <PixCode />
                {phase === "paid" && (
                  <span className="fund-qr-paid" aria-hidden="true">
                    <CircleCheck size={56} strokeWidth={1.75} />
                  </span>
                )}
              </div>
              <div className="fund-pix-text">
                <h3 ref={status} tabIndex={-1} className="fund-status">
                  {phase === "paid" ? (
                    <>
                      <CircleCheck size={18} aria-hidden="true" /> Paid
                    </>
                  ) : (
                    <>
                      <span className="fund-pulse" aria-hidden="true" /> Waiting for payment
                    </>
                  )}
                </h3>
                <p>
                  {phase === "paid"
                    ? `${amount} arrived. It goes into the Wallet now.`
                    : "Scan the code with your bank's app and confirm the Pix."}
                </p>
                <p className="demo-pointer">
                  <span className="demo-tag">demo</span>
                  <span>In this demo, the payment arrives by itself.</span>
                </p>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
