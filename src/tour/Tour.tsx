import { Compass } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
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

  if (!on) return null;

  return (
    <>
      {step.intro && <IntroClip />}
      {step.timeJump && <TimeJump key={tour.visit} />}
      <aside className="tour-caption" aria-label="Tour">
        <p className="tour-progress">
          Tour · step {tour.step} of {TOUR_STEPS.length}
          {step.choice && " · Choice point"}
        </p>
        <p>{step.caption}</p>
        {!canLeave && (
          <p className="tour-waiting">
            {approving ? "Waiting for you to approve the payments in the Wallet above." : "Waiting for your choice in the screen above."}
          </p>
        )}
        <div className="tour-controls">
          <button type="button" onClick={previousStep} disabled={tour.step === 1}>
            Back
          </button>
          <button type="button" onClick={nextStep} disabled={!canLeave}>
            {isLast ? "Explore Bash yourself" : "Next"}
          </button>
          <button type="button" onClick={() => setPlaying(!tour.playing)} disabled={isLast}>
            {tour.playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={exitTour}>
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
    <div className="intro-clip" role="dialog" aria-label="Time jump">
      <p className="intro-phone">6 weeks later</p>
      <p>
        {formatLongDate(ACTIVE_EVENT.date)}, {ACTIVE_EVENT.startTime}. The countdown reaches zero: the party is starting.
      </p>
      <button type="button" onClick={() => setOpen(false)}>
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
    <div className="intro-clip" role="dialog" aria-label="Intro clip">
      <p className="intro-phone">Ana's phone</p>
      {INTRO_LINES.slice(0, shown).map((line) => (
        <p key={line}>{line}</p>
      ))}
      <button
        type="button"
        onClick={() => {
          setShown(0);
          setReplays(replays + 1);
        }}
      >
        Replay
      </button>
    </div>
  );
}
