import { ArrowRight, Bot, CalendarCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { ACTIVE_EVENT, PAST_EVENTS } from "../data";

export default function WorkspaceHome() {
  return (
    <>
      <h1>Ana's workspace</h1>
      <section className="card-party event-card-active">
        <p className="draft-banner">
          <Bot size={16} aria-hidden="true" />
          {ACTIVE_EVENT.draftBanner}
        </p>
        <h2>
          <Link to="/platform/event">
            {ACTIVE_EVENT.name}
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </h2>
        <p className="event-card-state">Active</p>
      </section>
      <div className="past-events">
        {PAST_EVENTS.map((name) => (
          <section key={name} className="card event-card-past">
            <h2>{name}</h2>
            <p>
              <CalendarCheck size={16} aria-hidden="true" />
              Past event
            </p>
          </section>
        ))}
      </div>
    </>
  );
}
