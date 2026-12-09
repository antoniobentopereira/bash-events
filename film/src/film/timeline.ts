/*
 * The film's middle, 14.8 to 46 s (storyboard shots 4 to 12, docs/film-2.md), as pure functions of the film's time
 * in seconds: where each shot starts and ends on the bar grid, the swarm's booking count, the pack of dots before
 * the drop, and the festa's one continuous camera (shots 4 to 6: the wireframe, the dive into the 3D Studio's
 * view at a guest's eye height, the rise to the high view, then straight above for the pack).
 */
import { BEAT, bar } from "../beats.ts";
import { shot4, shot5, type CameraKey, type Vec3 } from "../festa/cameras.ts";
import { clamp, easeInOut, smooth } from "../motion.ts";

/** A shot of the storyboard: its number, its name there, and where it starts and ends (film seconds). */
export type Shot = { n: number; name: string; from: number; to: number };

/** Every shot of the middle, back to back, each starting on a bar line. */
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
];

/* ---------- Shot 4: the swarm books Ana's suppliers ---------- */

export const SUPPLIERS = 14;
const FIRST_BOOKING = bar(8, 3);

/** How many suppliers Bash has booked: one a beat from B8.3, all 14 by B11.4. */
export function booked(t: number): number {
  if (t < FIRST_BOOKING - 1e-9) return 0;
  return Math.min(SUPPLIERS, Math.floor((t - FIRST_BOOKING) / BEAT + 1e-6) + 1);
}

/** The time each supplier is booked (for its tick). */
export const BOOKINGS = Array.from({ length: SUPPLIERS }, (_, i) => FIRST_BOOKING + i * BEAT);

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
