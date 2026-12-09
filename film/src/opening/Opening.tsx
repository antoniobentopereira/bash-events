/*
 * The opening, 0 to 15 s (storyboard shots 1 to 3, docs/film-2.md): the red line draws Ana's phone, the
 * chats pile up on the beat, her agent sweeps them into one brief and sends it, and the phone unbends back
 * into the line, which carries the brief off as the hats come in (B8.1, 14.79 s). One continuous camera, no cut.
 * Everything is a pure function of the time `t` in seconds. Coordinates are the world's, in px; the
 * camera turns them into the frame.
 */
import { getLength, getPointAtLength } from "@remotion/paths";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BEAT, FPS, bar } from "../beats";
import { clamp, drift, easeIn, easeInOut, lerp, smooth, spring, vis } from "../motion";
import { Music, Sfx, Voice } from "../sound";
import { C, CROWD, FONT } from "../theme";
import { Bubble, bubbleHeight } from "../ui/Bubble";
import { BriefCard, CARD } from "../ui/BriefCard";
import { Cursor } from "../ui/Cursor";

/** The opening renders a little past the hats, so the line is seen speeding off. */
export const OPENING_END = 15.0;

/* ---------- Beats ---------- */

const LIGHT = bar(1); // the screen lights
const AGENT = bar(5); // Ana's agent arrives
const CARD_IN = bar(6);
const SEND = bar(7, 3);
const HATS = bar(8);

/* ---------- The phone and the line ---------- */

const PHONE = { x: 490, y: 60, w: 300, h: 600, r: 46 };
const SCREEN = { x: PHONE.x + 10, y: PHONE.y + 10, w: PHONE.w - 20, h: PHONE.h - 20, r: 36 };

/** The phone's outline, clockwise from a point on its left edge (where the line comes in). */
function outline(fromLeft: boolean): string {
  const { x, y, w, h, r } = PHONE;
  const [x1, y1] = [x + w, y + h];
  const arc = (ex: number, ey: number) => `A ${r} ${r} 0 0 1 ${ex} ${ey}`;
  if (fromLeft) {
    const ay = y + 140;
    return `M ${x} ${ay} L ${x} ${y + r} ${arc(x + r, y)} L ${x1 - r} ${y} ${arc(x1, y + r)} L ${x1} ${y1 - r} ${arc(x1 - r, y1)} L ${x + r} ${y1} ${arc(x, y1 - r)} L ${x} ${ay}`;
  }
  // From a point on the right edge, level with the brief card, so the line can run straight off to the right.
  const by = LINE_Y;
  return `M ${x1} ${by} L ${x1} ${y1 - r} ${arc(x1 - r, y1)} L ${x + r} ${y1} ${arc(x, y1 - r)} L ${x} ${y + r} ${arc(x + r, y)} L ${x1 - r} ${y} ${arc(x1, y + r)} L ${x1} ${by}`;
}

const LINE_Y = 352;
const LEAD_IN = `M -470 610 C -200 610, 110 570, 300 470 C 430 402, ${PHONE.x} 330, ${PHONE.x} ${PHONE.y + 140}`;
const DRAW_PATH = `${LEAD_IN} ${outline(true).replace(/^M [\d.]+ [\d.]+/, "")}`;
const LEAD_LEN = getLength(LEAD_IN);
const DRAW_LEN = getLength(DRAW_PATH);
const EXIT_LEN = 2100;
const UNBEND_PATH = `${outline(false)} L ${PHONE.x + PHONE.w + EXIT_LEN} ${LINE_Y}`;
const LOOP_LEN = getLength(outline(false));
const UNBEND_LEN = getLength(UNBEND_PATH);

/** Where the drawn stroke starts and ends along its path, and which path. */
function lineAt(t: number) {
  const unbendFrom = SEND + 0.08;
  if (t < unbendFrom) {
    // Already moving on frame 0 (rule 1: never an empty frame); the head eases into place as the screen lights.
    const s0 = LEAD_LEN * 0.3;
    const head = lerp(s0, DRAW_LEN, 1 - Math.pow(1 - clamp(t / LIGHT), 2));
    const tail = LEAD_LEN * easeInOut(clamp(t / 1.5));
    return { path: DRAW_PATH, length: DRAW_LEN, tail, head, drawing: t < LIGHT };
  }
  // The phone unbends: the tail runs round the outline while the head runs straight off, faster and faster.
  const u = clamp((t - unbendFrom) / (HATS - unbendFrom));
  const tail = LOOP_LEN * easeIn(u) + Math.max(0, t - HATS) * 2600;
  // It carries the card at a walk until the hats, then speeds off (the match into shot 4).
  const head = LOOP_LEN + 450 * easeInOut(clamp((t - unbendFrom) / (HATS - unbendFrom))) + Math.max(0, t - HATS) * 4200;
  return { path: UNBEND_PATH, length: UNBEND_LEN, tail: Math.min(tail, head), head, drawing: true };
}

/* ---------- The chat ---------- */

type Msg = { text: string; mine?: boolean; at: number };

const TEXTS: [string, boolean?][] = [
  ["Sofia's 15th!!"],
  ["Buffet: here is the quote"],
  ["Is 21 April still free?", true],
  ["DJ: can you resend the PDF?"],
  ["Pix the sinal today?"],
  ["Which version of the budget?", true],
  ["Decor: price valid until Friday"],
  ["Who is bringing the generator?", true],
  ["Sound: we never got the contract"],
  ["Quote v3"],
  ["Still available?"],
  ["PDF attached"],
  ["Price changed"],
  ["Deposit?", true],
  ["Call me"],
  ["Any news?"],
  ["R$ ... ?"],
];

/** One bubble a beat through B2 and B3, then one a half-beat through B4. */
const MSGS: Msg[] = TEXTS.map(([text, mine], i) => ({
  text,
  mine,
  at: i === 0 ? LIGHT : i <= 8 ? bar(2 + Math.floor((i - 1) / 4), 1 + ((i - 1) % 4)) : bar(4) + (i - 9) * (BEAT / 2),
}));

const GAP = 8;
const CHAT_BOTTOM = SCREEN.h - 22;
const HEADER = 64;

/** The spring that lifts the chat as bubble j arrives (the new bubble rises with it). */
const rise = (t: number, j: number) => spring(t - MSGS[j].at, 24, 0.86);

/** How far bubble i has been pushed up by the ones after it, and how many came after (smoothed). */
function pushed(t: number, i: number) {
  let shift = 0;
  let rank = 0;
  for (let j = i + 1; j < MSGS.length; j++) {
    const s = rise(t, j);
    shift += (bubbleHeight(MSGS[j].text) + GAP) * s;
    rank += s;
  }
  return { shift, rank };
}

const bubbleWidth = (text: string) => Math.min(214, text.length * 7.4 + 26);

/**
 * Ana's agent sweeps the chat from the newest bubble up, one a sixteenth note apart from B5.2: each collapses into
 * dots as it passes. Bubbles 0 to 8 have scrolled off the top by then, so they go together with bubble 8.
 */
const collapseAt = (i: number) => bar(5, 2) + (MSGS.length - 1 - Math.max(i, 8)) * (BEAT / 4);

/** The mess spilling out of the phone: blurred chats around it, one a half-beat from B3.1. */
const GHOSTS = [
  { x: 120, y: 140, text: "Quote v3" },
  { x: 930, y: 110, text: "Still available?" },
  { x: 250, y: 430, text: "Call me" },
  { x: 1010, y: 380, text: "PDF attached" },
  { x: 60, y: 560, text: "Price changed" },
  { x: 880, y: 600, text: "Deposit?" },
  { x: 320, y: 250, text: "Any news?" },
  { x: 1100, y: 250, text: "R$ ... ?" },
  { x: 170, y: 330, text: "Seen" },
  { x: 980, y: 500, text: "Call me back" },
].map((g, i) => ({ ...g, at: bar(3) + i * (BEAT / 2), collapse: bar(5, 3) + i * (BEAT / 8), depth: i % 3 }));

/* ---------- The brief ---------- */

const CARD_POS = { x: 850, y: LINE_Y - CARD.h / 2 };
const SEND_BUTTON = { x: CARD_POS.x + 24 + 62, y: CARD_POS.y + CARD.h - 22 - 18 };

/** The card rides the line once the line's head reaches it. */
const cardShift = (t: number) => {
  const { head, path } = lineAt(t);
  if (path !== UNBEND_PATH) return 0;
  return Math.max(0, PHONE.x + PHONE.w + (head - LOOP_LEN) - (CARD_POS.x + 10));
};

/** Dots: each collapsing bubble breaks into a few that stream into the brief card. */
type Dot = { from: [number, number]; to: [number, number]; at: number; dur: number; colour: string };
function makeDots(): Dot[] {
  const dots: Dot[] = [];
  let n = 0;
  const target = (): [number, number] => {
    n++;
    return [CARD_POS.x + 40 + ((n * 97) % 300), CARD_POS.y + 40 + ((n * 53) % 150)];
  };
  MSGS.forEach((m, i) => {
    const { shift } = pushed(collapseAt(i), i);
    const h = bubbleHeight(m.text);
    const w = bubbleWidth(m.text);
    const y = SCREEN.y + CHAT_BOTTOM - shift - h / 2;
    if (y < SCREEN.y + HEADER - 10) return; // scrolled away: nothing to collapse on screen
    const x0 = m.mine ? SCREEN.x + SCREEN.w - 14 - w : SCREEN.x + 14;
    for (let k = 0; k < 6; k++) {
      dots.push({ from: [x0 + (w * (k + 0.5)) / 6, y + ((k % 2) - 0.5) * 8], to: target(), at: collapseAt(i) + k * 0.02, dur: 0.75 + ((i + k) % 4) * 0.08, colour: CROWD[(i + k) % CROWD.length] });
    }
  });
  GHOSTS.forEach((g, i) => {
    for (let k = 0; k < 4; k++) {
      dots.push({ from: [g.x + 20 + k * 18, g.y + 18], to: target(), at: g.collapse + k * 0.03, dur: 0.9 + (k % 3) * 0.1, colour: CROWD[(i + k + 2) % CROWD.length] });
    }
  });
  return dots;
}
const DOTS = makeDots();

/* ---------- The camera ---------- */

function camera(t: number) {
  const s = smooth(t, [[0, 0.6], [LIGHT, 0.66], [bar(2), 1.08], [AGENT, 1.15], [CARD_IN, 0.9], [OPENING_END, 0.86]]);
  const cx = smooth(t, [[0, 590], [LIGHT, 615], [bar(2), 640], [AGENT, 642], [CARD_IN, 900], [OPENING_END, 930]]) + drift(t, 1) * 5;
  const cy = smooth(t, [[0, 390], [LIGHT, 378], [bar(2), 360], [AGENT, 352], [CARD_IN, 360], [OPENING_END, 360]]) + drift(t, 4) * 4;
  return { s, cx, cy };
}

/* ---------- The cursor of Ana's agent ---------- */

function agentCursor(t: number) {
  const x = smooth(t, [[AGENT, 1500], [bar(5, 2), 712], [bar(5, 4), 660], [CARD_IN, 610], [bar(6, 3), 1215], [bar(7), 1150], [bar(7, 2), SEND_BUTTON.x + 30], [SEND - 0.05, SEND_BUTTON.x]]);
  const y = smooth(t, [[AGENT, 560], [bar(5, 2), 600], [bar(5, 4), 380], [CARD_IN, 180], [bar(6, 3), 250], [bar(7), 330], [bar(7, 2), SEND_BUTTON.y + 14], [SEND - 0.05, SEND_BUTTON.y]]);
  const press = Math.exp(-Math.pow((t - SEND) / 0.06, 2));
  const leave = clamp((t - (SEND + 0.35)) / 0.3);
  return { x: x + cardShift(t) + leave * 60, y: y - leave * 40, press, o: t < AGENT ? 0 : 1 - leave };
}

/* ---------- The picture ---------- */

/**
 * The opening. In the whole film (`inFilm`) it carries no sound of its own (the film's sound plays the opening's
 * effects) and its night blue clears on the hats, so the festa's wireframe (shot 4) shows through as the line runs off.
 */
export function Opening({ inFilm = false }: { inFilm?: boolean }) {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const clear = inFilm ? clamp((t - HATS) / 0.3) : 0;
  const cam = camera(t);
  const line = lineAt(t);
  const lit = spring(t - LIGHT, 20, 1) * (1 - easeIn(clamp((t - SEND - 0.08) / (HATS - SEND - 0.08))));
  const head = getPointAtLength(line.path, Math.min(line.head, line.length - 0.01));
  const agent = agentCursor(t);
  const shift = cardShift(t);

  return (
    <AbsoluteFill style={{ background: clear > 0 ? `color-mix(in srgb, ${C.night} ${Math.round((1 - clear) * 100)}%, transparent)` : C.night, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${640 - cam.cx * cam.s}px, ${360 - cam.cy * cam.s}px) scale(${cam.s})` }}>
        {/* The mess outside the phone, out of focus */}
        {GHOSTS.map((g, i) => {
          const v = vis(t, g.at);
          const gone = clamp((t - g.collapse) / 0.2);
          if (t < g.at || gone >= 1) return null;
          return (
            <Bubble
              key={`g${i}`}
              text={g.text}
              style={{
                left: g.x,
                top: g.y - (t - g.at) * 6 + drift(t, i) * 6,
                opacity: v.o * (0.3 + 0.08 * g.depth) * (1 - gone),
                filter: `blur(${2.5 + g.depth * 1.3 + v.blur}px)`,
                transform: `scale(${(0.9 + g.depth * 0.08) * (1 - gone * 0.4)})`,
              }}
            />
          );
        })}

        {/* The phone's glass, lit on B1.1 */}
        <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={PHONE.x} y={PHONE.y} width={PHONE.w} height={PHONE.h} rx={PHONE.r} style={{ fill: C.glass, opacity: lit }} />
        </svg>

        {/* The screen: header and chat */}
        <div style={{ position: "absolute", left: SCREEN.x, top: SCREEN.y, width: SCREEN.w, height: SCREEN.h, borderRadius: SCREEN.r, overflow: "hidden", opacity: lit }}>
          {MSGS.map((m, i) => {
            if (t < m.at - 0.01) return null;
            const { shift: up, rank } = pushed(t, i);
            const h = bubbleHeight(m.text);
            const v = vis(t, m.at);
            const c = clamp((t - collapseAt(i)) / 0.22);
            if (c >= 1) return null;
            const blur = Math.max(0, rank - 6) * 0.9 + v.blur * 0.5;
            const fade = 1 - clamp((rank - 7) * 0.12, 0, 0.6);
            return (
              <Bubble
                key={i}
                text={m.text}
                mine={m.mine}
                style={{
                  top: CHAT_BOTTOM - up - h + (1 - rise(t, i)) * (h + GAP),
                  [m.mine ? "right" : "left"]: 14,
                  opacity: v.o * fade * (1 - c),
                  filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
                  transform: `scale(${(0.82 + 0.18 * v.e) * (1 - 0.5 * easeIn(c))}, ${(0.82 + 0.18 * v.e) * (1 - 0.8 * c)})`,
                  transformOrigin: m.mine ? "100% 100%" : "0 100%",
                }}
              />
            );
          })}
          {/* Header over the chats as they scroll up */}
          <div style={{ position: "absolute", left: 0, top: 0, width: SCREEN.w, height: HEADER + 14, background: `linear-gradient(${C.glass} 78%, transparent)` }}>
            <div style={{ position: "absolute", left: SCREEN.w / 2 - 42, top: 10, width: 84, height: 22, borderRadius: 11, background: C.night }} />
            <div style={{ position: "absolute", left: 0, top: 40, width: SCREEN.w, textAlign: "center", font: `600 13px/18px ${FONT.text}`, color: C.mist }}>
              Festa da Sofia · 6 chats
            </div>
          </div>
        </div>

        {/* The red line */}
        <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path
            d={line.path}
            style={{
              fill: "none",
              stroke: C.red,
              strokeWidth: 5,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeDasharray: `${Math.max(0.01, line.head - line.tail)} ${line.length * 2}`,
              strokeDashoffset: -line.tail,
            }}
          />
          {head && line.drawing && line.head > line.tail + 1 ? <circle cx={head.x} cy={head.y} r={6.5} style={{ fill: C.red }} /> : null}
        </svg>

        {/* The brief, riding the line off once sent */}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${shift}px)` }}>
          <BriefCard t={t} x={CARD_POS.x} y={CARD_POS.y} appear={CARD_IN} rows={[CARD_IN, bar(6, 2), bar(6, 3), bar(6, 4)]} buttonAt={bar(7)} pressAt={SEND} />
        </div>

        {/* The dots streaming from the chat into the brief */}
        <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {DOTS.map((d, i) => {
            const u = (t - d.at) / d.dur;
            if (u < 0 || u > 1) return null;
            const e = easeInOut(u);
            const cx = lerp(d.from[0], d.to[0], e);
            const cy = lerp(d.from[1], d.to[1], e) - Math.sin(Math.PI * e) * 110;
            const o = clamp(u / 0.08) * (1 - clamp((u - 0.75) / 0.25));
            return <circle key={i} cx={cx} cy={cy} r={4.2} style={{ fill: d.colour, opacity: o }} />;
          })}
        </svg>

        <Cursor x={agent.x} y={agent.y} colour={C.teal} label="Ana's agent" press={agent.press} opacity={agent.o} />
      </div>

      {!inFilm && <OpeningSound />}
    </AbsoluteFill>
  );
}

/* ---------- The sound ---------- */

function OpeningSound() {
  return (
    <>
      <Music fadeOutAt={OPENING_END - 0.4} />
      <Voice until={OPENING_END} />
      <OpeningSfx />
    </>
  );
}

/** The opening's sound effects (the whole film plays them under its own music and voice). */
export function OpeningSfx() {
  return (
    <>
      <Sfx name="whoosh" at={bar(0, 4)} gain={0.5} />
      <Sfx name="tap" at={LIGHT} gain={0.9} />
      {MSGS.slice(1).map((m, i) => (
        <Sfx key={i} name={m.mine ? "tick-high" : "tick"} at={m.at} gain={m.at >= bar(4) ? 0.55 : 0.8} />
      ))}
      <Sfx name="whoosh" at={bar(5, 3)} gain={0.55} />
      <Sfx name="tap" at={CARD_IN} gain={0.5} />
      {[bar(6, 2), bar(6, 3), bar(6, 4), bar(7)].map((at, i) => (
        <Sfx key={`r${i}`} name="tap" at={at} gain={0.3} />
      ))}
      <Sfx name="click" at={SEND} gain={1} />
      <Sfx name="whoosh" at={HATS} gain={0.75} />
    </>
  );
}

