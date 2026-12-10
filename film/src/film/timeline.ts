/*
 * The film from the hats to the end (storyboard shots 4 to 21, docs/film-2.md), as pure functions of the picture's
 * clock in seconds (pace.ts maps it onto the music): where each shot starts and ends on the bar grid, the swarm's booking count, the packs
 * of dots before the two drops, the ending's moments (tickets 83 and 84), and the festa's one continuous camera (shots 4 to 6: the wireframe, the dive into the 3D Studio's
 * view at a guest's eye height, the rise to the high view, then straight above for the pack).
 */
import { BAR, BEAT, bar } from "../beats.ts";
import { shot4, shot5, type CameraKey, type Vec3 } from "../festa/cameras.ts";
import type { RevealTiming } from "../festa/reveal.ts";
import { clamp, easeInOut, smooth } from "../motion.ts";
import { PICTURE_END } from "./pace.ts";

/** A shot of the storyboard: its number, its name there, and where it starts and ends (film seconds). */
export type Shot = { n: number; name: string; from: number; to: number };

/**
 * Every shot from the hats to the end, back to back, each starting on a bar line, on the picture's clock (pace.ts:
 * the film plays some of them slower or faster on the longer track; shot 21 runs to the track's end).
 */
export const SHOTS: Shot[] = [
  { n: 4, name: "Bash plans it", from: bar(8), to: bar(12) },
  { n: 5, name: "See it before you pay", from: bar(12), to: bar(15) },
  { n: 6, name: "Pack", from: bar(15), to: bar(16) },
  { n: 7, name: "1,200 a day", from: bar(16), to: bar(17) },
  { n: 8, name: "Contract.", from: bar(17), to: bar(18) },
  { n: 9, name: "Pay.", from: bar(18), to: bar(19) },
  { n: 10, name: "The open, live", from: bar(19), to: bar(20) },
  { n: 11, name: "Verified in person", from: bar(20), to: bar(22) },
  { n: 12, name: "The aisle", from: bar(22), to: bar(24) },
  { n: 13, name: "A person answers for it", from: bar(24), to: bar(28) },
  { n: 14, name: "Every one", from: bar(28), to: bar(31) },
  { n: 15, name: "Pack again", from: bar(31), to: bar(32) },
  { n: 16, name: "10,000 a day", from: bar(32), to: bar(33) },
  { n: 17, name: "Plan. See. Contract. Pay.", from: bar(33), to: bar(34) },
  { n: 18, name: "Run.", from: bar(34), to: bar(35) },
  { n: 19, name: "All at once", from: bar(35), to: bar(36) },
  { n: 20, name: "Sofia's party", from: bar(36), to: bar(37) },
  { n: 21, name: "The wordmark", from: bar(37), to: PICTURE_END },
];

/* ---------- Shot 4: the swarm books Ana's suppliers ---------- */

export const SUPPLIERS = 14;
const FIRST_BOOKING = bar(8, 3);
const LAST_BOOKING = bar(11, 4);
/** Each gap between bookings is this much of the one before (Antonio's tweak in 84: the count fills up like a bottle). */
const SPEED_UP = 0.82;

/**
 * The time each supplier is booked (for its sound and its tick): from B8.3 to the 14th on B11.4, the gaps shrinking
 * geometrically, so the first few take their time and the rest come faster and faster.
 */
export const BOOKINGS = (() => {
  const gaps = Array.from({ length: SUPPLIERS - 1 }, (_, i) => Math.pow(SPEED_UP, i));
  const unit = (LAST_BOOKING - FIRST_BOOKING) / gaps.reduce((a, b) => a + b, 0);
  let at = FIRST_BOOKING;
  return [at, ...gaps.map((g, i) => (i === gaps.length - 1 ? LAST_BOOKING : (at += g * unit)))];
})();

/** How many suppliers Bash has booked at `t`. */
export const booked = (t: number): number => BOOKINGS.filter((at) => t >= at - 1e-9).length;

/**
 * The festa's reveal on the film's clock. Each supplier booked builds its part of the festa (Antonio's note on 84):
 * the line starts drawing a part on each booking (festa/Wireframe.tsx's PARTS: the hall with the venue first),
 * faster and faster with the count; the wipe crosses in one bar from B11.3 as the camera dives (the Studio's view
 * is real by B12.3); shot 6 runs it back to wireframe and fades it before the pack.
 */
export const FESTA_REVEAL: RevealTiming = {
  drawFrom: bar(8),
  perPart: BEAT,
  parts: SUPPLIERS,
  partAt: BOOKINGS,
  wipeFrom: bar(11, 3),
  wipeFor: BAR,
  unwipeFrom: bar(15),
  unwipeFor: 0.7,
  fadeFrom: bar(15) + 0.55,
  fadeFor: 0.75,
};

/* ---------- Shot 6: the 250 pack into one point ---------- */

/** The spiral to the centre starts once the guests have become dots, and ends in one point on the pickup (B15.4). */
export const PACK_FROM = bar(15) + 0.45;
export const PACK_AT = bar(15, 4);

/** How far the pack has gone, 0 to 1. */
export const packed = (t: number) => easeInOut(clamp((t - PACK_FROM) / (PACK_AT - PACK_FROM)));

/** A point `u` (0 to 1) of the way along its spiral from `p` into `c`: turning as it closes in. */
export function spiral(p: [number, number], c: [number, number], u: number): [number, number] {
  if (u <= 0) return p;
  const a = 1.6 * Math.PI * u;
  const k = 1 - u;
  const dx = p[0] - c[0];
  const dy = p[1] - c[1];
  return [c[0] + k * (dx * Math.cos(a) - dy * Math.sin(a)), c[1] + k * (dx * Math.sin(a) + dy * Math.cos(a))];
}

/* ---------- The festa's camera, shots 4 to 6 ---------- */

/** A camera key on the film's clock: [time, position, target, fov]. */
export type TimedKey = [number, Vec3, Vec3, number];

/** The camera at `t` through timed keys, smooth through every mark (motion.ts's monotone cubic on each axis). */
export function throughKeys(t: number, keys: TimedKey[]): CameraKey {
  const axis = (pick: (k: TimedKey) => number) => smooth(t, keys.map((k) => [k[0], pick(k)] as [number, number]));
  return { position: [0, 1, 2].map((i) => axis((k) => k[1][i])) as Vec3, target: [0, 1, 2].map((i) => axis((k) => k[2][i])) as Vec3, fov: axis((k) => k[3]) };
}

/**
 * Keys [film time, position, target, fov]. Shot 4 travels along the front of the hall and rises while the swarm
 * draws it (shot4's own path), then dives in over the dance floor to the bar at a guest's eye height, landing on
 * shot 5's first framing on B12.1; shot 5 drifts along the bar's line and rises out to the high three-quarter view
 * (shot5's path); shot 6 keeps rising until it looks down on the hall from above.
 */
const KEYS: TimedKey[] = [
  [bar(8), shot4(0).position, shot4(0).target, shot4(0).fov],
  [bar(10), shot4(0.55).position, shot4(0.55).target, 32],
  [bar(11, 2), [30, 11, 29], [15.5, 1, 11.5], 31],
  [bar(11, 4), [18, 4.5, 25], [7, 1.4, 18], 36],
  [bar(12), shot5(0).position, shot5(0).target, shot5(0).fov],
  [bar(13, 3), shot5(0.4).position, shot5(0.4).target, shot5(0.4).fov],
  [bar(15), shot5(1).position, shot5(1).target, shot5(1).fov],
  [bar(16), [24, 46, 20], [16, 0, 14], 36],
];

/** The festa's camera at film time `t`. */
export const festaCamera = (t: number): CameraKey => throughKeys(t, KEYS);

/* ---------- Shot 13: Marina answers for the tennis open ---------- */

/**
 * Shot 13's moments: the rain alert reaches her (B24.3); she replies (B25.3) and the tent crew sets off (B25.4);
 * "Solved, organiser told" (B26.3); her ring spreads from the clubhouse on B27.1 and keeps spreading into shot 14.
 */
export const MARINA = { alert: bar(24, 3), reply: bar(25, 3), crew: bar(25, 4), solved: bar(26, 3), ring: bar(27) };
/** How long the ring takes to spread past the frame's edges and fade. */
export const RING_FOR = 3.4;

/** The ring's radius (px) and opacity at `t`: from her click on B27.1, spreading steadily (a touch faster at first) as it fades. */
export function ring(t: number): { r: number; o: number } {
  const u = clamp((t - MARINA.ring) / RING_FOR);
  if (t < MARINA.ring) return { r: 0, o: 0 };
  return { r: 18 + 1400 * Math.pow(u, 0.8), o: u >= 1 ? 0 : 1 - Math.pow(u, 1.6) };
}

/* ---------- Shot 15: the city's dots pack into one point ---------- */

export const CITY_PACK_FROM = bar(31);
export const CITY_PACK_AT = bar(31, 4);

/** How far the city's dots have gone to the centre: slow off the mark, faster each beat, one point on the pickup (B31.4). */
export const cityPacked = (t: number) => Math.pow(clamp((t - CITY_PACK_FROM) / (CITY_PACK_AT - CITY_PACK_FROM)), 2.2);

/* ---------- Shot 20: clip C4, the cake ---------- */

/**
 * C4 runs from 0.75 s into the clip at 1.45 times its speed, so its sparklers (lit about 3.05 s in) catch just after
 * B36.4 and blaze on B37.1, when their light becomes the wordmark's glow.
 */
export const C4 = { at: bar(36), from: 0.75, rate: 1.45 };
/** The clip's own time at film time `t`. */
export const c4Time = (t: number) => C4.from + (t - C4.at) * C4.rate;
/** When the sparklers light (in the film) and the crackle that peaks on B37.1. */
export const SPARKLERS_LIT = C4.at + (3.05 - C4.from) / C4.rate;
export const GLOW_AT = bar(37);
/**
 * The end line under the wordmark arrives two beats after it (B37.3): on the longer track the wordmark has 4 s
 * before the music ends, so the line comes in sooner than the bar it had.
 */
export const END_LINE_AT = bar(37, 3);
