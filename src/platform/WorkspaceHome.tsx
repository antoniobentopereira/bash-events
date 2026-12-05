import { ArrowRight, Bot, CalendarCheck, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { ACTIVE_EVENT, PAST_EVENTS } from "../data";
import { isDraftReviewed, looksGood } from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { announce } from "../ui/Announcer";

export default function WorkspaceHome() {
  const reviewed = isDraftReviewed(useEventState());
  return (
    <>
      <h1>Ana's workspace</h1>
      <section className="card-party event-card-active">
        <div className="draft-banner-row">
          <p className="draft-banner">
            {reviewed ? <Check size={16} aria-hidden="true" /> : <Bot size={16} aria-hidden="true" />}
            {reviewed ? ACTIVE_EVENT.draftReviewedBanner : ACTIVE_EVENT.draftBanner}
          </p>
          {!reviewed && (
            <button
              type="button"
              className="btn-small btn-on-dark"
              onClick={() => {
                act(looksGood);
                announce("Draft reviewed. Next step: review and sign all.");
              }}
            >
              Looks good
            </button>
          )}
        </div>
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
