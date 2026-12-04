import { Link } from "react-router-dom";
import { ACTIVE_EVENT, GUARDIAN, PARTY_NIGHT, RUN_SHEET } from "../data";
import { formatLongDate } from "../dates";
import { PAYMENT_DATES, getFeature, getPaymentMode, getToday, getPaymentsDue } from "../event-state/eventState";
import { useEventState } from "../event-state/store";

/**
 * Bare Guests and run sheet. The run sheet names the chosen suppliers; the check-in count and the
 * live alert are static text that shows once the party night arrives.
 */
export default function GuestsAndRunSheet() {
  const state = useEventState();
  const partyNight = getToday(state) >= PAYMENT_DATES.partyDay;
  const mode = getPaymentMode(state);
  const due = getPaymentsDue(state).length;

  return (
    <>
      <p>
        <Link to="/platform/event">← Event overview</Link>
      </p>
      <h1>Guests and run sheet</h1>
      <p>
        {formatLongDate(ACTIVE_EVENT.date)}, {ACTIVE_EVENT.startTime} to {ACTIVE_EVENT.endTime} at{" "}
        {getFeature(state, "venue").supplier.name} · {ACTIVE_EVENT.guests} guests invited · Guest list coming soon
      </p>

      <h2>Live</h2>
      {partyNight ? (
        <>
          <p>
            <strong>QR check-in:</strong> {PARTY_NIGHT.checkedIn} of {ACTIVE_EVENT.guests} guests checked in.
          </p>
          <p>
            <strong>Alert, {PARTY_NIGHT.alert.time}:</strong> {PARTY_NIGHT.alert.text} Resolved: {PARTY_NIGHT.alert.handledBy}
          </p>
          <p>
            The Ops centre is on duty alongside {GUARDIAN.name}, Ana's Guardian. Payment mode: {mode ?? "not chosen yet"}
            {due > 0 ? `, ${due} payment${due > 1 ? "s" : ""} due now.` : ", no payments due now."}
          </p>
        </>
      ) : (
        <p>Check-in and live alerts start on the party night.</p>
      )}

      <h2>Run sheet</h2>
      <table className="data-table">
        <tbody>
          {RUN_SHEET.map((line) => {
            const feature = getFeature(state, line.featureId);
            return (
              <tr key={line.time}>
                <td>{line.time}</td>
                <td>{line.text}</td>
                <td>
                  {feature.name}: {feature.supplier.name}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
