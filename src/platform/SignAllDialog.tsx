import { PenLine, Sparkles, TriangleExclamationPoint, X } from "lucide-react";
import { useId, useRef } from "react";
import { CANCELLATION_RULES, GUARDIAN, GUARDIAN_TIP, MANDATE, ORGANISER_NAME } from "../data";
import { formatLongDate } from "../dates";
import {
  contractsToSign,
  getFeature,
  getToday,
  guardianTipOffer,
  guardianTipStatus,
  overMandateLimit,
  reviewAndSignAll,
} from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { useActionPointTarget, useTourHold } from "../tour/tourStore";
import { TourHeldNote } from "../tour/TourHeldNote";
import { announce } from "../ui/Announcer";
import { describeRule } from "./contractTerms";
import { useOpenGuardianPanel } from "./GuardianPanel";

/**
 * "Review and sign all": a button that opens one summary of every contract Ana's agent prepared
 * (each supplier and Package, price, sinal, Payment rule; the shared cancellation terms once) and takes one signature.
 * A native modal dialog: focus stays inside, Escape closes it, and closing returns focus to the
 * button. Signing removes the button (nothing is left to sign), so `afterSign` says where focus goes.
 */
export function SignAllButton({ primary = false, afterSign }: { primary?: boolean; afterSign: () => void }) {
  const state = useEventState();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const openGuardianPanel = useOpenGuardianPanel();
  const titleId = useId();
  const summaryId = useId();
  const sharedId = useId();
  // At the Tour's Review and sign all Action point, the button and the dialog's signature get the ring.
  const ringed = useActionPointTarget("signAll");
  const held = useTourHold("signAll");
  const contracts = contractsToSign(state);
  if (contracts.length === 0) return null;
  if (held) return <TourHeldNote step={held} />;

  const count = contracts.length;
  const total = contracts.reduce((sum, f) => sum + f.price, 0);
  const sinais = contracts.reduce((sum, f) => sum + f.sinal, 0);
  const plural = count === 1 ? "contract" : "contracts";
  // The cancellation terms are shared: shown once above the list, each variant only if a contract uses it.
  const withSinal = contracts.some((f) => f.requiresSinal);
  const withoutSinal = contracts.some((f) => !f.requiresSinal);

  // While Juliana's tip is Open, signing books the Large system: say so, and let Ana see the tip first.
  const tipOpen = guardianTipStatus(state) === "Open";
  const offer = guardianTipOffer();
  const soundNow = getFeature(state, GUARDIAN_TIP.featureId);
  // Over the Mandate's spending limit the Agent may not sign: Ana signs herself, and is told why.
  const over = overMandateLimit(state);

  function seeTip() {
    dialog.current?.close();
    openGuardianPanel(opener.current);
  }

  function sign() {
    act(reviewAndSignAll);
    dialog.current?.close();
    announce(`${count} ${plural} signed. Every feature is awaiting its supplier's confirmation.`);
    afterSign();
  }

  return (
    <>
      <button
        ref={opener}
        type="button"
        className={[primary && "btn-primary", ringed && "choice-target"].filter(Boolean).join(" ") || undefined}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Review and sign all
      </button>
      <dialog
        ref={dialog}
        className="sign-all"
        aria-labelledby={titleId}
        aria-describedby={summaryId}
        // A click on the backdrop (the dialog itself, outside its panel) closes it.
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <div className="sign-all-panel">
          <header className="sign-all-header">
            <div>
              <h2 id={titleId}>Prepared by your Agent, for you to sign</h2>
              <p id={summaryId} className="sign-all-summary">
                <span className="numbers">{count}</span> Standard {plural} ·{" "}
                <span className="numbers">{formatMoney(total)}</span> in all · sinais{" "}
                <span className="numbers">{formatMoney(sinais)}</span>
              </p>
            </div>
            <button type="button" className="btn-small sign-all-close" onClick={() => dialog.current?.close()}>
              <X size={16} aria-hidden="true" />
              Close
            </button>
          </header>

          {tipOpen && (
            <div className="sign-all-tip">
              <p>
                <Sparkles size={16} aria-hidden="true" />
                <span>
                  {GUARDIAN.name} suggested {offer.name}'s {offer.package} (saves{" "}
                  <span className="numbers">{formatMoney(offer.saving)}</span>). Signing now books the{" "}
                  {soundNow.package.name}.
                </span>
              </p>
              <button type="button" className="btn-small" onClick={seeTip}>
                See the tip first
              </button>
            </div>
          )}

          {over > 0 && (
            <div className="sign-all-tip sign-all-over">
              <p>
                <TriangleExclamationPoint size={16} aria-hidden="true" />
                <span>
                  These contracts take the plan <span className="numbers">{formatMoney(over)}</span> over the Mandate's{" "}
                  <span className="numbers">{formatMoney(MANDATE.spendingLimit)}</span> spending limit, so your Agent cannot
                  sign them for you: you sign them yourself.
                </span>
              </p>
            </div>
          )}

          <div className="sign-all-body">
            <section className="sign-all-shared" aria-labelledby={sharedId}>
              <h3 id={sharedId}>Cancellation, the same in every contract</h3>
              <ul>
                {withSinal && (
                  <li>
                    <strong>With a sinal:</strong> {CANCELLATION_RULES.withSinal}
                  </li>
                )}
                {withoutSinal && (
                  <li>
                    <strong>Without a sinal:</strong> {CANCELLATION_RULES.withoutSinal}
                  </li>
                )}
              </ul>
            </section>
            <ol className="sign-all-list" aria-label="Contracts to sign">
              {contracts.map((feature) => (
                <li key={feature.id} className="sign-all-item">
                  <div className="sign-all-item-head">
                    <h3>{feature.name}</h3>
                    <span className="numbers sign-all-price">{formatMoney(feature.price)}</span>
                  </div>
                  <p className="sign-all-supplier">{feature.choiceName}</p>
                  <dl className="sign-all-terms">
                    <div>
                      <dt>Sinal</dt>
                      <dd>{feature.requiresSinal ? <span className="numbers">{formatMoney(feature.sinal)}</span> : "None"}</dd>
                    </div>
                    <div>
                      <dt>Payment rule</dt>
                      <dd>{describeRule(feature.paymentRule)}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          </div>

          <footer className="sign-all-footer">
            <p className="sign-all-signature">
              <PenLine size={16} aria-hidden="true" />
              <span>
                {over > 0 ? (
                  <>
                    You sign as <strong>{ORGANISER_NAME}</strong>, yourself, {formatLongDate(getToday(state))}.
                  </>
                ) : (
                  <>
                    You sign as <strong>{ORGANISER_NAME}</strong> via Ana's agent mandate, {formatLongDate(getToday(state))}.
                  </>
                )}{" "}
                Each request goes to its supplier, who countersigns on confirming.
              </span>
            </p>
            <div className="sign-all-actions">
              <button type="button" onClick={() => dialog.current?.close()}>
                Cancel
              </button>
              <button type="button" className={ringed ? "btn-primary choice-target" : "btn-primary"} onClick={sign}>
                Sign {count} {plural}
              </button>
            </div>
          </footer>
        </div>
      </dialog>
    </>
  );
}
