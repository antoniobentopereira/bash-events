import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Hourglass,
  MousePointerClick,
  Pause,
  Play,
  RotateCcw,
  Smartphone,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ACTIVE_EVENT, OPENING_DATE } from "../data";
import { formatLongDate } from "../dates";
import { useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { awaitsApproval, canLeaveStep, tourStep, TOUR_STEPS } from "./tourScript";
import { approvePaymentsNow, continueTour, exitTour, nextStep, previousStep, setPlaying, startTour, useTour } from "./tourStore";

/** Play advances this often (stage 3 or 4 may time it per step). */
const PLAY_INTERVAL_MS = 6000;

/** Take the tour / Continue tour, in the Platform's top bar. Hidden while the Tour is showing. */
export function TourButton() {
  const tour = useTour();
  if (tour.mode === "on") return null;
  const exited = tour.mode === "exited";
  return (
    <button type="button" className="btn-on-dark" onClick={exited ? continueTour : startTour}>
      <Compass size={16} aria-hidden="true" />
      {exited ? "Continue tour" : "Take the tour"}
    </button>
  );
}

/** Keeps the screen on the current step, runs Play, and shows the caption box and intro pop-up. */
export function TourController() {
  const tour = useTour();
  const state = useEventState();
  const navigate = useNavigate();
  const handledVisit = useRef(tour.visit);

  const on = tour.mode === "on";
  const step = tourStep(tour.step);
  const canLeave = canLeaveStep(state, tour.step, tour.choices);
  const isLast = tour.step === TOUR_STEPS.length;

  // Arriving at a step shows its screen.
  useEffect(() => {
    if (!on || handledVisit.current === tour.visit) return;
    handledVisit.current = tour.visit;
    navigate(step.screen);
  }, [on, tour.visit, step.screen, navigate]);

  // Play: next step every few seconds, waiting at Choice points and stopping at the end. At the
  // Approve payments moment, Play presses Approve after the usual pause, then moves on after another.
  const approving = awaitsApproval(state, tour.step);
  useEffect(() => {
    if (!on || !tour.playing || isLast || (!canLeave && !approving)) return;
    const timer = setTimeout(approving ? approvePaymentsNow : nextStep, PLAY_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [on, tour.playing, tour.visit, canLeave, approving, isLast]);

  // A Choice point's ring must be seen: if its target is off screen or behind the caption, bring it
  // to the middle of the screen (after the screen has rendered).
  const { pathname } = useLocation();
  useEffect(() => {
    if (!on) return;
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
  }, [on, tour.visit, pathname]);

  if (!on) return null;

  return (
    <>
      {step.intro && <IntroClip />}
      {step.timeJump && <TimeJump key={tour.visit} />}
      <aside className="tour-caption" aria-label="Tour">
        {/* Read out when the step changes or the Tour starts waiting on a choice. */}
        <div className="tour-text" aria-live="polite">
          <p className="tour-progress">
            <span>
              Tour · step <span className="numbers">{tour.step}</span> of <span className="numbers">{TOUR_STEPS.length}</span>
            </span>
            {step.choice && <span className="tour-choice-tag">Choice point</span>}
          </p>
          <div className="tour-bar" aria-hidden="true">
            <span style={{ width: `${(tour.step / TOUR_STEPS.length) * 100}%` }} />
          </div>
          <p className="tour-caption-text">{step.caption}</p>
          {!canLeave && (
            <p className="tour-waiting">
              <MousePointerClick size={16} aria-hidden="true" />
              {approving ? "Waiting for you to approve the payments in the Wallet above." : "Waiting for your choice in the screen above."}
            </p>
          )}
        </div>
        <div className="tour-controls">
          <button type="button" className="btn-on-dark" onClick={previousStep} disabled={tour.step === 1}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back
          </button>
          <button type="button" className="btn-primary" onClick={nextStep} disabled={!canLeave}>
            {isLast ? "Explore Bash yourself" : "Next"}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <button type="button" className="btn-on-dark" onClick={() => setPlaying(!tour.playing)} disabled={isLast}>
            {tour.playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {tour.playing ? "Pause" : "Play"}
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
