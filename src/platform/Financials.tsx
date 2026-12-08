import { ChevronDown, Download, HandCoins, Info, ReceiptText, Star, TriangleExclamationPoint } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { downloadCsv } from "../csv";
import { ACTIVE_EVENT } from "../data";
import { formatDayMonthYear } from "../dates";
import {
  accountantExport,
  budgetByCategory,
  budgetGap,
  commissionTotal,
  committedTotal,
  contractsToSign,
  getFeature,
  getFeatures,
  getToday,
  isFinalised,
  notasFiscais,
  planTotal,
  ratings,
  totalPaid,
  walletBalance,
  type CategorySpend,
} from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { announce } from "../ui/Announcer";
import { BackLink } from "../ui/BackLink";
import { TableScroll } from "../ui/TableScroll";

/** Notas fiscais shown before "Show all". */
const LATEST_NOTAS = 5;

/** Financials: where Ana's money went, how Bash earns, and the paperwork for her accountant. */
export default function Financials() {
  const state = useEventState();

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
      <Totals />
      <Commission />
      <BudgetByCategory />
      <NotasFiscais />

      {isFinalised(state) && (
        <>
          <h2 className="section-heading">Your ratings</h2>
          <ul className="ratings">
            {ratings(state).map((rating) => (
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

/** The four totals: budget, cost of the plan, committed, paid. */
function Totals() {
  const state = useEventState();
  const gap = budgetGap(state);
  const committed = committedTotal(state);
  const paid = totalPaid(state);
  const unsigned = contractsToSign(state).length;
  const toPay = committed - paid;
  return (
    <dl className="vitals">
      <div>
        <dt>Budget</dt>
        <dd>
          <span className="vital-value numbers">{formatMoney(ACTIVE_EVENT.budget)}</span>
          <span className="vital-note">Your limit for the party</span>
        </dd>
      </div>
      <div>
        <dt>Cost of the plan</dt>
        <dd>
          <span className="vital-value numbers">{formatMoney(planTotal(state))}</span>
          <span className="vital-note">
            {gap >= 0 ? (
              <>
                <span className="numbers">{formatMoney(gap)}</span> under the budget
              </>
            ) : (
              <span className="over-budget">
                <TriangleExclamationPoint size={14} aria-hidden="true" />
                <span className="numbers">{formatMoney(-gap)}</span> over the budget
              </span>
            )}
          </span>
        </dd>
      </div>
      <div>
        <dt>Committed</dt>
        <dd>
          <span className="vital-value numbers">{formatMoney(committed)}</span>
          <span className="vital-note">
            {committed === 0
              ? "No contract signed yet"
              : unsigned === 0
                ? "Every contract signed"
                : `${unsigned} ${unsigned === 1 ? "contract" : "contracts"} still to sign`}
          </span>
        </dd>
      </div>
      <div>
        <dt>Paid</dt>
        <dd>
          <span className="vital-value numbers">{formatMoney(paid)}</span>
          <span className="vital-note">
            {paid === 0 ? (
              "Nothing paid yet"
            ) : toPay > 0 ? (
              <>
                <span className="numbers">{formatMoney(toPay)}</span> still to pay
              </>
            ) : (
              "Every signed contract paid"
            )}
          </span>
        </dd>
      </div>
    </dl>
  );
}

/** How Bash earns: Ana pays no fee, the suppliers pay a commission. The Tour's last word. */
function Commission() {
  const state = useEventState();
  const commission = commissionTotal(state);
  return (
    <section className="commission" aria-label="How Bash earns">
      <HandCoins size={20} className="commission-icon" aria-hidden="true" />
      <div>
        <p className="commission-line">
          {commission === 0 ? (
            "You pay no fee. Bash earns a commission from the suppliers on what you pay them: nothing yet."
          ) : (
            <>
              You paid no fee. Suppliers paid Bash{" "}
              <span className="commission-amount numbers">{formatMoney(commission)}</span> in commission
              {isFinalised(state) ? "." : " so far."}
            </>
          )}
        </p>
        <p className="commission-note">
          The commission is 10 to 12% of each supplier's price, paid by the supplier out of it, never added to your
          plan.
        </p>
      </div>
    </section>
  );
}

/** Budget against cost by category, as horizontal bars with their values in words beside them. */
function BudgetByCategory() {
  const state = useEventState();
  const { categories, notAllocated } = budgetByCategory(state);
  const scale = Math.max(...categories.flatMap((c) => [c.budget, c.cost]));
  const included = getFeatures(state).filter((f) => f.includedWithVenue).map((f) => f.name);
  const allPaid = categories.every((c) => c.paid >= c.cost);

  return (
    <section aria-labelledby="budget-heading">
      <div className="section-head">
        <h2 id="budget-heading" className="section-heading">
          Budget against cost
        </h2>
        <ul className="bar-legend" aria-hidden="true">
          <li>
            <span className="swatch swatch-paid" /> Paid
          </li>
          <li>
            <span className="swatch swatch-cost" /> Cost
          </li>
          <li>
            <span className="swatch swatch-budget" /> Budget
          </li>
        </ul>
      </div>
      <p className="page-intro">
        Each category's budget is what it cost in the Agent's draft.{allPaid && " Every category is paid in full."}
      </p>
      <ul className="budget-bars">
        {categories.map((line) => (
          <BudgetBar key={line.category} line={line} scale={scale} showPaid={!allPaid} />
        ))}
      </ul>
      <p className="budget-footnote">
        <span className="numbers">{formatMoney(notAllocated)}</span> of the budget was left unallocated in the Agent's draft.
        {included.length > 0 && <> {joinNames(included)} come with the venue, at no cost.</>}
      </p>
    </section>
  );
}

function BudgetBar({ line, scale, showPaid }: { line: CategorySpend; scale: number; showPaid: boolean }) {
  const width = (amount: number) => `${(amount / scale) * 100}%`;
  const difference = line.cost - line.budget;
  return (
    <li className="budget-bar">
      <span className="budget-bar-name">{line.name}</span>
      <span className="budget-bar-track" aria-hidden="true">
        {line.budget > 0 && <span className="bar-budget" style={{ width: width(line.budget) }} />}
        <span className="bar-cost" style={{ width: width(line.cost) }} />
        {line.paid > 0 && <span className="bar-paid" style={{ width: width(line.paid) }} />}
      </span>
      {/* Each value names what it is, so "R$30.000 of R$30.000" never has to be decoded (critique F25). */}
      <span className="budget-bar-values">
        <span>
          <span className="numbers">{formatMoney(line.cost)}</span> cost
          {line.budget === 0 ? (
            <span className="budget-under"> · added, not in the Agent's draft</span>
          ) : difference === 0 ? (
            <span className="budget-under">, on budget</span>
          ) : (
            <>
              , <span className="numbers">{formatMoney(line.budget)}</span> budget
              {difference < 0 && (
                <span className="budget-under">
                  {" · "}
                  <span className="numbers">{formatMoney(-difference)}</span> under
                </span>
              )}
              {difference > 0 && (
                <span className="over-budget">
                  {" · "}
                  <TriangleExclamationPoint size={14} aria-hidden="true" />
                  <span className="numbers">{formatMoney(difference)}</span> over
                </span>
              )}
            </>
          )}
        </span>
        {/* Only what is paid is said: "Nothing paid yet" is the Paid total's, once (critique F25). */}
        {/* Once everything is paid the intro says so once, not on every row (critique 4c F20). */}
        {showPaid && line.paid > 0 && (
          <span className="budget-bar-paid">
            {line.paid >= line.cost ? (
              "Paid in full"
            ) : (
              <>
                <span className="numbers">{formatMoney(line.paid)}</span> paid
              </>
            )}
          </span>
        )}
      </span>
    </li>
  );
}

/** One nota fiscal per payment made, newest first, and the export for Ana's accountant. */
function NotasFiscais() {
  const state = useEventState();
  const [showAll, setShowAll] = useState(false);
  const notas = notasFiscais(state);
  const shown = showAll ? notas : notas.slice(0, LATEST_NOTAS);

  function exportCsv() {
    downloadCsv(`sofia-15-anos-payments-${getToday(state)}.csv`, accountantExport(state));
    announce(`Downloaded ${notas.length} payments for your accountant.`);
  }

  return (
    <section aria-labelledby="notas-heading">
      <h2 id="notas-heading" className="section-heading">
        Notas fiscais
      </h2>
      {notas.length === 0 ? (
        <p className="notas-empty">
          <ReceiptText size={16} aria-hidden="true" />
          No notas fiscais yet: every payment from the Wallet brings one, issued by the supplier.
        </p>
      ) : (
        <>
          {/* Text first, then the button (F19). */}
          <div className="action-line">
            <span>
              Every payment from the Wallet comes with a nota fiscal from the supplier:{" "}
              <span className="numbers">{notas.length}</span>
              {isFinalised(state) ? " in all" : " so far"}, newest first.
            </span>
            <button type="button" className="btn-small" onClick={exportCsv}>
              <Download size={14} aria-hidden="true" />
              Export for your accountant
            </button>
          </div>
          <TableScroll label="Notas fiscais">
            <table className="data-table notas-table">
              <caption className="visually-hidden">Notas fiscais, latest first</caption>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Nota fiscal</th>
                  <th>Supplier</th>
                  <th>Payment</th>
                  <th className="number">Amount</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((nota) => (
                  <tr key={nota.number}>
                    <td>{formatDayMonthYear(nota.date)}</td>
                    <td>
                      Nº <span className="numbers">{nota.number}</span>
                    </td>
                    <td>{nota.supplier}</td>
                    <td>
                      {nota.payment} <span className="muted-text">· {nota.feature}</span>
                    </td>
                    <td className="number numbers">{formatMoney(nota.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
          {notas.length > LATEST_NOTAS && (
            <button type="button" className="btn-small notas-toggle" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
              <ChevronDown size={14} aria-hidden="true" className={showAll ? "chevron-open" : undefined} />
              {showAll ? `Show the latest ${LATEST_NOTAS}` : `Show all ${notas.length}`}
            </button>
          )}
        </>
      )}
    </section>
  );
}

/** "Generator and Cleaning", "A, B and C". */
function joinNames(names: string[]): string {
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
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
