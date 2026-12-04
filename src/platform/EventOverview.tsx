import { Link } from "react-router-dom";
import { ACTIVE_EVENT, GUARDIAN } from "../data";
import { formatLongDate } from "../dates";
import {
  confirmFeature,
  daysToParty,
  getFeatures,
  isEventReady,
  paySinal,
  readyCount,
  requestFeature,
  type Feature,
} from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";

export default function EventOverview() {
  const state = useEventState();
  const { ready, total } = readyCount(state);
  const days = daysToParty(state);

  return (
    <>
      <p>
        <Link to="/platform">← Workspace home</Link>
      </p>
      <h1>{ACTIVE_EVENT.name}</h1>
      <p>
        {ACTIVE_EVENT.guests} guests · {ACTIVE_EVENT.place} · Budget {formatMoney(ACTIVE_EVENT.budget)}
      </p>
      <p className="countdown">
        <strong>{days} days to go</strong> until {formatLongDate(ACTIVE_EVENT.date)}, {ACTIVE_EVENT.startTime}
      </p>
      <p>
        {ready} of {total} features Ready · {isEventReady(state) ? "Event ready" : "Event not ready yet"}
      </p>

      <section className="studio-preview">
        <h2>Studio preview</h2>
        <p>A 3D view of the event before it exists.</p>
        <Link to="/platform/studio">View in Studio</Link>
      </section>

      <section className="guardian-card">
        <h2>Your Guardian</h2>
        <p>
          <strong>{GUARDIAN.name}</strong>, {GUARDIAN.tier} tier
        </p>
        <p>Tips: coming soon.</p>
        <button type="button" disabled>
          Chat (coming soon)
        </button>{" "}
        <button type="button" disabled>
          Call (coming soon)
        </button>
      </section>

      <h2>Features</h2>
      <table className="features">
        <thead>
          <tr>
            <th>Feature</th>
            <th>Supplier</th>
            <th>Price</th>
            <th>Feature status</th>
            <th>Payment status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {getFeatures(state).map((feature) => (
            <tr key={feature.id}>
              <td>{feature.name}</td>
              <td>{feature.supplier.name}</td>
              <td>{feature.includedWithVenue ? "Included with venue" : formatMoney(feature.price)}</td>
              <td>{feature.status}</td>
              <td>{feature.paymentStatus}</td>
              <td>
                <NextStep feature={feature} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/** The one booking step Ana can take on a feature right now. */
function NextStep({ feature }: { feature: Feature }) {
  switch (feature.status) {
    case "Not booked":
      return (
        <button type="button" onClick={() => act(requestFeature, feature.id)}>
          Request and sign Standard contract
        </button>
      );
    case "Awaiting confirmation":
      // A stand-in for the supplier confirming on their side of the Platform.
      return (
        <button type="button" onClick={() => act(confirmFeature, feature.id)}>
          Supplier confirms
        </button>
      );
    case "Sinal needed":
      return (
        <button type="button" onClick={() => act(paySinal, feature.id)}>
          Pay sinal ({formatMoney(feature.sinal)})
        </button>
      );
    case "Ready":
      return null;
  }
}
