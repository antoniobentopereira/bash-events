import { Pause, Play, Smartphone, X } from "lucide-react";
import { useEffect, useRef, useState, type JSX, type RefObject } from "react";
import { ACTIVE_EVENT, OPENING_DATE } from "../data";
import { formatLongDate } from "../dates";
import { formatMoney } from "../format";

/**
 * The intro strip (Tour step 1): Ana's story as a comic strip of four coded frames, played slowly so
 * anyone can read it, then folded away so the Tour carries on. Each frame draws in, then its words
 * appear and stay long enough to read (more words, longer). Pause holds it; Skip closes it.
 */

interface Frame {
  /** The narration box or speech bubble. */
  who: "narrator" | "ana" | "agent";
  text: string;
  /** Extra time before the words appear (the Agent "typing"). */
  lead?: number;
  Art: () => JSX.Element;
  label: string;
}

const FRAMES: Frame[] = [
  {
    who: "narrator",
    text: `${formatLongDate(OPENING_DATE)}. Rio de Janeiro.`,
    Art: Morning,
    label: "Morning in Rio: the sun rises behind the hills, a calendar on the wall.",
  },
  {
    who: "ana",
    text: "Sofia turns 15 soon. Can you plan her festa?",
    Art: AnaAsks,
    label: "Ana, on her sofa, types to her Agent on her phone. A balloon with 15 floats beside her.",
  },
  {
    who: "agent",
    text: `On it. ${ACTIVE_EVENT.guests} guests in ${ACTIVE_EVENT.place}, budget ${formatMoney(ACTIVE_EVENT.budget)}, ${formatLongDate(ACTIVE_EVENT.date)}.`,
    lead: 1600,
    Art: AgentThinks,
    label: "Ana's phone: her Agent types, then answers with the plan in numbers.",
  },
  {
    who: "agent",
    text: "I've drafted the whole event on Bash. Please review it there.",
    Art: Drafted,
    label: "Ana's phone: a draft of the party fills in, item by item, and is ready on Bash.",
  },
];

const SPEAKER = { narrator: null, ana: "Ana", agent: "Ana's Agent" } as const;

/** Every hold below is scaled by this (15% faster than the first cut, Antonio 2026-12-06). */
const PACE = 0.85;
/** A frame draws in for this long before anything else happens. */
const DRAW_MS = 900 * PACE;
/** Time to read: a slow reader's pace, never less than the floor. */
const readMs = (text: string) => PACE * Math.max(3800, 2000 + text.split(/\s+/).length * 400);
/** The last frame stays a little longer before the strip folds. */
const LAST_HOLD_MS = 1800 * PACE;
const FOLD_MS = 900;

/** The beats of the strip: each frame drawing in, then its words showing; then the fold. */
const BEATS: { frame: number; words: boolean; ms: number }[] = FRAMES.flatMap((frame, i) => [
  { frame: i, words: false, ms: DRAW_MS + (frame.lead ?? 0) * PACE },
  { frame: i, words: true, ms: readMs(frame.text) + (i === FRAMES.length - 1 ? LAST_HOLD_MS : 0) },
]);

/**
 * A non-modal dialog above the caption (its Next stays reachable): focus moves in when it opens and,
 * if it was still inside when it closes, on to the caption. Each frame's words are live text, read as they appear.
 */
export function IntroStrip({ fallbackFocus, onDone }: { fallbackFocus: RefObject<HTMLElement | null>; onDone: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const [beat, setBeat] = useState(0);
  const [paused, setPaused] = useState(false);
  const [folding, setFolding] = useState(false);
  const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    dialog.current?.focus({ preventScroll: true });
    return () => {
      // The dialog is gone by now: if it had focus, focus fell to the page, so it goes to the caption.
      if (document.activeElement === document.body || document.activeElement === null) fallbackFocus.current?.focus({ preventScroll: true });
    };
  }, [fallbackFocus]);

  useEffect(() => {
    if (paused || folding) return;
    const timer = setTimeout(() => (beat < BEATS.length - 1 ? setBeat(beat + 1) : setFolding(true)), BEATS[beat].ms);
    return () => clearTimeout(timer);
  }, [beat, paused, folding]);

  useEffect(() => {
    if (!folding) return;
    const timer = setTimeout(onDone, reduced ? 0 : FOLD_MS);
    return () => clearTimeout(timer);
  }, [folding, onDone, reduced]);

  const current = BEATS[beat];
  const stateOf = (i: number) => (i < current.frame ? "read" : i === current.frame ? (current.words ? "speaking" : "drawing") : "waiting");

  return (
    <div
      ref={dialog}
      tabIndex={-1}
      className={`tour-popup intro-clip intro-strip${folding ? " is-folding" : ""}${paused ? " is-paused" : ""}`}
      role="dialog"
      aria-label="Intro: Ana's phone"
    >
      <div className="intro-strip-head">
        <p className="tour-popup-label">
          <Smartphone size={16} aria-hidden="true" />
          How it started
        </p>
        <div className="intro-strip-controls">
          <button type="button" className="btn-on-dark btn-small" onClick={() => setPaused(!paused)} aria-pressed={paused}>
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            {paused ? "Play" : "Pause"}
          </button>
          <button type="button" className="btn-on-dark btn-small" onClick={() => setFolding(true)}>
            <X size={14} aria-hidden="true" />
            Skip
          </button>
        </div>
      </div>
      <ol className="intro-frames">
        {FRAMES.map((frame, i) => {
          const state = stateOf(i);
          const speaker = SPEAKER[frame.who];
          return (
            <li key={i} className={`intro-frame intro-frame-${i + 1} is-${state}`} aria-hidden={state === "waiting"}>
              <svg viewBox="0 0 240 300" className="intro-art" role="img" aria-label={frame.label}>
                <frame.Art />
              </svg>
              {/* The words: present only once shown, so the live region reads each line as it lands. */}
              <div className="intro-words" aria-live="polite">
                {(state === "speaking" || state === "read") && (
                  <p className={`intro-bubble intro-bubble-${frame.who}`}>
                    {speaker && <span className="intro-speaker">{speaker}</span>}
                    {frame.text}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="intro-strip-progress" aria-hidden="true">
        {FRAMES.map((_, i) => (
          <span key={i} className={i < current.frame ? "done" : i === current.frame ? "now" : ""} />
        ))}
      </div>
    </div>
  );
}

/* ---------- The frames' drawings: flat fills, 1.5px night blue lines (DESIGN.md "Coded objects"). ---------- */

function Phone({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w * 0.16} className="s-night" />
      <rect x={x + 5} y={y + 10} width={w - 10} height={h - 20} rx={w * 0.1} className="s-white" />
      <rect x={x + w / 2 - 9} y={y + 4} width={18} height={3} rx={1.5} className="s-mist" />
    </g>
  );
}

function Morning() {
  return (
    <>
      {/* The wall, with a window onto the morning and a tear-off calendar beside it. */}
      <rect x={0} y={0} width={240} height={300} className="s-wall" />
      <svg x={104} y={22} width={120} height={160} viewBox="0 0 120 160">
        <rect x={0} y={0} width={120} height={160} className="s-sky" />
        <g className="a-sun">
          <circle cx={78} cy={92} r={20} className="s-yellow" />
        </g>
        {/* Hills and the sea: rounded, peaked shapes, no landmark drawn in detail. */}
        <path d="M0 112 C14 92 26 88 36 106 C44 66 58 50 70 66 C78 78 80 100 88 112 Z" className="s-deep" />
        <path d="M84 112 C96 96 108 90 120 98 L120 112 Z" className="s-night" />
        <rect x={0} y={112} width={120} height={48} className="s-world" />
        <path className="a-wave s-line-white" d="M10 128 q6 -4 12 0 t12 0 M58 144 q6 -4 12 0 t12 0 M86 126 q6 -4 12 0 t12 0" />
        <g className="a-bird s-line-night">
          <path d="M30 34 q5 -5 10 0 q5 -5 10 0" />
        </g>
      </svg>
      <rect x={104} y={22} width={120} height={160} className="s-frame" />
      <path d="M164 22 V182" className="s-mullion" />
      <rect x={96} y={180} width={136} height={10} rx={3} className="s-white s-stroke" />
      {/* A plant on the sill. */}
      <path d="M200 180 C196 160 186 150 178 146 M204 180 C206 158 214 148 222 144 M202 180 V150" className="s-line-teal" />
      <rect x={192} y={170} width={20} height={12} rx={2} className="s-red" />
      <g className="a-calendar">
        <path d="M48 14 V24" className="s-line-night" />
        <circle cx={48} cy={13} r={3} className="s-night" />
        <rect x={16} y={24} width={64} height={76} rx={6} className="s-white s-stroke" />
        <rect x={16} y={24} width={64} height={20} rx={6} className="s-red" />
        <rect x={16} y={36} width={64} height={8} className="s-red" />
        <text x={48} y={38} textAnchor="middle" className="s-cal-month">MAR</text>
        <text x={48} y={84} textAnchor="middle" className="s-cal-day">7</text>
      </g>
    </>
  );
}

function AnaAsks() {
  return (
    <>
      <rect x={0} y={0} width={240} height={300} className="s-peach-tint" />
      <g transform="translate(0 62)">
      {/* The balloon, bobbing. */}
      <g className="a-bob">
        <path d="M196 120 C192 150 204 170 196 200" className="s-line-night" />
        <ellipse cx={196} cy={96} rx={26} ry={30} className="s-pink s-stroke" />
        <text x={196} y={104} textAnchor="middle" className="s-balloon-text">15</text>
      </g>
      {/* The sofa. */}
      <rect x={10} y={210} width={200} height={70} rx={18} className="s-teal-tint s-stroke" />
      <rect x={10} y={180} width={40} height={90} rx={16} className="s-teal-tint s-stroke" />
      {/* Ana: hair, face, body, arm with the phone. */}
      <path d="M78 100 C70 60 140 50 142 98 C146 130 144 160 150 176 L72 176 C80 150 74 128 78 100 Z" className="s-night" />
      <circle cx={110} cy={104} r={28} className="s-skin s-stroke" />
      <path d="M86 92 C96 76 124 72 136 92 C120 86 100 88 86 92 Z" className="s-night" />
      <circle cx={102} cy={108} r={2.2} className="s-night a-blink" />
      <circle cx={120} cy={108} r={2.2} className="s-night a-blink" />
      <path d="M104 120 q6 5 12 0" className="s-line-night" />
      <path d="M62 250 C62 180 80 150 110 150 C140 150 158 180 158 250 Z" className="s-yellow s-stroke" />
      <path d="M132 196 C150 200 150 172 140 162" className="s-arm" />
      <g className="a-tap">
        <Phone x={128} y={140} w={28} h={48} />
      </g>
      {/* The screen's glow and a sent message. */}
      <circle cx={142} cy={164} r={22} className="s-glow a-glow" />
      </g>
    </>
  );
}

function AgentThinks() {
  return (
    <>
      <rect x={0} y={0} width={240} height={300} className="s-mist" />
      <g transform="translate(42 6) scale(0.65)">
      <Phone x={50} y={20} w={140} h={260} />
      {/* Ana's message, sent. */}
      <rect x={96} y={48} width={84} height={30} rx={12} className="s-deep" />
      <rect x={106} y={58} width={60} height={4} rx={2} className="s-mist" />
      <rect x={106} y={67} width={40} height={4} rx={2} className="s-mist" />
      {/* The Agent typing. */}
      <g className="a-typing">
        <rect x={62} y={92} width={54} height={26} rx={12} className="s-grey" />
        <circle cx={78} cy={105} r={4} className="s-night a-dot a-dot-1" />
        <circle cx={89} cy={105} r={4} className="s-night a-dot a-dot-2" />
        <circle cx={100} cy={105} r={4} className="s-night a-dot a-dot-3" />
      </g>
      {/* The plan in four pills. */}
      <g className="a-pills">
        {[
          ["s-teal-tint", 136],
          ["s-yellow-tint", 166],
          ["s-pink-tint", 196],
          ["s-peach-tint", 226],
        ].map(([fill, y], i) => (
          <g key={i} className={`a-pill a-pill-${i + 1}`}>
            <rect x={64} y={y as number} width={112} height={22} rx={11} className={`${fill} s-stroke`} />
            <circle cx={78} cy={(y as number) + 11} r={5} className="s-night" />
            <rect x={90} y={(y as number) + 9} width={i % 2 ? 56 : 72} height={4} rx={2} className="s-night-soft" />
          </g>
        ))}
      </g>
      </g>
    </>
  );
}

function Drafted() {
  return (
    <>
      <rect x={0} y={0} width={240} height={300} className="s-night" />
      <g className="a-sparkle s-line-yellow">
        <path d="M30 50 v16 M22 58 h16" />
        <path d="M206 80 v12 M200 86 h12" />
        <path d="M200 240 v14 M193 247 h14" />
      </g>
      <g transform="translate(42 6) scale(0.65)">
      <Phone x={50} y={20} w={140} h={260} />
      {/* The draft card: a header in Bash red, then items ticking in. */}
      <rect x={62} y={46} width={116} height={190} rx={12} className="s-paper s-stroke" />
      <rect x={62} y={46} width={116} height={34} rx={12} className="s-red" />
      <rect x={62} y={66} width={116} height={14} className="s-red" />
      <text x={74} y={68} className="s-card-title">bash!</text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} className={`a-item a-item-${i + 1}`}>
          <circle cx={78} cy={100 + i * 26} r={7} className="s-teal" />
          <path d={`M74 ${100 + i * 26} l3 3 l5 -6`} className="s-line-night" />
          <rect x={92} y={97 + i * 26} width={[64, 48, 70, 54, 60][i]} height={5} rx={2.5} className="s-night-soft" />
        </g>
      ))}
      <g className="a-ready">
        <rect x={80} y={244} width={80} height={22} rx={11} className="s-red" />
        <text x={120} y={259} textAnchor="middle" className="s-button-text">Review</text>
      </g>
      </g>
    </>
  );
}
