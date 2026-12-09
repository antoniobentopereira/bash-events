/*
 * Where the convention's many small things go, as pure functions (tested in plan.test.ts): the audience's seats
 * in rows and blocks, the café chairs round the food courts' tables, and the streams between the halls (where a
 * walker is along a path at any moment). The few spots read straight off the plan (staff, artists, check-in
 * pods) are with the things they belong to, in Expo.tsx.
 * Floor coordinates are the Hero world's (metres: x along the hall's back wall, y toward the front gates); a
 * heading of 0 faces +x, π/2 faces +y.
 */
import type { Spot } from "../festa/crowd.ts";

export type Seat = Spot & { facing: number; row: number };

export type Seating = {
  firstRow: number;
  pitch: number;
  rows: number;
  crossAfter: number;
  cross: number;
  width: number;
  blocks: { x0: number; x1: number }[];
};

/** The y of row `i`, with the cross aisle after row `crossAfter - 1`. */
export const rowY = (s: Seating, i: number) => s.firstRow + i * s.pitch + (i >= s.crossAfter ? s.cross : 0);

/** Every seat: rows straight across each block, all facing the stage (-y). */
export function seats(s: Seating): Seat[] {
  const out: Seat[] = [];
  for (let row = 0; row < s.rows; row++)
    for (const b of s.blocks) {
      const n = Math.floor((b.x1 - b.x0) / s.width);
      const pad = (b.x1 - b.x0 - n * s.width) / 2;
      for (let k = 0; k < n; k++) out.push({ x: b.x0 + pad + (k + 0.5) * s.width, y: rowY(s, row), facing: -Math.PI / 2, row });
    }
  return out;
}

/** The chairs round a café table at `c`, facing it. */
export function cafeChairs(c: Spot, count: number, ring: number, turn = 0): (Spot & { facing: number })[] {
  return Array.from({ length: count }, (_, k) => {
    const a = turn + (k / count) * Math.PI * 2;
    return { x: c.x + Math.cos(a) * ring, y: c.y + Math.sin(a) * ring, facing: a + Math.PI };
  });
}

/** A path's length in metres. */
export const pathLength = (path: [number, number][]) => path.slice(1).reduce((n, [x, y], i) => n + Math.hypot(x - path[i][0], y - path[i][1]), 0);

/** The point `d` metres along `path` (clamped to its ends) and the heading there. */
export function along(path: [number, number][], d: number): Spot & { heading: number } {
  let left = Math.max(0, d);
  for (let i = 0; i < path.length - 1; i++) {
    const [[x0, y0], [x1, y1]] = [path[i], path[i + 1]];
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (left <= len || i === path.length - 2) {
      const u = Math.min(1, left / len);
      return { x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u, heading: Math.atan2(y1 - y0, x1 - x0) };
    }
    left -= len;
  }
  return { x: path[0][0], y: path[0][1], heading: 0 };
}

/** The walking pace (m/s) and how long a walker pauses at each end of a stream before turning back. */
export const PACE = 1.3;
export const PAUSE = 2.5;

/**
 * A walker on a stream: out along the path and back again for ever, keeping to the right of the way they walk
 * (`lane` metres off the path's line), pausing at each end. `phase` (0 to 1) sets where in the round they are at
 * t = 0. Returns where they are, the way they face and the metres walked (for the stride), or `still` at an end.
 */
export function streamWalker(path: [number, number][], phase: number, lane: number, t: number) {
  const L = pathLength(path);
  const leg = L / PACE + PAUSE;
  const round = 2 * leg;
  const s = (((phase * round + t) % round) + round) % round;
  const out = s < leg;
  const local = out ? s : s - leg;
  const walked = Math.min(L, local * PACE);
  const d = out ? walked : L - walked;
  // The path's direction here, from a metre either side: corners are rounded, not turned in one step.
  const [a, b] = [along(path, d - ROUND), along(path, d + ROUND)];
  const p = along(path, d);
  const ahead = Math.atan2(b.y - a.y, b.x - a.x);
  // At an end they pause, turn round and cross to the other lane; otherwise they keep right of the way they walk.
  const turning = clamp01((local - L / PACE) / PAUSE);
  const e = turning * turning * (3 - 2 * turning);
  const side = (out ? 1 : -1) * (1 - 2 * e);
  const heading = (out ? ahead : ahead + Math.PI) + Math.PI * e;
  const x = p.x - Math.sin(ahead) * lane * side;
  const y = p.y + Math.cos(ahead) * lane * side;
  return { x, y, heading, walked: (out ? 0 : L) + walked, still: turning > 0 };
}

const ROUND = 1;
const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
