import { ArrowRight, Box, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { ACTIVE_EVENT, GUARDIAN, GUARDIAN_INITIALS, GUARDIAN_TIP } from "../data";
import { formatLongDate } from "../dates";
import {
  daysToParty,
  getFeatures,
  getPaymentMode,
  isEventReady,
  isFinalised,
  partyMoment,
  planTotal,
  readyCount,
  budgetGap,
} from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { studioSummary } from "../event-state/studioScene";
import { formatMoney } from "../format";
import { useRingedFeature } from "../tour/tourStore";
import { BackLink } from "../ui/BackLink";
import { IncludedPrice, PaymentStatusBadge, StatusBadge } from "../ui/StatusBadge";
import { InfoPopover } from "../ui/InfoPopover";
import { GuardianTip } from "./GuardianTip";
import { featureMarketplacePath } from "./marketplace/links";
import { PortraitAvatar } from "../visuals/SupplierPicture";
import { useOpenGuardianPanel } from "./GuardianPanel";
import { BudgetGap } from "./BudgetGap";
import { ContractButton } from "./ContractDrawer";
import { NextStepCard } from "./NextStepCard";
import { TableScroll } from "../ui/TableScroll";
import { StackLabel } from "../ui/StackLabel";

export default function EventOverview() {
  const state = useEventState();
  // At the venue Choice point the venue's supplier link gets the ring; the Guardian's tip has its own.
  const ringedFeature = useRingedFeature();
  const ringsSupplier = (featureId: string) => ringedFeature === featureId && featureId !== GUARDIAN_TIP.featureId;
  const openGuardianPanel = useOpenGuardianPanel();
  const studio = studioSummary(state);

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
          <NextStepCard />
          <section className="card studio-preview">
            <Box size={20} aria-hidden="true" />
            <div>
              <h2>Studio preview</h2>
              <p className="studio-preview-venue">
                {studio.venueName} in 3D, with your {studio.features} features
              </p>
              <p>
                {
                  {
                    before: "Walk through the party before it exists.",
                    night: "Walk through tonight's party.",
                    after: "Walk through the party again.",
                  }[partyMoment(state)]
                }
              </p>
            </div>
            <Link to="/platform/studio" className="btn">
              View in Studio
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </section>
        </div>

        <section className="card guardian-card" aria-labelledby="guardian-title">
          <h2 id="guardian-title">
            Your named Guardian
          </h2>
          <p className="guardian-name">
            <PortraitAvatar id="juliana" initials={GUARDIAN_INITIALS} />
            <strong>{GUARDIAN.name}</strong>
            <InfoPopover term="Named Guardian" />
          </p>
          <GuardianTip />
          <div className="button-row">
            <button type="button" className="btn-small" aria-haspopup="dialog" onClick={(e) => openGuardianPanel(e.currentTarget)}>
              <MessageCircle size={16} aria-hidden="true" />
              Chat
            </button>
            <button
              type="button"
              className="btn-small"
              aria-haspopup="dialog"
              onClick={(e) => openGuardianPanel(e.currentTarget, { call: true })}
            >
              <Phone size={16} aria-hidden="true" />
              Call
            </button>
          </div>
        </section>
      </div>

      <h2 className="section-heading features-heading">
        Features
      </h2>
      <TableScroll label="Features">
        <table className="data-table features stack-table">
          <caption className="visually-hidden">Event features, with their supplier, status and payments</caption>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Supplier</th>
              <th className="number">Price</th>
              <th>Feature status</th>
              <th>Payment status</th>
            </tr>
          </thead>
          <tbody>
            {getFeatures(state).map((feature) => (
              <tr key={feature.id}>
                <td>
                  <ContractButton feature={feature} />
                </td>
                <td data-label="Supplier">
                  <Link
                    to={featureMarketplacePath(feature)}
                    className={ringsSupplier(feature.id) ? "choice-target" : undefined}
                  >
                    {feature.choiceName}
                  </Link>
                </td>
                <td className="number" data-label="Price">
                  {/* The Supplier column already says "Included with venue": a dash here, not the words twice (critique F24). */}
                  {feature.includedWithVenue ? <IncludedPrice className="included" /> : formatMoney(feature.price)}
                </td>
                <td className="stack-status">
                  <StackLabel>Feature status</StackLabel>
                  <StatusBadge status={feature.status} />
                </td>
                <td data-label="Payment status">
                  {/* Sinal needed already says money is due, in red: one red badge per row (critique F4). */}
                  {feature.status === "Sinal needed" ? (
                    <span className="row-status">Sinal first</span>
                  ) : (
                    <PaymentStatusBadge status={feature.paymentStatus} />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableScroll>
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
          <span className="vital-note">
            {partyMoment(state) === "after"
              ? "The party happened"
              : !isEventReady(state)
                ? "Event not ready yet"
                : partyMoment(state) === "night"
                  ? "Ready for tonight"
                  : "The event is ready"}
          </span>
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
          <span className="vital-note">
            {isFinalised(state) ? "Closed with the event" : getPaymentMode(state) ? "Change it in the Wallet" : "Choose it in the Wallet"}
          </span>
        </dd>
      </div>
    </dl>
  );
}
