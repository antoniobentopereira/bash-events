/*
 * Where the main stage's moving heads point: one sweep across the audience over clip C3's 3.5 s, the other way
 * after it. Floor coordinates are the Hero world's (metres: x along the hall's back wall, y toward the gates).
 * (82b's standing audience became ticket 81a's seated one, in people.ts, after clip C3's real frames.)
 */
import type { Rect } from "../festa/crowd.ts";

/** The length of clip C3 (seconds): the beams sweep across the audience once in it. */
export const SWEEP_FOR = 3.5;

/**
 * Where moving head `i` (of five, left to right) points at `t`, on the floor `sweep`: all five swing across the
 * audience together, left to right over 0 to `SWEEP_FOR` seconds and back over the next, each a little apart
 * from its neighbours, drifting slowly toward and away from the stage.
 */
export function sweepTarget(i: number, t: number, sweep: Rect): [number, number] {
  const [cx, cy] = [(sweep.x0 + sweep.x1) / 2, (sweep.y0 + sweep.y1) / 2];
  const [hx, hy] = [(sweep.x1 - sweep.x0) / 2, (sweep.y1 - sweep.y0) / 2];
  const across = -Math.cos((Math.PI * t) / SWEEP_FOR);
  return [cx + hx * (0.55 * across + 0.4 * ((i - 2) / 2)), cy + hy * 0.6 * Math.sin(0.9 * t + i * 1.7)];
}
