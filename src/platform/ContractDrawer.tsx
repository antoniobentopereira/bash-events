import { ArrowRight, PenLine, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  canChoose,
  canPaySinal,
  expectedConfirmation,
  getFeature,
  overMandateLimit,
  paySinal,
  requestFeature,
  venueName,
  walletBalance,
  type Feature,
} from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { announce } from "../ui/Announcer";
import { StatusBadge } from "../ui/StatusBadge";
import { CONTRACT_CLAUSES, MANDATE, ORGANISER_NAME } from "../data";
import { formatDayMonthYear } from "../dates";
import { cancellationText, describeRule } from "./contractTerms";
import { featureMarketplacePath } from "./marketplace/links";

/**
 * A feature's name as the button that opens its contract drawer: the whole Standard contract
 * (parties, supplier and Package, price, sinal, Payment rule, clauses) and its signature block,
 * with the one booking step this contract allows now (Sign this contract, Pay sinal, or Fund the
 * Wallet first). A native modal dialog sliding in from the right: focus stays inside, Escape or the
 * backdrop closes it, and closing returns focus to the name. The 3D Studio's selection card shows it as
 * an "Open contract" button instead (`label`, `className`). The drawer stays open after an action,
 * so its signature block shows what changed.
 */
export function ContractButton({ feature, label, className = "contract-open" }: { feature: Feature; label?: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        ref={opener}
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          // Shown after React renders the contract inside; focus starts on Close, never on the action.
          requestAnimationFrame(() => {
            dialog.current?.showModal();
            dialog.current?.querySelector<HTMLButtonElement>(".contract-close")?.focus();
          });
        }}
      >
        {label ? (
          <>
            {label}
            <span className="visually-hidden"> for {feature.name}</span>
          </>
        ) : (
          <>
            {feature.name}
            <span className="visually-hidden">: read its contract</span>
          </>
        )}
      </button>
      <dialog
        ref={dialog}
        className="contract-drawer"
        aria-labelledby={titleId}
        onClose={() => {
          setOpen(false);
          // Back to the name that opened it (a click does not focus a button in every browser).
          opener.current?.focus();
        }}
        // A click on the backdrop (the dialog itself, outside its panel) closes it.
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        {open && <Contract id={feature.id} titleId={titleId} close={() => dialog.current?.close()} />}
      </dialog>
    </>
  );
}

function Contract({ id, titleId, close }: { id: string; titleId: string; close: () => void }) {
  const state = useEventState();
  const feature = getFeature(state, id);
  const heading = useRef<HTMLHeadingElement>(null);
  const { supplier, includedWithVenue: included } = feature;
  // A feature Included with venue is supplied by the venue, under the venue's contract.
  const venue = venueName(state);
  const supplierName = included ? venue : supplier.name;

  /** Runs the drawer's action, says what happened and keeps focus in the drawer, on its heading. */
  function run(action: () => void, message: string) {
    action();
    announce(message);
    heading.current?.focus();
  }

  return (
    <div className="contract-panel">
      <header className="contract-header">
        <div>
          <h2 id={titleId} ref={heading} tabIndex={-1}>
            {feature.name}
          </h2>
          <p className="contract-subtitle">
            {included ? `Part of the venue's contract with ${supplierName}` : `Standard contract with ${supplierName}`}
          </p>
          <StatusBadge status={feature.status} />
        </div>
        <button type="button" className="btn-small contract-close" onClick={close}>
          <X size={16} aria-hidden="true" />
          Close
        </button>
      </header>

      <div className="contract-body">
        <section aria-labelledby={`${titleId}-parties`}>
          <h3 id={`${titleId}-parties`}>Parties</h3>
          <dl className="contract-terms">
            <div>
              <dt>Organiser</dt>
              <dd>{ORGANISER_NAME}</dd>
            </div>
            <div>
              <dt>Supplier</dt>
              <dd>{included ? `${venue}, as part of the venue` : supplier.name}</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>Bash, which holds every payment in the event's Wallet until it is due</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby={`${titleId}-package`}>
          <h3 id={`${titleId}-package`}>Package and price</h3>
          <dl className="contract-terms">
            <div>
              <dt>Package</dt>
              <dd>
                {feature.package.name}
                {feature.package.includes.length > 0 && (
                  <span className="contract-includes">Includes: {feature.package.includes.join(", ")}</span>
                )}
              </dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>{included ? "Included with venue" : <span className="numbers">{formatMoney(feature.price)}</span>}</dd>
            </div>
            {!included && (
              <>
                <div>
                  <dt>Sinal</dt>
                  <dd>
                    {feature.requiresSinal ? (
                      <>
                        <span className="numbers">{formatMoney(feature.sinal)}</span>, due once the supplier confirms; it counts toward the price
                      </>
                    ) : (
                      "None"
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Payment rule</dt>
                  <dd>{describeRule(feature.paymentRule)}</dd>
                </div>
              </>
            )}
          </dl>
        </section>

        <section aria-labelledby={`${titleId}-clauses`}>
          <h3 id={`${titleId}-clauses`}>Clauses</h3>
          {included ? (
            <p className="contract-clause-text">
              The venue's contract with {venue} covers it: its cancellation, change and force majeure clauses apply.
            </p>
          ) : (
            <ol className="contract-clauses">
              <li>
                <strong>Cancellation.</strong> {cancellationText(feature)}
              </li>
              <li>
                <strong>Changes.</strong> {CONTRACT_CLAUSES.changes}
              </li>
              <li>
                <strong>Force majeure.</strong> {CONTRACT_CLAUSES.forceMajeure}
              </li>
            </ol>
          )}
        </section>
      </div>

      <footer className="contract-footer">
        <Signatures feature={feature} expected={expectedConfirmation(state)} />
        <ContractAction feature={feature} run={run} />
      </footer>
    </div>
  );
}

/** The signature block: only the signatures that have happened, then what is still to come. */
function Signatures({ feature, expected }: { feature: Feature; expected: string }) {
  const supplier = feature.supplier.name;
  let lines: string[];
  if (feature.includedWithVenue) lines = ["Nothing to sign here: the venue's contract covers it."];
  else if (!feature.signedOn) lines = [`Not signed yet. Signing requests it from ${supplier}, who countersigns on confirming.`];
  else {
    const via = feature.signedVia === "Ana" ? "herself, over the Mandate's limit" : "via Ana's agent mandate";
    lines = [`Signed by ${ORGANISER_NAME} ${via}, ${formatDayMonthYear(feature.signedOn)}`];
    lines.push(
      feature.countersignedOn
        ? `Countersigned by ${supplier}, ${formatDayMonthYear(feature.countersignedOn)}`
        : `Waiting for ${supplier} to countersign, expected by ${formatDayMonthYear(expected)}`,
    );
  }
  return (
    <div className="contract-signatures">
      <PenLine size={16} aria-hidden="true" />
      <ul>
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}

/** The one booking step this contract allows now; none once the supplier has confirmed and any sinal is paid. */
function ContractAction({ feature, run }: { feature: Feature; run: (action: () => void, message: string) => void }) {
  const state = useEventState();
  if (feature.status === "Not booked") {
    const over = overMandateLimit(state, [feature]);
    return (
      <div className="contract-actions">
        {over > 0 && (
          <p className="contract-short">
            Signing takes the plan <span className="numbers">{formatMoney(over)}</span> over the Mandate's{" "}
            <span className="numbers">{formatMoney(MANDATE.spendingLimit)}</span> limit: you sign this one yourself.
          </p>
        )}
        {canChoose(state, feature.id) && (
          <Link to={featureMarketplacePath(feature)} className="btn">
            Change supplier
          </Link>
        )}
        <button type="button" className="btn-primary" onClick={() =>
            run(() => act(requestFeature, feature.id), `${feature.name}: contract signed, awaiting ${feature.supplier.name}.`)
          }>
          Sign this contract
        </button>
      </div>
    );
  }
  if (feature.status !== "Sinal needed") return null;
  if (!canPaySinal(state, feature.id)) {
    return (
      <div className="contract-actions">
        <p className="contract-short">
          The Wallet holds <span className="numbers">{formatMoney(walletBalance(state))}</span>; the sinal is{" "}
          <span className="numbers">{formatMoney(feature.sinal)}</span>.
        </p>
        <Link to="/platform/wallet" className="btn btn-primary">
          Fund the Wallet first
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    );
  }
  return (
    <div className="contract-actions">
      <button type="button" className="btn-primary" onClick={() =>
          run(() => act(paySinal, feature.id), `${feature.name}: sinal paid, the feature is Ready.`)
        }>
        <span>
          Pay sinal <span className="numbers">{formatMoney(feature.sinal)}</span>
        </span>
      </button>
    </div>
  );
}
