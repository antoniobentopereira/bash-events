import { ArrowLeft, ArrowRight, Check, Compass, MessageCircle, MousePointerClick, RotateCcw, Bot, X } from "lucide-react";
import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { withViewTransition } from "../platform/viewTransition";
import { amountDueNow, getToday, partyInNumbers, timeJumpStops, venueName } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { useOpenGuardianPanel } from "../platform/GuardianPanel";
import { formatMoney } from "../format";
import { GUARDIAN, GUARDIAN_INITIALS } from "../data";
import { PortraitAvatar } from "../visuals/SupplierPicture";
import festaCake from "../assets/tour/festa-cake.webp";
import { ACTION_POINTS, actionPointAt, awaitsAction, canLeaveStep, replayTo, tourStep, TOUR_STEPS } from "./tourScript";
import { IntroStrip } from "./IntroStrip";
import { TimeJump } from "./TimeJump";
import { TourGuide } from "./TourGuide";
import { wantsTour } from "./siteEntry";
import { continueTour, endTour, exitTour, jumpLanded, nextStep, previousStep, startTour, startWouldReplaceProgress, useTour } from "./tourStore";

/** Moves keyboard focus to the control the Tour has ringed (the first one on screen), or into it when the ring is on a card. */
function focusChoice() {
  const ringed = [...document.querySelectorAll<HTMLElement>(".choice-target, .choice-option")].find((el) => el.getClientRects().length > 0);
  if (!ringed) return;
  const focusable = "a[href], button:not(:disabled), input:not(:disabled), select, textarea, [tabindex]:not([tabindex='-1'])";
  (ringed.matches(focusable) ? ringed : (ringed.querySelector<HTMLElement>(focusable) ?? ringed)).focus();
}

/**
 * Take the tour / Continue tour, in the Platform's top bar. Hidden while the Tour is showing; when
 * the Tour ends or is left, focus comes back here (the caption that had it is gone).
 */
export function TourButton() {
  const tour = useTour();
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const wasOn = useRef(tour.mode === "on");
  useEffect(() => {
    if (wasOn.current && tour.mode !== "on") button.current?.focus();
    wasOn.current = tour.mode === "on";
  }, [tour.mode]);
  const exited = tour.mode === "exited";

  // Take the tour starts from the Agent's draft, so it asks before replacing what was done by hand (critique F13).
  function onStart() {
    if (!startWouldReplaceProgress()) return startTour();
    dialog.current?.showModal();
    cancel.current?.focus();
  }

  // Arriving from the Site's Take the tour (ticket 49): clear the request from history first (so Back or a
  // reload never repeats it), then do what this button would: continue a Tour left early (its progress is
  // kept), or start one, asking first if that replaces changes made by hand. A running Tour is left alone.
  // The ref keeps it to one run per arrival (React runs effects twice in development).
  const location = useLocation();
  const navigate = useNavigate();
  const handled = useRef(false);
  useEffect(() => {
    if (handled.current || !wantsTour(location.state)) return;
    handled.current = true;
    navigate(location.pathname, { replace: true, state: null });
    if (tour.mode === "exited") continueTour();
    else if (tour.mode === "off") onStart();
  }, [location.state]);

  return (
    <>
      {tour.mode !== "on" && (
        <button ref={button} type="button" className="btn-on-dark" onClick={exited ? continueTour : onStart} aria-haspopup={exited ? undefined : "dialog"}>
          <Compass size={16} aria-hidden="true" />
          {exited ? "Continue tour" : "Take the tour"}
        </button>
      )}
      <dialog
        ref={dialog}
        className="sign-all confirm-dialog"
        aria-labelledby="tour-restart-title"
        aria-describedby="tour-restart-text"
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <div className="sign-all-panel">
          <header className="sign-all-header">
            <h2 id="tour-restart-title">Start the tour from the Agent's draft?</h2>
          </header>
          <div className="confirm-body" id="tour-restart-text">
            <p>The tour starts where Ana's Agent left the event. What you changed by hand is replaced.</p>
          </div>
          <footer className="sign-all-footer">
            <div className="sign-all-actions">
              <button ref={cancel} type="button" onClick={() => dialog.current?.close()}>
                Keep my changes
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  dialog.current?.close();
                  startTour();
                }}
              >
                Start the tour
              </button>
            </div>
          </footer>
        </div>
      </dialog>
    </>
  );
}

/**
 * Keeps the screen on the current step, answers the arrow keys, and shows the caption (a callout beside
 * the step's target, with the spotlight: TourGuide), the intro clip and the time jump.
 */
export function TourController() {
  const tour = useTour();
  const state = useEventState();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const handledVisit = useRef(tour.visit);
  const caption = useRef<HTMLElement>(null);

  const on = tour.mode === "on";
  const step = tourStep(tour.step);
  const canLeave = canLeaveStep(state, tour.step, tour.choices);
  // The whole time jump, for its timeline: where it starts (the step before) and the days it stops on.
  const { jump } = tour;
  const jumpRoute = useMemo(() => {
    if (!jump) return null;
    const before = replayTo(tour.step - 1, tour.choices);
    return { start: getToday(before), stops: timeJumpStops(before) };
  }, [jump, tour.step, tour.choices]);

  // Arriving at a step shows its screen, with the same View Transition as a click, so the callout's
  // glide and the new screen read as one motion.
  useEffect(() => {
    if (!on || handledVisit.current === tour.visit) return;
    handledVisit.current = tour.visit;
    if (step.screen === pathname) navigate(step.screen);
    else withViewTransition(() => navigate(step.screen));
  }, [on, tour.visit, step.screen, pathname, navigate]);

  // Starting or continuing the Tour removes the button that had focus: the caption takes it. So does the closing card when it appears (and the caption when Back returns to step 14).
  // On step 1 the intro clip takes focus instead (it gives it to the caption when it closes).
  // Runs only when the Tour starts or the closing card toggles, so leaving step 1 never moves focus again.
  // The intro strip closes itself when it has played (or is skipped); arriving at step 1 again plays it again.
  const [introDoneVisit, setIntroDoneVisit] = useState<number | null>(null);
  const introDone = useCallback(() => setIntroDoneVisit(tour.visit), [tour.visit]);
  const introShowing = on && !tour.closing && !!step.intro && introDoneVisit !== tour.visit;
  const introShowingNow = useRef(introShowing);
  introShowingNow.current = introShowing;
  useEffect(() => {
    if (on && !introShowingNow.current) caption.current?.focus({ preventScroll: true });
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

  if (!on) return null;

  // An Action point says "Your turn" (approving payments is one only under Ask me first).
  const actionPointKind = actionPointAt(state, tour.step);
  const actionPoint = actionPointKind ? ACTION_POINTS[actionPointKind] : null;
  const awaiting = awaitsAction(state, tour.step);

  // The step's target, or none on the closing card: the guide centres it with no spotlight.
  const guide = (
    <TourGuide
      caption={caption}
      targets={tour.closing ? [] : (step.target ?? [])}
      place={tour.closing ? [] : step.place}
      clear={tour.closing ? [] : step.clear}
      stepKey={`${tour.visit}${tour.closing ? " closing" : ""}`} dimAll={tour.closing} />
  );

  if (tour.closing)
    return (
      <>
        {guide}
        <ClosingCard ref={caption} />
      </>
    );

  return (
    <>
      {guide}
      {introShowing && <IntroStrip key={tour.visit} fallbackFocus={caption} onDone={introDone} />}
      {jump && jumpRoute && (
        <TimeJump key={jump.id} run={jump} start={jumpRoute.start} stops={jumpRoute.stops} dueToday={amountDueNow(state)} onLanded={() => jumpLanded(jump.id)} fallbackFocus={caption} />
      )}
      <aside ref={caption} tabIndex={-1} className="tour-caption" aria-label="Tour">
        {/* Read out when the step changes or the Tour starts waiting on a choice. */}
        <div className="tour-text" aria-live="polite">
          <p className="tour-progress">
            <span>
              Tour · step <span className="numbers">{tour.step}</span> of <span className="numbers">{TOUR_STEPS.length}</span>
            </span>
            {step.choice && <span className="tour-choice-tag">Choice point</span>}
            {/* Only while it waits: once done, the confirmation says so (critique 4c F22). */}
            {actionPoint && awaiting && <span className="tour-choice-tag">Your turn</span>}
          </p>
          <div className="tour-bar" aria-hidden="true">
            <span style={{ width: `${(tour.step / TOUR_STEPS.length) * 100}%` }} />
          </div>
          <p className="tour-caption-text">{step.captionFor?.(state, pathname) ?? step.caption}</p>
          {tour.confirmation ? (
            <p className="tour-waiting">
              <Check size={16} aria-hidden="true" />
              {tour.confirmation}
            </p>
          ) : (
            !canLeave && (
              <p className="tour-waiting">
                <MousePointerClick size={16} aria-hidden="true" />
                {awaiting && actionPoint ? actionPoint.waiting : "Waiting for your choice on the screen."}
                {/* The caption comes last in the tab order: this takes a keyboard straight to the ringed control (audit 4c N4). Inside the live text on purpose: it is read with the waiting line. */}
                <button type="button" className="tour-replay tour-go" onClick={focusChoice}>
                  {step.choice ? "Go to the choice" : "Go to the button"}
                </button>
              </p>
            )
          )}
          {step.intro && !introShowing && (
            <button type="button" className="tour-replay" onClick={() => setIntroDoneVisit(null)}>
              <RotateCcw size={14} aria-hidden="true" />
              Replay the story
            </button>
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

  function leaveTo(path: string) {
    endTour();
    withViewTransition(() => navigate(path));
  }

  return (
    <aside ref={ref} tabIndex={-1} className="tour-caption tour-closing" aria-labelledby="tour-closing-title">
      {/* The party itself, not the empty room (critique F3): the Hero world's festa at its cake moment
          (scripts/closing-still.mjs), the same picture the Site's hero ends its first scene on. */}
      <img className="tour-closing-photo" src={festaCake} alt="Sofia's party at midnight: the cake lit with sparklers under the lights, the dance floor full." width={880} height={757} />
      <div className="tour-closing-content">
      <p className="tour-progress">Tour · the end</p>
      <h2 id="tour-closing-title" className="tour-closing-title">
        Sofia's party happened.
      </h2>
      <figure className="tour-closing-quote">
        <blockquote>
          <p>Cake and parabéns right at midnight, every light on Sofia. The dance floor stayed full until three.</p>
        </blockquote>
        <figcaption>
          <PortraitAvatar id="juliana" initials={GUARDIAN_INITIALS} className="avatar-small" />
          {GUARDIAN.name}, Ana's Guardian
        </figcaption>
      </figure>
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
            <span>See what Ana's Agent did in Agents</span>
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
