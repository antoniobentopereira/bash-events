import { Link } from "react-router-dom";
import { ACTIVE_EVENT, PAST_EVENTS } from "../data";

export default function WorkspaceHome() {
  return (
    <>
      <h1>Ana's workspace</h1>
      <section className="event-card active">
        <p className="banner">{ACTIVE_EVENT.draftBanner}</p>
        <h2>
          <Link to="/platform/event">{ACTIVE_EVENT.name}</Link>
        </h2>
        <p>Active</p>
      </section>
      {PAST_EVENTS.map((name) => (
        <section key={name} className="event-card past">
          <h2>{name}</h2>
          <p>Past event</p>
        </section>
      ))}
    </>
  );
}
