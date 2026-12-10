/*
 * The final drop, shots 16 to 18, B32.1 to B35.1 (61.6 to 67.5 s): the convention (ticket 81a's world), cut on the
 * beats (craft rule 3), the dots and the wireframe carrying across each cut.
 *   16, "10,000 a day": the pack's point bursts into a huge "10,000" that dots fill; B32.2 the swarm draws the
 *       convention's halls behind it; B32.3 (from the gates) Agents' cursors in teal and yellow stream in by the
 *       hundred, each carrying a brief; B32.4 "212 suppliers" stacks up as rows, whose lines become the expo floor;
 *   17, one cut a beat, one word low on each: "Plan." (the line drawing the expo floor), "See." (the main stage as
 *       the 3D Studio shows it, turning real in the beat), "Contract." (contracts stacking, signed), "Pay." (the
 *       Wallet releasing a milestone), which drops away onto the live convention;
 *   18, "Run.": clip C3 for two beats, then from its framing the camera pulls back fast, up and out through the roof,
 *       over the whole convention alive; check-in counts up to 8,412 of 10,000. It runs on into shot 19.
 * The convention's clock is 0 on B34.1 (clip C3's start frame), as in its test.
 */
import { Video } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { BAR, BEAT, bar, toFrame } from "../beats";
import { shot16, shot17plan, shot17see, shot18, SHOT18_CUT } from "../convention/cameras";
import { ConventionCanvas } from "../convention/Convention";
import { conventionParts } from "../convention/Wire";
import { toScreen, type CameraKey, type Vec3 } from "../festa/cameras";
import { rng } from "../festa/crowd";
import { drawnCount, type RevealTiming } from "../festa/reveal";
import { clamp, easeIn, easeInOut, easeOut, lerp, vis } from "../motion";
import { C, FONT } from "../theme";
import { CheckInCard } from "../ui/CheckInCard";
import { ContractCard, CONTRACT_CARD } from "../ui/ContractCard";
import { Cursor } from "../ui/Cursor";
import { StudioLabel } from "../ui/StudioChecks";
import { Title } from "../ui/Title";
import { WalletCard, WALLET_CARD } from "../ui/WalletCard";
import { DropFigure, type FigureSpec } from "./Drop";

export const FINAL_FROM = bar(32);
export const FINAL_TO = bar(35);
/** The convention's clock: 0 on B34.1. */
const ZERO = bar(34);
const W = 1280;
const H = 720;

const mix = (a: Vec3, b: Vec3, u: number): Vec3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

/** B32.3's beat cut: from outside the front gates (the convention's front, z 181), looking in over the halls. */
const gates = (u: number): CameraKey => {
  const e = easeInOut(u);
  return { position: mix([72, 34, 262], [72, 31, 252], e), target: mix([72, 2, 150], [72, 2, 148], e), fov: 40 };
};

/** Shot 16's drift across its last three beats (B32.2 to B33.1), cut away from on B32.3. */
const drift16 = (t: number) => shot16(clamp((t - bar(32, 2)) / (3 * BEAT)));

type Passage = { from: number; to: number; camera?: (t: number) => CameraKey; blue?: boolean; word?: string };
const across = (from: number, to: number, move: (u: number) => CameraKey) => (t: number) => move(clamp((t - from) / (to - from)));
const PASSAGES: Passage[] = [
  { from: bar(32), to: bar(32, 2), blue: true },
  { from: bar(32, 2), to: bar(32, 3), camera: drift16 },
  { from: bar(32, 3), to: bar(32, 4), camera: across(bar(32, 3), bar(32, 4), gates) },
  { from: bar(32, 4), to: bar(33), camera: drift16 },
  { from: bar(33), to: bar(33, 2), camera: across(bar(33), bar(33, 2), shot17plan), word: "Plan." },
  { from: bar(33, 2), to: bar(33, 3), camera: across(bar(33, 2), bar(33, 3), shot17see), word: "See." },
  { from: bar(33, 3), to: bar(33, 4), blue: true, word: "Contract." },
  { from: bar(33, 4), to: bar(34), blue: true, word: "Pay." },
  { from: bar(34), to: bar(35), camera: across(bar(34), bar(35), shot18) },
];
const passageAt = (t: number) => PASSAGES.find((p) => t >= p.from && t < p.to) ?? PASSAGES[PASSAGES.length - 1];

/**
 * The reveal on the convention's clock (as its test): the line draws the halls from B32.2 and the expo floor through
 * "Plan."; on "See." the wipe turns the Studio's view of the stage real in the beat.
 */
const REVEAL: RevealTiming = { drawFrom: bar(32, 2) - ZERO, perPart: BAR / 2, parts: 2, wipeFrom: bar(33, 2) - ZERO, wipeFor: BEAT * 0.85 };
/** Where C3 cuts out (two beats into shot 18). */
const CLIP_OUT = bar(34) + SHOT18_CUT * BAR;

/* ---------- Shot 16: "10,000" ---------- */

const FIG: FigureSpec = { text: "10,000", size: 270, cx: 640, cy: 318, count: 1800, drop: bar(32), behind: bar(32, 2), small: bar(32, 3), leave: bar(33), seed: 10 };

/** B32.3: Agents' cursors in teal and yellow streaming in to the gates by the hundred, each with its brief. */
const AGENTS = Array.from({ length: 150 }, (_, i) => {
  const r = rng(3200 + i);
  const side = r();
  // From the bottom edge and the lower sides of the frame.
  const start: [number, number] = side < 0.6 ? [r() * W, H + 30] : side < 0.8 ? [-30, 380 + r() * 340] : [W + 30, 380 + r() * 340];
  return { start, gateX: 22 + r() * 100, delay: r() * 0.3, dur: 0.24 + r() * 0.16, colour: i % 2 ? C.teal : C.yellow };
});

function Agents({ t }: { t: number }) {
  const from = bar(32, 3);
  if (t < from || t >= bar(32, 4)) return null;
  const key = gates(clamp((t - from) / BEAT));
  return (
    <>
      {AGENTS.map((a, i) => {
        const u = (t - from - a.delay) / a.dur;
        if (u <= 0) return null;
        const g = toScreen(key, [a.gateX, 1, 181], W, H);
        const e = easeOut(clamp(u));
        const x = lerp(a.start[0], g.x, e);
        const y = lerp(a.start[1], g.y, e);
        const o = 1 - clamp((u - 1) / 0.25);
        if (o <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
            <div style={{ position: "absolute", left: x + 9, top: y + 13, width: 15, height: 10, borderRadius: 2.5, background: C.white, boxShadow: `0 0 0 1px ${C.night}` }} />
            <Cursor x={x} y={y} colour={a.colour} scale={0.85} />
          </div>
        );
      })}
    </>
  );
}

/** B32.4: "212 suppliers" stacking up as rows; on B33.1 the rows' lines stretch into the expo floor's grid and go. */
const SUPPLIER_ROWS = ["Stage and sound", "LED screens", "Exhibitor booths", "Lighting", "Food courts", "Check-in gates", "Security", "Furniture", "Signage", "Cleaning", "Medical team", "Streaming"];
const ROWS = { x: 640, y: 150, w: 480, h: 34 };

function Rows({ t }: { t: number }) {
  const from = bar(32, 4);
  const out = bar(33);
  if (t < from || t > out + 0.3) return null;
  const n = Math.round(212 * easeOut(clamp((t - from) / (BEAT * 0.9))));
  const grid = easeInOut(clamp((t - out) / 0.25));
  const head = vis(t, from);
  return (
    <>
      <div style={{ position: "absolute", left: ROWS.x, top: ROWS.y - 66, opacity: head.o * (1 - grid), transform: `translateY(${head.dy}px)`, display: "flex", alignItems: "baseline", gap: 12 }}>
        <span style={{ font: `600 52px/1 ${FONT.numbers}`, color: C.white, fontVariantNumeric: "tabular-nums", minWidth: 96 }}>{n}</span>
        <span style={{ font: `600 28px/1 ${FONT.text}`, color: C.white }}>suppliers</span>
      </div>
      {SUPPLIER_ROWS.map((name, i) => {
        const at = from + i * 0.026;
        const k = easeOut(clamp((t - at) / 0.12));
        if (k <= 0) return null;
        const y = ROWS.y + i * ROWS.h + (1 - k) * 40;
        // The rows' lines become the floor's: they stretch to the frame's width and fade as "Plan." comes in.
        const x0 = lerp(ROWS.x, 0, grid);
        const w = lerp(ROWS.w, W, grid);
        return (
          <div key={name} style={{ position: "absolute", left: x0, top: y, width: w, height: ROWS.h, boxSizing: "border-box", borderTop: `1px solid rgba(195, 211, 236, ${0.5 * (1 - grid)})`, opacity: k * (1 - grid * 0.9) }}>
            <span style={{ position: "absolute", left: 4, top: 7, font: `600 15px/20px ${FONT.text}`, color: C.white, opacity: 1 - grid }}>{name}</span>
            <span style={{ position: "absolute", right: 4, top: 6, height: 22, padding: "0 9px", borderRadius: 11, background: "var(--tint-teal)", color: C.night, font: `600 12px/22px ${FONT.text}`, opacity: 1 - grid }}>Booked</span>
          </div>
        );
      })}
    </>
  );
}

/* ---------- Shot 17: "Contract." and "Pay." ---------- */

const CONTRACTS = [
  { supplier: "Stage and sound", dx: 0, dy: 0 },
  { supplier: "Exhibitor booths", dx: 26, dy: 22 },
  { supplier: "Food courts", dx: 52, dy: 44 },
];

function Contracts({ t }: { t: number }) {
  const from = bar(33, 3);
  if (t < from - 0.02 || t >= bar(33, 4)) return null;
  const k = 0.78;
  const x0 = 560;
  const y0 = 120;
  return (
    <div style={{ position: "absolute", left: x0, top: y0, transform: `scale(${k})`, transformOrigin: "0 0" }}>
      {CONTRACTS.map((c, i) => {
        const at = from + i * 0.07;
        const e = easeOut(clamp((t - at) / 0.14));
        if (e <= 0) return null;
        return (
          <div key={c.supplier} style={{ position: "absolute", left: c.dx + (1 - e) * 120, top: c.dy, opacity: clamp(e * 4) }}>
            <ContractCard t={t} x={0} y={0} appear={at} signAt={at + 0.08} confirmAt={at + 0.16} stampAt={i === 2 ? STAMP_AT : Infinity} event="Convention" supplier={c.supplier} signer="the organiser's agent" />
          </div>
        );
      })}
    </div>
  );
}

const WALLET = { x: 620, y: 140 };
const PAY = bar(33, 4);
/** When each of the Wallet's rows is paid (a coin each). */
const PAID_AT = [0.06, 0.13, 0.2, 0.27].map((d) => PAY + d);
/** The stamp on the last contract of the stack. */
const STAMP_AT = bar(33, 3) + 0.34;

function Wallet({ t }: { t: number }) {
  if (t < PAY - 0.02 || t > bar(34) + 0.3) return null;
  const paid = Math.round(212 * easeOut(clamp((t - PAY) / (BEAT * 0.85))));
  // On B34.1 it drops away onto the live convention.
  const drop = easeIn(clamp((t - bar(34)) / 0.24));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${drop * 260}px)`, opacity: 1 - drop }}>
      <WalletCard
        t={t}
        x={WALLET.x}
        y={WALLET.y}
        appear={PAY}
        leave={bar(34) + 0.4}
        paidAt={PAID_AT}
        paid={paid}
        event="Convention"
        rows={["Stage and sound", "Exhibitor booths", "Food courts", "Security"]}
        total={212}
        from="Milestone released: day one, on each contract"
      />
    </div>
  );
}

/** The swarm's red cursors on the line's pen as it draws the halls and the expo floor (B32.2 to "See."), as in shot 4. */
const WIRE = (() => {
  const parts = conventionParts();
  return { segs: parts.flat(), sizes: parts.map((p) => p.length) };
})();
const SWARM_LAGS = [0, 60, 150];

function Swarm({ t, camera }: { t: number; camera: CameraKey }) {
  if (t < bar(32, 2) || t >= bar(33, 2)) return null;
  const count = drawnCount(REVEAL, WIRE.sizes, t - ZERO);
  if (count <= 0) return null;
  return (
    <>
      {SWARM_LAGS.map((lag, i) => {
        const at = Math.max(0, Math.min(WIRE.segs.length - 1, count - 1 - lag));
        const p = toScreen(camera, WIRE.segs[at][1], W, H);
        return p.front ? <Cursor key={i} x={p.x} y={p.y} colour={C.red} label={i === 0 ? "Bash" : undefined} scale={1.5} /> : null;
      })}
    </>
  );
}

/** One word low on the picture (Clash, sentence case), landing on its beat (shot 17), or "Run." on the right. */
function Word({ t, from, to, text, right }: { t: number; from: number; to: number; text: string; right?: boolean }) {
  if (t < from || t >= to) return null;
  const v = vis(t, from);
  return (
    <div
      style={{
        position: "absolute",
        ...(right ? { right: 96 } : { left: 72 }),
        bottom: 56,
        font: `600 88px/1 ${FONT.text}`,
        color: C.white,
        opacity: v.o,
        transform: `translateY(${v.dy}px)`,
        textShadow: "0 2px 22px rgba(8, 12, 30, 0.6)",
      }}
    >
      {text}
    </div>
  );
}

/* ---------- The shots ---------- */

/** `t` is the picture's clock; `filmTime` places clip C3 on the film's (pace.ts), where it plays at its own speed. */
export function FinalDrop({ t, frame, filmTime = (p) => p }: { t: number; frame: number; filmTime?: (p: number) => number }) {
  const shot = passageAt(t);
  // The camera belongs to this frame's passage, so the motion blur never smears across a beat cut.
  const camera = (w: number) => {
    const p = shot.camera ? shot : PASSAGES[1];
    return p.camera!(w + ZERO);
  };
  const rowsDim = t >= bar(32, 4) && t < bar(33) ? 0.6 : 0;
  return (
    <AbsoluteFill style={{ background: C.night }}>
      {t >= bar(32, 2) - 0.02 && <ConventionCanvas t={t - ZERO} frame={frame} camera={camera} reveal={REVEAL} />}
      {(shot.blue || rowsDim > 0) && <AbsoluteFill style={{ background: C.night, opacity: shot.blue ? 1 : rowsDim }} />}
      <Sequence from={toFrame(filmTime(bar(34)))} durationInFrames={toFrame(filmTime(CLIP_OUT)) - toFrame(filmTime(bar(34)))} layout="none">
        <AbsoluteFill>
          <Video src={staticFile("clips/c3-stage.mp4")} muted />
        </AbsoluteFill>
      </Sequence>
      <DropFigure t={t} fig={FIG} />
      <Title t={t} from={bar(32) + 0.1} to={bar(33)} text="A convention · 212 suppliers" size={26} bottom={48} />
      {shot.camera && <Swarm t={t} camera={shot.camera(t)} />}
      <StudioLabel t={t} appear={bar(33, 2)} leave={bar(33, 3) - 0.05} place="Convention · main stage" />
      <Agents t={t} />
      <Rows t={t} />
      <Contracts t={t} />
      <Wallet t={t} />
      {PASSAGES.filter((p) => p.word).map((p) => (
        <Word key={p.word} t={t} from={p.from} to={p.to} text={p.word!} />
      ))}
      <Word t={t} from={bar(34)} to={bar(35) + 0.02} text="Run." right />
      {t >= bar(34) && <CheckInCard t={t} x={40} y={H - 160} appear={bar(34)} count={BAR} from={8236} to={8412} of={10000} />}
    </AbsoluteFill>
  );
}

/** For the sound: the beat cuts of the final drop (every passage after the drop's own beat), the stamp, the coins. */
export const FINAL_TIMES = { cuts: PASSAGES.slice(1, -1).map((p) => p.from), rows: bar(32, 4), stamp: STAMP_AT, paid: PAID_AT };
