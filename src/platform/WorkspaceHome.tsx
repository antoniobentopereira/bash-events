import { ArrowRight, Bot, CalendarCheck, CircleArrowRight, PartyPopper, Users } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ACTIVE_EVENT, PAST_EVENTS } from "../data";
import { formatLongDate } from "../dates";
import { daysToParty, eventPhases, getFeatures, isDraftReviewed, looksGood, nextStep } from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { useTourHold } from "../tour/tourStore";
import { announce } from "../ui/Announcer";
import { AiPicture, PhotoView } from "../visuals/SupplierPicture";
import { visualFor } from "../visuals/visuals";

function countdownText(days: number): string {
  if (days < 0) return `Party was ${formatLongDate(ACTIVE_EVENT.date)}`;
  if (days === 0) return `Party day, from ${ACTIVE_EVENT.startTime}`;
  return `${days} ${days === 1 ? "day" : "days"} to go`;
}

export default function WorkspaceHome() {
  const state = useEventState();
  const reviewed = isDraftReviewed(state);
  // In the Tour, Looks good is done by the venue Choice point (critique 4c F1).
  const looksGoodHeld = useTourHold("looksGood");
  const [planAgain, setPlanAgain] = useState<string | null>(null);
  const phases = eventPhases(state);
  const nowPhase = phases.find((p) => p.marker === "now")?.phase;
  const step = nextStep(state);
  const venue = getFeatures(state).find((f) => f.category === "venue")?.supplier;
  const venuePhoto = venue ? (() => { const v = visualFor(venue); return v.kind === "photo" ? v.photos[0] : null; })() : null;
  return (
    <>
      <h1>Your workspace</h1>
      <section className="card-party event-card-active" aria-labelledby="active-event-title">
        {venuePhoto && <PhotoView photo={venuePhoto} className="event-card-photo" priority sizes="(min-width: 60rem) 20rem, calc(100vw - 3rem)" />}
        <div className="event-card-body">
          {/* The Agent's draft until Ana reviews it; then the Next step, so the card says what to do now (F6, F26). */}
          <p className="draft-banner">
            {!reviewed ? (
              <>
                <Bot size={16} aria-hidden="true" />
                {ACTIVE_EVENT.draftBanner}
              </>
            ) : step === "All done" ? (
              <>
                <PartyPopper size={16} aria-hidden="true" />
                Wrapped up: every supplier is paid
              </>
            ) : (
              <>
                <CircleArrowRight size={16} aria-hidden="true" />
                Next step: {step}
              </>
            )}
          </p>
          <h2 id="active-event-title">
            <Link to="/platform/event">
              {ACTIVE_EVENT.name}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </h2>
          <p className="event-card-state">
            <strong>{countdownText(daysToParty(state))}</strong>
            <span aria-hidden="true"> · </span>
            {venue ? venue.name : "Venue not chosen"}
          </p>
          {/* Once every phase is done the event is closed, not Active (critique 4c F19). */}
          <p className="event-card-state">
            {nowPhase ? (
              <>
                Active · Event phase: <strong>{nowPhase}</strong>
              </>
            ) : (
              <>
                Closed · Event phases: <strong>all done</strong>
              </>
            )}
          </p>
          {/* Text first, then the button (F19): the draft's details above, Looks good under them. */}
          {!reviewed && looksGoodHeld && (
            <p className="event-card-action">
              <span>Choosing the venue, at step {looksGoodHeld}, tells Bash the draft looks good.</span>
            </p>
          )}
          {!reviewed && !looksGoodHeld && (
            <p className="event-card-action">
              <span>Checked the venue and suppliers?</span>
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
            </p>
          )}
        </div>
      </section>
      <h2 className="past-heading">Past events</h2>
      <div className="past-events">
        {PAST_EVENTS.map((event) => (
          <section key={event.id} className="card event-card-past">
            <AiPicture id={event.cover} className="event-card-cover" />
            <h3>{event.name}</h3>
            <p>
              <CalendarCheck size={16} aria-hidden="true" />
              {formatLongDate(event.date)}
            </p>
            <p>
              <Users size={16} aria-hidden="true" />
              {event.guests} guests · <span className="numbers">{formatMoney(event.total)}</span>
            </p>
            <button type="button" className="btn-small" aria-expanded={planAgain === event.id} onClick={() => setPlanAgain(planAgain === event.id ? null : event.id)}>
              Plan it again
            </button>
            {planAgain === event.id && (
              <p className="notice" role="status">
                Coming soon: your Agent will start a new draft from this event.
              </p>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
