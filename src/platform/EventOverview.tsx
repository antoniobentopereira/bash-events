import { ArrowRight, Box, MessageCircle, Phone, Sparkles, TriangleExclamationPoint } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ACTIVE_EVENT, GUARDIAN, GUARDIAN_TIP } from "../data";
import { formatLongDate } from "../dates";
import {
  applyGuardianTip,
  canChoose,
  confirmFeature,
  daysToParty,
  getFeatures,
  getPaymentMode,
  guardianTipSaving,
  guardianTipStatus,
  isEventReady,
  paySinal,
  planTotal,
  readyCount,
  requestFeature,
  budgetGap,
  canPaySinal,
  type Feature,
} from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { useRingedFeature } from "../tour/tourStore";
import { BackLink } from "../ui/BackLink";
import { DemoButton } from "../ui/DemoButton";
import { PaymentStatusBadge, StatusBadge } from "../ui/StatusBadge";
import { announce } from "../ui/Announcer";

export default function EventOverview() {
  const state = useEventState();
  const { ready, total } = readyCount(state);
  const days = daysToParty(state);
  // At the venue Choice point the venue's supplier link gets the ring; the Guardian's tip has its own.
  const ringedFeature = useRingedFeature();
  const ringsSupplier = (featureId: string) => ringedFeature === featureId && featureId !== GUARDIAN_TIP.featureId;
  // The sidebar's Guardian avatar lands here (until the Guardian panel exists in 4b): show and focus her card.
  const { state: arrival } = useLocation();
  const guardianHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (arrival?.focus !== "guardian") return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    guardianHeading.current?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    guardianHeading.current?.focus({ preventScroll: true });
  }, [arrival]);

  return (
    <>
      <BackLink to="/platform">Workspace home</BackLink>
      <header className="event-header">
        <h1>{ACTIVE_EVENT.name}</h1>
        <p className="event-meta">
          {ACTIVE_EVENT.guests} guests · {ACTIVE_EVENT.place} · Budget{" "}
          <span className="numbers">{formatMoney(ACTIVE_EVENT.budget)}</span>
        </p>
        <p className="countdown">
          <strong>
            <span className="numbers">{days}</span> days to go
          </strong>{" "}
          until {formatLongDate(ACTIVE_EVENT.date)}, {ACTIVE_EVENT.startTime}
        </p>
        <p>
          {ready} of {total} features Ready · {isEventReady(state) ? "Event ready" : "Event not ready yet"}
        </p>
        <p>
          Plan total <span className="numbers">{formatMoney(planTotal(state))}</span> ·{" "}
          <BudgetGap amount={budgetGap(state)} /> · Payment mode: {getPaymentMode(state) ?? "not chosen yet"}
        </p>
      </header>

      <section className="card studio-preview">
        <h2>
          <Box size={18} aria-hidden="true" />
          Studio preview
        </h2>
        <p>A 3D view of the event before it exists.</p>
        <Link to="/platform/studio" className="btn">
          View in Studio
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <section className="card guardian-card">
        <h2 ref={guardianHeading} tabIndex={-1}>
          Your named Guardian
        </h2>
        <p>
          <strong>{GUARDIAN.name}</strong>
        </p>
        <GuardianTip />
        <div className="button-row">
          <button type="button" disabled>
            <MessageCircle size={16} aria-hidden="true" />
            Chat (coming soon)
          </button>
          <button type="button" disabled>
            <Phone size={16} aria-hidden="true" />
            Call (coming soon)
          </button>
        </div>
      </section>

      <h2 className="section-heading">Features</h2>
      <div className="table-scroll">
        <table className="data-table features">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Supplier</th>
              <th className="number">Price</th>
              <th>Feature status</th>
              <th>Payment status</th>
              <th>
                <span className="visually-hidden">Next step</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {getFeatures(state).map((feature) => (
              <tr key={feature.id}>
                <td>{feature.name}</td>
                <td>
                  <Link
                    to={`/platform/marketplace/${feature.id}`}
                    className={ringsSupplier(feature.id) ? "choice-target" : undefined}
                  >
                    {feature.choiceName}
                  </Link>
                </td>
                <td className="number">
                  {feature.includedWithVenue ? <span className="included">Included with venue</span> : formatMoney(feature.price)}
                </td>
                <td>
                  <StatusBadge status={feature.status} />
                </td>
                <td>
                  <PaymentStatusBadge status={feature.paymentStatus} />
                </td>
                <td>
                  <NextStep feature={feature} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function BudgetGap({ amount }: { amount: number }) {
  if (amount >= 0) {
    return (
      <>
        <span className="numbers">{formatMoney(amount)}</span> under the budget
      </>
    );
  }
  return (
    <span className="over-budget">
      <TriangleExclamationPoint size={16} aria-hidden="true" />
      <span className="numbers">{formatMoney(-amount)}</span> over the budget
    </span>
  );
}

/** The Guardian's tip: Apply leads to the Sound marketplace to pick the smaller system. */
function GuardianTip() {
  const state = useEventState();
  const navigate = useNavigate();
  const status = guardianTipStatus(state);
  const marketplace = `/platform/marketplace/${GUARDIAN_TIP.featureId}`;
  const tooLate = status !== "Done" && !canChoose(state, GUARDIAN_TIP.featureId);
  const ring = useRingedFeature() === GUARDIAN_TIP.featureId ? " choice-target" : "";

  const tip = (
    <p className="guardian-tip-text">
      <Sparkles size={16} aria-hidden="true" />
      <span>
        <strong>Tip:</strong> {GUARDIAN_TIP.text}
      </span>
    </p>
  );

  if (tooLate) {
    return (
      <div className="guardian-tip">
        {tip}
        <p>Sound is already requested, so this tip can no longer be applied.</p>
      </div>
    );
  }

  return (
    <div className="guardian-tip">
      {tip}
      {status === "Open" && (
        <button
          type="button"
          className={`btn-primary${ring}`}
          onClick={() => {
            act(applyGuardianTip);
            announce("Tip applied. Pick the smaller sound system.");
            navigate(marketplace);
          }}
        >
          Apply
        </button>
      )}
      {status === "Applied" && (
        <Link to={marketplace} className={`btn btn-primary${ring}`}>
          Pick the smaller sound system
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
      {status === "Done" && (
        <p>
          Applied: the smaller sound system saves <span className="numbers">{formatMoney(guardianTipSaving())}</span>.
          The plan is now <BudgetGap amount={budgetGap(state)} />.
        </p>
      )}
    </div>
  );
}

/** The one booking step Ana can take on a feature right now. */
function NextStep({ feature }: { feature: Feature }) {
  const state = useEventState();
  switch (feature.status) {
    case "Not booked":
      return (
        <button type="button" className="btn-small" onClick={() => {
            act(requestFeature, feature.id);
            announce(`${feature.name}: contract signed, awaiting confirmation.`);
          }}>
          Request and sign Standard contract
        </button>
      );
    case "Awaiting confirmation":
      // A stand-in for the supplier confirming on their side of the Platform.
      return <DemoButton onClick={() => {
            act(confirmFeature, feature.id);
            announce(`${feature.name}: the supplier confirmed.`);
          }}>Supplier confirms</DemoButton>;
    case "Sinal needed":
      if (!canPaySinal(state, feature.id)) {
        return (
          <Link to="/platform/wallet">
            Fund the Wallet to pay the sinal (<span className="numbers">{formatMoney(feature.sinal)}</span>)
          </Link>
        );
      }
      return (
        <button type="button" className="btn-small" onClick={() => {
            act(paySinal, feature.id);
            announce(`${feature.name}: sinal paid, the feature is Ready.`);
          }}>
          <span>
            Pay sinal from the Wallet (<span className="numbers">{formatMoney(feature.sinal)}</span>)
          </span>
        </button>
      );
    case "Ready":
      return null;
  }
}
