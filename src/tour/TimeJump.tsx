import { ArrowRight, Hourglass } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { ACTIVE_EVENT } from "../data";
import { formatShortDayMonth } from "../dates";
import { formatMoney } from "../format";
import type { TimeJumpRun } from "./tourStore";

// The time jump (Tour step 12): a full-screen night blue dialog where the weeks pass. The event state is
// already at the run's end; this only shows the time going by, then gets out of the way. Under Ask me first
// it lands on each stop (the morning payments fall due) and says so, then the Wallet takes over.

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;
/** The whole jump, 14 March to the party night, plays in about this long; shorter legs take their share. */
const FULL_RUN_MS = 6000;
const MIN_RUN_MS = 1600;
/** How long the landing (a stop, or the party night) stays before the overlay steps aside. */
const HOLD_MS = 1500;
const LEAVE_MS = 200;
/** When "today" sits in each kind of moment: a plain day, the morning of a stop, the party night. */
const HOUR_OF = { day: 10, stop: 9, party: Number(ACTIVE_EVENT.startTime.slice(0, 2)) };

function momentOf(date: string, kind: keyof typeof HOUR_OF): number {
  return Date.parse(`${date}T00:00:00Z`) + HOUR_OF[kind] * HOUR_MS;
}

function dateOf(moment: number): string {
  return new Date(moment).toISOString().slice(0, 10);
}

/** The date without the year, as the overlay shows it: "Saturday 14 April". */
function longDate(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

function daysToParty(date: string): number {
  return Math.round((Date.parse(`${ACTIVE_EVENT.date}T00:00:00Z`) - Date.parse(`${date}T00:00:00Z`)) / DAY_MS);
}

/** Slow out of the start, fast through the weeks, settling into the landing. */
function easeInOut(p: number): number {
  return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
}

/** The sun-and-moon dial's turn for an hour of the day: the sun at the top at noon, the moon at midnight. */
function dialAngle(moment: number): number {
  const hour = (moment % DAY_MS) / HOUR_MS;
  return (hour - 12) * 15;
}

interface TimeJumpProps {
  run: TimeJumpRun;
  /** Where the whole jump starts (14 March) and the days it stops on, for the timeline. */
  start: string;
  stops: string[];
  /** What is due today when the run lands on a stop. */
  dueToday: number;
  onLanded: () => void;
  /** Where focus goes when it closes, if what had it before is gone (the Tour's caption). */
  fallbackFocus: RefObject<HTMLElement | null>;
}

type Phase = "running" | "holding" | "leaving";

export function TimeJump({ run, start, stops, dueToday, onLanded, fallbackFocus }: TimeJumpProps) {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const from = momentOf(run.from, run.fromStop ? "stop" : "day");
  const to = momentOf(run.to, run.toStop ? "stop" : "party");
  const first = Math.min(momentOf(start, "day"), from);
  const last = momentOf(ACTIVE_EVENT.date, "party");
  const duration = Math.min(FULL_RUN_MS, Math.max(MIN_RUN_MS, (FULL_RUN_MS * (to - from)) / (last - first)));
  // Whole turns of the dial on the way, about one a second, then the part that lands on the right hour.
  const turns = Math.max(0, Math.round(duration / 1000) - 1);
  const angleFrom = dialAngle(from);
  const angleDelta = (((dialAngle(to) - angleFrom) % 360) + 360) % 360 + 360 * turns;

  const [phase, setPhase] = useState<Phase>(reduced ? "holding" : "running");
  const [progress, setProgress] = useState(reduced ? 1 : 0);
  // The live line starts empty and is filled just after the dialog appears, so screen readers read it.
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSpeaking(true), 100);
    return () => clearTimeout(timer);
  }, []);
  const skipButton = useRef<HTMLButtonElement>(null);
  const landed = useRef(onLanded);
  landed.current = onLanded;

  // Focus moves into the dialog, and back where it was (or to the Tour's caption) when it closes.
  useEffect(() => {
    const before = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    skipButton.current?.focus({ preventScroll: true });
    return () => {
      const back = before?.isConnected && !before.matches(":disabled") ? before : fallbackFocus.current;
      back?.focus({ preventScroll: true });
    };
  }, [fallbackFocus]);

  // The run: one animation frame loop, then the hold.
  useEffect(() => {
    if (phase !== "running") return;
    let frame = 0;
    const began = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - began) / duration);
      setProgress(p);
      if (p < 1) frame = requestAnimationFrame(tick);
      else setPhase("holding");
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase, duration]);

  useEffect(() => {
    if (phase === "running") return;
    const timer = setTimeout(
      () => (phase === "holding" ? setPhase("leaving") : landed.current()),
      phase === "holding" ? HOLD_MS : reduced ? 0 : LEAVE_MS,
    );
    return () => clearTimeout(timer);
  }, [phase, reduced]);

  /** Skip: straight to the landing while it runs; once landed, close. */
  function skip() {
    if (phase === "running") {
      setProgress(1);
      setPhase("holding");
    } else setPhase("leaving");
  }

  const eased = easeInOut(progress);
  const moment = from + (to - from) * eased;
  const date = dateOf(moment);
  const days = daysToParty(date);
  const landedNow = phase !== "running";
  const share = (m: number) => (m - first) / (last - first);
  const where = (m: number) => `${share(m) * 100}%`;

  const landing = run.toStop
    ? `Payments due today: ${formatMoney(dueToday)}. Approve them in the Wallet.`
    : "The party is starting.";
  const announcement = landedNow
    ? `${longDate(run.to)}, ${run.toStop ? "morning" : ACTIVE_EVENT.startTime}. ${landing}`
    : `Time jump: from ${longDate(run.from)} to ${run.toStop ? `${longDate(run.to)}, when payments fall due` : "the party night"}.`;

  return (
    <div
      className={`time-jump${phase === "leaving" ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="time-jump-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          skip();
        }
        // The only control is Skip: Tab stays on it.
        if (event.key === "Tab") {
          event.preventDefault();
          skipButton.current?.focus();
        }
      }}
    >
      <div className="time-jump-top">
        <p id="time-jump-title" className="time-jump-label">
          <Hourglass size={16} aria-hidden="true" />
          Time jump
        </p>
        <button ref={skipButton} type="button" className="btn-on-dark" onClick={skip}>
          {landedNow ? "Continue" : "Skip"}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      <p className="visually-hidden" aria-live="polite">
        {speaking && announcement}
      </p>

      <div className="time-jump-stage" aria-hidden="true">
        <svg className="time-jump-sky" viewBox="0 0 400 214">
          <defs>
            <clipPath id="time-jump-above">
              <rect x="0" y="0" width="400" height="200" />
            </clipPath>
          </defs>
          <path className="time-jump-arc" d="M 30 200 A 170 170 0 0 1 370 200" />
          <line className="time-jump-horizon" x1="0" y1="200" x2="400" y2="200" />
          <g clipPath="url(#time-jump-above)">
            <g transform={`rotate(${angleFrom + angleDelta * eased} 200 200)`}>
              <circle className="time-jump-sun" cx="200" cy="30" r="15" />
              <g transform="rotate(180 200 200)">
                <circle className="time-jump-moon" cx="200" cy="30" r="13" />
                <circle className="time-jump-moon-shade" cx="207" cy="25" r="11" />
              </g>
            </g>
          </g>
        </svg>

        <p className="time-jump-date">
          {longDate(date)}
          {landedNow && <span className="time-jump-hour"> · {run.toStop ? "morning" : ACTIVE_EVENT.startTime}</span>}
        </p>
        <p className="time-jump-countdown">
          {landedNow ? (
            landing
          ) : days === 0 ? (
            "Party day"
          ) : (
            <>
              <span className="numbers">{days}</span> {days === 1 ? "day" : "days"} to the party
            </>
          )}
        </p>
      </div>

      <div className="time-jump-timeline" aria-hidden="true">
        <div className="time-jump-track">
          {/* Moved with transforms, not width and left, so the run never lays the page out again (audit 4c N5). */}
          <span className="time-jump-passed" style={{ transform: `scaleX(${share(moment)})` }} />
          {stops.map((stop) => (
            <span key={stop} className={`time-jump-stop${moment >= momentOf(stop, "stop") ? " is-passed" : ""}`} style={{ left: where(momentOf(stop, "stop")) }} />
          ))}
          <span className="time-jump-marker-rail" style={{ transform: `translateX(${where(moment)})` }}>
            <span className="time-jump-marker" />
          </span>
        </div>
        <div className="time-jump-ticks">
          <span className="time-jump-tick" style={{ left: "0%" }}>{formatShortDayMonth(start)}</span>
          {stops
            .filter((stop) => stop !== ACTIVE_EVENT.date)
            .map((stop) => (
              <span key={stop} className="time-jump-tick time-jump-tick-stop" style={{ left: where(momentOf(stop, "stop")) }}>
                {formatShortDayMonth(stop)}
                <span className="time-jump-tick-note"> · payments</span>
              </span>
            ))}
          <span className="time-jump-tick" style={{ left: "100%" }}>{formatShortDayMonth(ACTIVE_EVENT.date)}
            <span className="time-jump-tick-note"> · party</span></span>
        </div>
      </div>
    </div>
  );
}
