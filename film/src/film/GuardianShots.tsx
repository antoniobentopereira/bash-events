/*
 * Shots 13 to 15, B24.1 to B32.1 (46 to 61.6 s), the quieter build: a person answers for every event.
 *   13, "A person answers for it": the white dot left by the wedding becomes Marina's cursor over the tennis open at
 *       dusk on its final day (ticket 79a's world); the rain alert reaches her (B24.3), she replies (B25.3) and the
 *       tent crew sets off for the clubhouse, "Solved, organiser told" (B26.3); she clicks on the clubhouse and her
 *       ring spreads (B27.1);
 *   14, "Every one": on B28.1 the ring keeps spreading as the camera pulls back over the city at night (ticket 82a's
 *       world, which starts exactly on shot 13's last framing); the Guardians' ticks land on the venues on the beats,
 *       more each bar, "110,000 events a year" counts up, and on B30.1 Ana's festa (still wireframe) gets Juliana's;
 *   15, "Pack again": as the hats come back (B31.1) every venue's dots lift and stream into the centre, faster each
 *       beat, one point on the pickup (B31.4), which bursts on the final drop (FinalDrop.tsx).
 * The tennis open's clock is the film's from B24.1 in both canvases, so the crew walks on across the cut.
 */
import { AbsoluteFill, useVideoConfig } from "remotion";
import { bar } from "../beats";
import { shot14 } from "../city/cameras";
import { CityCanvas } from "../city/City";
import { TENNIS_AT, VENUES, type Venue } from "../city/plan";
import { JULIANA_UNTIL, placeTicks, type Tick } from "../city/ticks";
import { toScreen, type CameraKey, type Vec3 } from "../festa/cameras";
import { rng } from "../festa/crowd";
import { clamp, easeInOut, easeOut, lerp } from "../motion";
import { shot13 } from "../tennis/cameras";
import { CLUBHOUSE } from "../tennis/layout";
import { C, CROWD, FONT } from "../theme";
import { AlertCard, ALERT_CARD } from "../ui/AlertCard";
import { Cursor } from "../ui/Cursor";
import { GuardianTick } from "../ui/GuardianTick";
import { Title } from "../ui/Title";
import { OpenCanvas } from "./TennisShots";
import { CITY_PACK_AT, CITY_PACK_FROM, cityPacked, MARINA, ring, spiral } from "./timeline";
import { GUARDIAN_DOT } from "./WeddingShots";

export const GUARDIAN_FROM = bar(24);
const SHOT13 = { from: bar(24), to: bar(28) };
const SHOT14 = { from: bar(28), to: bar(31) };
export const GUARDIAN_TO = bar(32);

const W = 1280;
const H = 720;
const CENTRE: [number, number] = [640, 360];

/** The tennis open's world clock: 0 on B24.1. The crew sets off on MARINA.crew, in both canvases. */
const TENNIS_ZERO = bar(24);
const CREW_FROM = MARINA.crew - TENNIS_ZERO;
const CITY_CLOCKS = { tennis: (t: number) => t - TENNIS_ZERO };

/** Shot 13's camera as a function of the film's time (shot13's slow drift across its four bars). */
const tennisCamera = (t: number): CameraKey => shot13(clamp((t - SHOT13.from) / (SHOT13.to - SHOT13.from)));
/** The city's camera: shot 14's pull back, held on its last framing through shot 15. */
const cityCamera = (t: number): CameraKey => shot14(clamp((t - SHOT14.from) / (SHOT14.to - SHOT14.from)));

/** The clubhouse's veranda, where the trophy ceremony moves and Marina clicks (the open's metres, and the city's). */
const VERANDA: Vec3 = [CLUBHOUSE.main.x1 + 1.7, 3.2, (CLUBHOUSE.main.y0 + CLUBHOUSE.main.y1) / 2];
const VERANDA_IN_CITY: Vec3 = [VERANDA[0] + TENNIS_AT.x, VERANDA[1], VERANDA[2] + TENNIS_AT.z];
const veranda = (t: number) => (t < SHOT14.from ? toScreen(tennisCamera(t), VERANDA, W, H) : toScreen(cityCamera(t), VERANDA_IN_CITY, W, H));

/* ---------- Shot 13: Marina ---------- */

const CARD = { x: W - ALERT_CARD.w - 40, y: 40 };
/** Where her cursor presses Reply on the card. */
const REPLY_AT: [number, number] = [CARD.x + 210, CARD.y + 150];

/** Her cursor: the white dot grows into it; to the card to reply; across to the clubhouse; the click on B27.1. */
function marinaAt(t: number): { x: number; y: number; press: number } {
  const v = veranda(t);
  const toCard = easeInOut(clamp((t - (SHOT13.from + 0.35)) / (MARINA.reply - 0.12 - SHOT13.from - 0.35)));
  const toVeranda = easeInOut(clamp((t - (MARINA.crew + 0.1)) / (MARINA.ring - 0.3 - MARINA.crew - 0.1)));
  const x = lerp(lerp(GUARDIAN_DOT.x, REPLY_AT[0], toCard), v.x, toVeranda);
  const y = lerp(lerp(GUARDIAN_DOT.y, REPLY_AT[1], toCard), v.y, toVeranda);
  const pressAt = (at: number) => clamp(1 - Math.abs(t - at) / 0.12);
  return { x, y, press: Math.max(pressAt(MARINA.reply), pressAt(MARINA.ring)) };
}

function Marina({ t }: { t: number }) {
  if (t >= SHOT14.from + 0.4) return null;
  const m = marinaAt(t);
  const grow = easeOut(clamp((t - SHOT13.from) / 0.3));
  const out = 1 - clamp((t - SHOT14.from) / 0.4);
  return (
    <>
      {grow < 1 && (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <circle cx={GUARDIAN_DOT.x} cy={GUARDIAN_DOT.y} r={6} style={{ fill: C.white, opacity: 1 - grow }} />
        </svg>
      )}
      <Cursor x={m.x} y={m.y} colour={C.white} label="Marina · Guardian" press={m.press} opacity={grow * out} scale={1.5 + 0.2 * grow} />
    </>
  );
}

/** Her ring: from the clubhouse on B27.1, spreading over the open and on over the city as the camera pulls back. */
function Ring({ t }: { t: number }) {
  const { r, o } = ring(t);
  if (o <= 0) return null;
  const c = veranda(t);
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <circle cx={c.x} cy={c.y} r={r} style={{ fill: "none", stroke: C.white, strokeWidth: 3, opacity: o }} />
      <circle cx={c.x} cy={c.y} r={r * 0.82} style={{ fill: "none", stroke: C.white, strokeWidth: 1.2, opacity: o * 0.45 }} />
    </svg>
  );
}

/* ---------- Shot 14: the ticks and "110,000" ---------- */

const onScreen = (v: Venue, t: number) => {
  const p = toScreen(cityCamera(t), [v.x, v.y, v.z], W, H);
  return { ...p, inside: p.front && p.x > 60 && p.x < W - 60 && p.y > 60 && p.y < H - 170 };
};
/** Every tick of shot 14: the venue it lands on and when (film seconds). */
export const CITY_TICKS: Tick[] = placeTicks(onScreen);

function Ticks({ t }: { t: number }) {
  if (t < SHOT14.from || t >= CITY_PACK_FROM + 0.3) return null;
  const key = cityCamera(t);
  const out = 1 - clamp((t - CITY_PACK_FROM) / 0.25);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      {CITY_TICKS.map((k) => {
        const v = VENUES[k.venue];
        const p = toScreen(key, [v.x, v.y, v.z], W, H);
        if (!p.front) return null;
        const juliana = v.kind === "festa";
        return <GuardianTick key={k.venue} t={t} at={k.at} x={p.x} y={p.y} scale={juliana ? 1 : 0.62} label={juliana && t < JULIANA_UNTIL ? "Checked by Juliana · Guardian" : undefined} />;
      })}
    </AbsoluteFill>
  );
}

/** "110,000 events a year" (B28.1 to B30.1): Switzer counting up over its first bar, low on the left. */
function Figure({ t }: { t: number }) {
  const from = SHOT14.from;
  const to = bar(30);
  if (t < from - 0.01 || t > to + 0.25) return null;
  const n = Math.round(110000 * easeOut(clamp((t - from - 0.05) / 1.6)) / 10) * 10;
  const inK = easeOut(clamp((t - from) / 0.3));
  const outK = clamp((t - to + 0.14) / 0.2);
  return (
    <div style={{ position: "absolute", left: 72, bottom: 56, opacity: inK * (1 - outK), transform: `translateY(${(1 - inK) * 14 - outK * 8}px)`, textShadow: "0 2px 18px rgba(8, 12, 30, 0.55)" }}>
      <div style={{ font: `600 96px/1 ${FONT.numbers}`, color: C.white, fontVariantNumeric: "tabular-nums", letterSpacing: -2 }}>{n.toLocaleString("en-US")}</div>
      <div style={{ font: `600 34px/1.1 ${FONT.text}`, color: C.white, marginTop: 6 }}>events a year</div>
    </div>
  );
}

/* ---------- Shot 15: the city's dots pack ---------- */

/** Every venue on screen at B31.1 becomes a few dots (its guests); the ticked ones are white. */
const PACK_DOTS = (() => {
  const key = cityCamera(CITY_PACK_FROM);
  const ticked = new Set(CITY_TICKS.map((k) => k.venue));
  const r = rng(3131);
  const out: { x: number; y: number; fill: string; delay: number }[] = [];
  VENUES.forEach((v, i) => {
    const p = toScreen(key, [v.x, v.y, v.z], W, H);
    if (!p.front || p.x < -60 || p.x > W + 60 || p.y < -60 || p.y > H + 60) return;
    const n = ticked.has(i) ? 10 : 7;
    for (let k = 0; k < n; k++) {
      out.push({ x: p.x + (r() - 0.5) * 22, y: p.y + (r() - 0.5) * 14, fill: ticked.has(i) && k < 2 ? C.white : CROWD[(i + k) % CROWD.length], delay: r() * 0.18 });
    }
  });
  return out;
})();

function Pack({ t }: { t: number }) {
  if (t < CITY_PACK_FROM || t >= GUARDIAN_TO) return null;
  const point = clamp((t - CITY_PACK_AT + 0.04) / 0.05);
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      {point < 1 &&
        PACK_DOTS.map((d, i) => {
          const s = t - CITY_PACK_FROM - d.delay;
          // Each venue's dots lift off it, then stream into the centre.
          const lift = easeOut(clamp(s / 0.22)) * 12;
          const [x, y] = spiral([d.x, d.y - lift], CENTRE, cityPacked(t));
          return <circle key={i} cx={x} cy={y} r={lerp(2.8, 2, cityPacked(t))} style={{ fill: d.fill, opacity: clamp(s / 0.08 + 0.4) }} />;
        })}
      {point > 0 && <circle cx={CENTRE[0]} cy={CENTRE[1]} r={6 + 1.5 * Math.sin(Math.min(1, (t - CITY_PACK_AT) / 0.4) * Math.PI)} style={{ fill: C.white }} />}
    </svg>
  );
}

/* ---------- The shots ---------- */

export function GuardianShots({ t, frame }: { t: number; frame: number }) {
  const tennisIn = easeInOut(clamp((t - SHOT13.from) / 0.6));
  const cityOut = easeInOut(clamp((t - CITY_PACK_FROM) / 0.45));
  return (
    <AbsoluteFill style={{ background: C.night }}>
      {t < SHOT14.from && (
        <AbsoluteFill style={{ opacity: tennisIn }}>
          <OpenCanvas t={t - TENNIS_ZERO} frame={frame} camera={(w) => tennisCamera(w + TENNIS_ZERO)} variant="dusk" crewFrom={CREW_FROM} />
        </AbsoluteFill>
      )}
      {t >= SHOT14.from && cityOut < 1 && (
        <AbsoluteFill style={{ opacity: 1 - cityOut }}>
          <CityCanvas t={t} frame={frame} camera={cityCamera} clocks={CITY_CLOCKS} crewFrom={CREW_FROM} />
        </AbsoluteFill>
      )}
      <AlertCard t={t} x={CARD.x} y={CARD.y} alert={MARINA.alert} reply={MARINA.reply} solved={MARINA.solved} leave={SHOT14.from - 0.1} />
      <Title t={t} from={bar(26)} to={bar(28)} text="A person answers for it." />
      <Marina t={t} />
      <Ring t={t} />
      <Ticks t={t} />
      <Figure t={t} />
      <Pack t={t} />
    </AbsoluteFill>
  );
}

/** For the sound: when each city tick lands, and Juliana's. */
export const GUARDIAN_TIMES = { ticks: CITY_TICKS.map((k) => ({ at: k.at, juliana: VENUES[k.venue].kind === "festa" })) };
