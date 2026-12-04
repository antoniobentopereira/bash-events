import { CircleCheck, Headset, Info, Siren } from "lucide-react";
import { ACTIVE_EVENT, GUARDIAN, PARTY_NIGHT, RUN_SHEET } from "../data";
import { formatLongDate } from "../dates";
import { PAYMENT_DATES, getFeature, getPaymentMode, getToday, getPaymentsDue } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { BackLink } from "../ui/BackLink";

/**
 * Guests and run sheet. The run sheet names the chosen suppliers; the check-in count and the
 * live alert are static text that shows once the party night arrives.
 */
export default function GuestsAndRunSheet() {
  const state = useEventState();
  const partyNight = getToday(state) >= PAYMENT_DATES.partyDay;
  const mode = getPaymentMode(state);
  const due = getPaymentsDue(state).length;

  return (
    <>
      <BackLink />
      <h1>Guests and run sheet</h1>
      <p className="page-intro">
        {formatLongDate(ACTIVE_EVENT.date)}, {ACTIVE_EVENT.startTime} to {ACTIVE_EVENT.endTime} at{" "}
        {getFeature(state, "venue").supplier.name} · {ACTIVE_EVENT.guests} guests invited · Guest list coming soon
      </p>

      <h2 className="section-heading">Live</h2>
      {partyNight ? (
        <section className="card-party live-card" aria-label="Live on the party night">
          <div className="checkin">
            <span className="stat-label">QR check-in</span>
            <span className="checkin-count">
              <span className="numbers">{PARTY_NIGHT.checkedIn}</span>
              <span className="checkin-total">
                of <span className="numbers">{ACTIVE_EVENT.guests}</span> guests checked in
              </span>
            </span>
            <span className="checkin-bar" aria-hidden="true">
              <span style={{ width: `${(PARTY_NIGHT.checkedIn / ACTIVE_EVENT.guests) * 100}%` }} />
            </span>
          </div>

          <div className="live-alert">
            <p className="live-alert-head">
              <span className="alert-label">
                <Siren size={14} aria-hidden="true" />
                Alert
              </span>
              <span className="numbers">{PARTY_NIGHT.alert.time}</span>
            </p>
            <p>{PARTY_NIGHT.alert.text}</p>
            <p className="live-alert-resolved">
              <CircleCheck size={16} aria-hidden="true" />
              <span>
                <strong>Resolved:</strong> {PARTY_NIGHT.alert.handledBy}
              </span>
            </p>
          </div>

          <p className="live-ops">
            <Headset size={16} aria-hidden="true" />
            <span>
              The Ops centre is on duty alongside {GUARDIAN.name}, Ana's Guardian. Payment mode: {mode ?? "not chosen yet"}
              {due > 0 ? `, ${due} payment${due > 1 ? "s" : ""} due now.` : ", no payments due now."}
            </span>
          </p>
        </section>
      ) : (
        <p className="notice">
          <Info size={16} aria-hidden="true" />
          Check-in and live alerts start on the party night.
        </p>
      )}

      <h2 className="section-heading">Run sheet</h2>
      <div className="table-scroll">
        <table className="data-table run-sheet">
          <thead>
            <tr>
              <th>Time</th>
              <th>What happens</th>
              <th>Who</th>
            </tr>
          </thead>
          <tbody>
            {RUN_SHEET.map((line) => {
              const feature = getFeature(state, line.featureId);
              return (
                <tr key={line.time}>
                  <td className="numbers run-time">{line.time}</td>
                  <td className="strong">{line.text}</td>
                  <td>
                    {feature.name}: {feature.supplier.name}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
