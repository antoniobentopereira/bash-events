import { ArrowRight, Box, MessageCircle, Phone, Sparkles, TriangleExclamationPoint } from "lucide-react";
import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ACTIVE_EVENT, GUARDIAN, GUARDIAN_INITIALS, GUARDIAN_TIP } from "../data";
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
import { InfoPopover } from "../ui/InfoPopover";
import { useArrivalFocus } from "../ui/useArrivalFocus";
import { NextStepCard } from "./NextStepCard";

export default function EventOverview() {
  const state = useEventState();
  // At the venue Choice point the venue's supplier link gets the ring; the Guardian's tip has its own.
  const ringedFeature = useRingedFeature();
  const ringsSupplier = (featureId: string) => ringedFeature === featureId && featureId !== GUARDIAN_TIP.featureId;
  // The sidebar's Guardian avatar lands here (until the Guardian panel exists in 4b): show and focus her card.
  const guardianHeading = useArrivalFocus<HTMLHeadingElement>("guardian");
  const featuresHeading = useRef<HTMLHeadingElement>(null);

  return (
    <>
      <BackLink to="/platform">Workspace home</BackLink>
      <header className="event-header">
        <h1>{ACTIVE_EVENT.name}</h1>
        <p className="event-meta">
          {ACTIVE_EVENT.guests} guests · {ACTIVE_EVENT.place}
        </p>
      </header>

      <Vitals />

      <div className="overview-top">
        <div className="overview-main">
          <NextStepCard featuresHeading={featuresHeading} />
          <section className="card studio-preview">
            <Box size={20} aria-hidden="true" />
            <div>
              <h2>Studio preview</h2>
              <p>Walk through the party in 3D before it exists.</p>
            </div>
            <Link to="/platform/studio" className="btn">
              View in Studio
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </section>
        </div>

        <section className="card guardian-card" aria-labelledby="guardian-title">
          <h2 id="guardian-title" ref={guardianHeading} tabIndex={-1}>
            Your named Guardian
          </h2>
          <p className="guardian-name">
            <span className="avatar" aria-hidden="true">
              {GUARDIAN_INITIALS}
            </span>
            <strong>{GUARDIAN.name}</strong>
            <InfoPopover term="Named Guardian" />
          </p>
          <GuardianTip />
          <div className="button-row">
            <button type="button" className="btn-small" disabled>
              <MessageCircle size={16} aria-hidden="true" />
              Chat (coming soon)
            </button>
            <button type="button" className="btn-small" disabled>
              <Phone size={16} aria-hidden="true" />
              Call (coming soon)
            </button>
          </div>
        </section>
      </div>

      <h2 ref={featuresHeading} tabIndex={-1} className="section-heading features-heading">
        Features
      </h2>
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
                <span className="visually-hidden">Booking action</span>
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
                  <BookingAction feature={feature} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/** The numbers that matter first: countdown, readiness, plan against budget, Payment mode. */
function Vitals() {
  const state = useEventState();
  const days = daysToParty(state);
  const { ready, total } = readyCount(state);
  const gap = budgetGap(state);
  return (
    <dl className="vitals">
      <div>
        <dt>Countdown</dt>
        <dd>
          <span className="vital-value">
            {days > 0 ? (
              <>
                <span className="numbers">{days}</span> days to go
              </>
            ) : days === 0 ? (
              "Tonight"
            ) : (
              "The party is over"
            )}
          </span>
          <span className="vital-note">
            {formatLongDate(ACTIVE_EVENT.date)}, {ACTIVE_EVENT.startTime}
          </span>
        </dd>
      </div>
      <div>
        <dt>Readiness</dt>
        <dd>
          <span className="vital-value">
            <span className="numbers">{ready}</span> of <span className="numbers">{total}</span> Ready
          </span>
          <span className="vital-note">{isEventReady(state) ? "The event is ready" : "Event not ready yet"}</span>
        </dd>
      </div>
      <div>
        <dt>Plan against budget</dt>
        <dd>
          <span className="vital-value numbers">{formatMoney(planTotal(state))}</span>
          <span className="vital-note">
            {gap >= 0 ? (
              <>
                <span className="numbers">{formatMoney(gap)}</span> under <span className="numbers">{formatMoney(ACTIVE_EVENT.budget)}</span>
              </>
            ) : (
              <BudgetGap amount={gap} />
            )}
          </span>
        </dd>
      </div>
      <div>
        <dt>
          Payment mode <InfoPopover term="Payment mode" />
        </dt>
        <dd>
          <span className="vital-value">{getPaymentMode(state) ?? "Not chosen yet"}</span>
          <span className="vital-note">{getPaymentMode(state)
              ? "Change it in the Wallet"
              : isEventReady(state)
                ? "Choose it in the Wallet"
                : "Chosen once every feature is Ready"}</span>
        </dd>
      </div>
    </dl>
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
          className={ring.trim() || undefined}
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
        <Link to={marketplace} className={`btn${ring}`}>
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

/** The one booking step Ana can take on a feature right now (its row action). */
function BookingAction({ feature }: { feature: Feature }) {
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
