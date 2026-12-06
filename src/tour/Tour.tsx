import { ArrowLeft, ArrowRight, Check, Compass, Hourglass, MessageCircle, MousePointerClick, RotateCcw, Smartphone, Bot, X } from "lucide-react";
import { forwardRef, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ACTIVE_EVENT, OPENING_DATE } from "../data";
import { formatLongDate } from "../dates";
import { getFeature, partyInNumbers, venueName } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { useOpenGuardianPanel } from "../platform/GuardianPanel";
import { formatMoney } from "../format";
import { PhotoView } from "../visuals/SupplierPicture";
import { visualFor } from "../visuals/visuals";
import { ACTION_POINTS, actionPointAt, awaitsAction, canLeaveStep, tourStep, TOUR_STEPS } from "./tourScript";
import { continueTour, endTour, exitTour, nextStep, previousStep, startTour, useTour } from "./tourStore";

/**
 * Take the tour / Continue tour, in the Platform's top bar. Hidden while the Tour is showing; when
 * the Tour ends or is left, focus comes back here (the caption that had it is gone).
 */
export function TourButton() {
  const tour = useTour();
  const button = useRef<HTMLButtonElement>(null);
  const wasOn = useRef(tour.mode === "on");
  useEffect(() => {
    if (wasOn.current && tour.mode !== "on") button.current?.focus();
    wasOn.current = tour.mode === "on";
  }, [tour.mode]);
  if (tour.mode === "on") return null;
  const exited = tour.mode === "exited";
  return (
    <button ref={button} type="button" className="btn-on-dark" onClick={exited ? continueTour : startTour}>
      <Compass size={16} aria-hidden="true" />
      {exited ? "Continue tour" : "Take the tour"}
    </button>
  );
}

/** Keeps the screen on the current step, answers the arrow keys, and shows the caption box and intro pop-up. */
export function TourController() {
  const tour = useTour();
  const state = useEventState();
  const navigate = useNavigate();
  const handledVisit = useRef(tour.visit);
  const caption = useRef<HTMLElement>(null);

  const on = tour.mode === "on";
  const step = tourStep(tour.step);
  const canLeave = canLeaveStep(state, tour.step, tour.choices);

  // Arriving at a step shows its screen.
  useEffect(() => {
    if (!on || handledVisit.current === tour.visit) return;
    handledVisit.current = tour.visit;
    navigate(step.screen);
  }, [on, tour.visit, step.screen, navigate]);

  // Starting or continuing the Tour removes the button that had focus: the caption takes it. So does the closing card when it appears (and the caption when Back returns to step 14).
  useEffect(() => {
    if (on) caption.current?.focus({ preventScroll: true });
  }, [on, tour.closing]);

  // → and ← work as Next and Back, except while typing in a field or inside a dialog (and → never
  // ends the Tour: "Explore Bash yourself" is a button press).
  useEffect(() => {
    if (!on) return;
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const focused = event.target instanceof Element ? event.target : null;
      if (focused?.closest("input, textarea, select, [contenteditable], dialog, [role='dialog']")) return;
      if (document.querySelector("dialog[open]")) return;
      // Handled here, so the key does not also scroll the page or a table.
      event.preventDefault();
      if (event.key === "ArrowLeft") previousStep();
      else if (!tour.closing) nextStep();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [on, tour.closing]);

  // A Choice point's ring must be seen: if its target is off screen or behind the caption, bring it
  // to the middle of the screen (after the screen has rendered).
  const { pathname } = useLocation();
  useEffect(() => {
    if (!on || tour.closing) return;
    const frame = requestAnimationFrame(() => {
      const target = document.querySelector(".choice-target");
      const caption = document.querySelector(".tour-caption");
      if (!target) return;
      const { top, bottom } = target.getBoundingClientRect();
      const visibleBottom = caption ? caption.getBoundingClientRect().top : window.innerHeight;
      if (top >= 0 && bottom <= visibleBottom) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [on, tour.closing, tour.visit, pathname]);

  if (!on) return null;

  // An Action point says "Your turn" (approving payments is one only under Ask me first).
  const actionPointKind = actionPointAt(state, tour.step);
  const actionPoint = actionPointKind ? ACTION_POINTS[actionPointKind] : null;
  const awaiting = awaitsAction(state, tour.step);

  if (tour.closing) return <ClosingCard ref={caption} />;

  return (
    <>
      {step.intro && <IntroClip />}
      {step.timeJump && <TimeJump key={tour.visit} />}
      <aside ref={caption} tabIndex={-1} className="tour-caption" aria-label="Tour">
        {/* Read out when the step changes or the Tour starts waiting on a choice. */}
        <div className="tour-text" aria-live="polite">
          <p className="tour-progress">
            <span>
              Tour · step <span className="numbers">{tour.step}</span> of <span className="numbers">{TOUR_STEPS.length}</span>
            </span>
            {step.choice && <span className="tour-choice-tag">Choice point</span>}
            {actionPoint && <span className="tour-choice-tag">Your turn</span>}
          </p>
          <div className="tour-bar" aria-hidden="true">
            <span style={{ width: `${(tour.step / TOUR_STEPS.length) * 100}%` }} />
          </div>
          <p className="tour-caption-text">{step.caption}</p>
          {tour.confirmation ? (
            <p className="tour-waiting">
              <Check size={16} aria-hidden="true" />
              {tour.confirmation}
            </p>
          ) : (
            !canLeave && (
              <p className="tour-waiting">
                <MousePointerClick size={16} aria-hidden="true" />
                {awaiting && actionPoint ? actionPoint.waiting : "Waiting for your choice in the screen above."}
              </p>
            )
          )}
        </div>
        <div className="tour-controls">
          <button type="button" className="btn-on-dark" onClick={previousStep} disabled={tour.step === 1}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back
          </button>
          <button type="button" className="btn-primary" onClick={nextStep} disabled={!canLeave}>
            Next
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <button type="button" className="btn-on-dark" onClick={exitTour}>
            <X size={16} aria-hidden="true" />
            Exit
          </button>
        </div>
      </aside>
    </>
  );
}

/**
 * The closing card (not a 15th step): the party in numbers read from the event state, three things
 * to try, and how to leave. Every way out ends the Tour and leaves the event state as it is.
 */
const ClosingCard = forwardRef<HTMLElement>(function ClosingCard(_, ref) {
  const state = useEventState();
  const navigate = useNavigate();
  const openGuardianPanel = useOpenGuardianPanel();
  const { came, suppliersPaid, under, ratings, venueExtra } = partyInNumbers(state);
  // One warm picture: the venue the visitor chose, where the party happened.
  const venueVisual = visualFor(getFeature(state, "venue").supplier);
  const venuePhoto = venueVisual.kind === "photo" ? venueVisual.photos[0] : null;

  function leaveTo(path: string) {
    endTour();
    navigate(path);
  }

  return (
    <aside ref={ref} tabIndex={-1} className="tour-caption tour-closing" aria-labelledby="tour-closing-title">
      {venuePhoto && <PhotoView photo={venuePhoto} className="tour-closing-photo" sizes="(min-width: 60rem) 18rem, calc(100vw - 4rem)" />}
      <div className="tour-closing-content">
      <p className="tour-progress">Tour · the end</p>
      <h2 id="tour-closing-title" className="tour-closing-title">
        Sofia's party happened.
      </h2>
      <dl className="tour-numbers">
        <div>
          <dt>Guests came</dt>
          <dd className="numbers">{came}</dd>
        </div>
        <div>
          <dt>Suppliers paid</dt>
          <dd className="numbers">{suppliersPaid}</dd>
        </div>
        {under >= 0 && (
          <div>
            <dt>Under budget</dt>
            <dd className="numbers">{formatMoney(under)}</dd>
          </div>
        )}
        <div>
          <dt>Ratings given</dt>
          <dd className="numbers">{ratings}</dd>
        </div>
      </dl>
      {/* Over budget is a sentence with its cause, never a bare headline number (critique F3). */}
      {under < 0 && (
        <p className="tour-budget-note">
          The plan ended <span className="numbers">{formatMoney(-under)}</span> over budget
          {venueExtra > 0 ? (
            <>
              : {venueName(state)} costs <span className="numbers">{formatMoney(venueExtra)}</span> more than the Agent's pick.
            </>
          ) : (
            ", from the choices made in the Marketplace."
          )}
        </p>
      )}
      <h3 className="tour-try-title">Three things to try</h3>
      <ul className="tour-try">
        <li>
          <button
            type="button"
            className="tour-try-link"
            onClick={() => {
              startTour();
            }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Take the tour again and choose differently</span>
            <ArrowRight size={16} className="tour-try-arrow" aria-hidden="true" />
          </button>
        </li>
        <li>
          <button
            type="button"
            className="tour-try-link"
            onClick={() => {
              endTour();
              openGuardianPanel(null);
            }}
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Talk to Juliana in the Guardian panel</span>
            <ArrowRight size={16} className="tour-try-arrow" aria-hidden="true" />
          </button>
        </li>
        <li>
          <button type="button" className="tour-try-link" onClick={() => leaveTo("/platform/agents")}>
            <Bot size={16} aria-hidden="true" />
            <span>See what Ana's agent did in Agents</span>
            <ArrowRight size={16} className="tour-try-arrow" aria-hidden="true" />
          </button>
        </li>
      </ul>
      {/* The way forward first; Back to step 14 last (critique F3). */}
      <div className="tour-controls">
        <button type="button" className="btn-primary" onClick={endTour}>
          Explore Bash yourself
          <ArrowRight size={16} aria-hidden="true" />
        </button>
        <button type="button" className="btn-on-dark" onClick={() => leaveTo("/")}>
          Back to the Site
        </button>
        <button type="button" className="btn-on-dark" onClick={previousStep}>
          <ArrowLeft size={16} aria-hidden="true" />
          Back
        </button>
      </div>
      </div>
    </aside>
  );
});

/** Stand-in for the time jump animation (stage 4): a plain message, closed to see the Wallet. */
function TimeJump() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="tour-popup" role="dialog" aria-label="Time jump">
      <p className="tour-popup-label">
        <Hourglass size={16} aria-hidden="true" />
        Time jump
      </p>
      <p className="tour-popup-title">6 weeks later</p>
      <p>
        {formatLongDate(ACTIVE_EVENT.date)}, {ACTIVE_EVENT.startTime}. The countdown reaches zero: the party is starting.
      </p>
      <button type="button" className="btn-on-dark" onClick={() => setOpen(false)}>
        <X size={16} aria-hidden="true" />
        Close
      </button>
    </div>
  );
}

/** Stand-in for the intro clip (stage 4 decides how it is made): lines appear one by one. */
const INTRO_LINES = [
  `${formatLongDate(OPENING_DATE)}.`,
  `Ana: "Sofia turns 15 soon. Can you plan her festa?"`,
  `Ana's Agent: "On it. ${ACTIVE_EVENT.guests} guests in ${ACTIVE_EVENT.place}, budget ${formatMoney(ACTIVE_EVENT.budget)}, ${formatLongDate(ACTIVE_EVENT.date)}."`,
  `Ana's Agent: "I've drafted the whole event on Bash. Please review it there."`,
];
const INTRO_LINE_MS = 1500;

function IntroClip() {
  const [shown, setShown] = useState(0);
  /** Bumped by Replay so the lines play again even if none had shown yet. */
  const [replays, setReplays] = useState(0);

  useEffect(() => {
    if (shown >= INTRO_LINES.length) return;
    const timer = setTimeout(() => setShown(shown + 1), shown === 0 ? 300 : INTRO_LINE_MS);
    return () => clearTimeout(timer);
  }, [shown, replays]);

  return (
    <div className="tour-popup" role="dialog" aria-label="Intro clip">
      <p className="tour-popup-label">
        <Smartphone size={16} aria-hidden="true" />
        Ana's phone
      </p>
      <div className="intro-lines">
        {INTRO_LINES.slice(0, shown).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <button
        type="button"
        className="btn-on-dark"
        onClick={() => {
          setShown(0);
          setReplays(replays + 1);
        }}
      >
        <RotateCcw size={16} aria-hidden="true" />
        Replay
      </button>
    </div>
  );
}
