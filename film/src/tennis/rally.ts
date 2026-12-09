/*
 * The rally on the centre court, a pure function of time: two players trade shots across the net, the ball
 * flying in an arc under gravity over the net, bouncing once in the far court and rising to
 * the other player's racket. Floor coordinates are the Hero world's (metres: x along the court's long side, y
 * across it); heights are metres above the clay.
 */
import { rng } from "../festa/crowd.ts";

export const GRAVITY = 9.81;
/** The net's height at its middle (0.914 m), and the court's half-length (baseline to net). */
export const NET = 0.914;
export const HALF = 23.77 / 2;

export type RallySpec = {
  /** The court's centre (the net's middle) on the floor. */
  x: number;
  y: number;
  /** Seconds a shot takes from racket to racket (an amateur's pace). */
  shot: number;
  /** When the first shot is hit, and a seed for where each shot goes. */
  from: number;
  seed: number;
};

/** Where shot `k` is hit from and lands: the hitter's spot and the bounce, on the floor. */
export function shotPlan(r: RallySpec, k: number) {
  const side = k % 2 === 0 ? -1 : 1; // shot 0 is hit from the -x end
  const across = (n: number) => {
    const rand = rng(r.seed * 1000 + n);
    return (rand() - 0.5) * 6; // within the singles court, about
  };
  const hit = { x: r.x + side * (HALF + 0.6), y: r.y + across(k) };
  const next = { x: r.x - side * (HALF + 0.6), y: r.y + across(k + 1) };
  // The bounce, about three quarters of the way to the next hitter, inside the far court.
  const bounce = { x: r.x - side * (HALF - 3.2), y: hit.y + (next.y - hit.y) * 0.78 };
  return { side, hit, next, bounce };
}

/** The share of a shot spent flying to the bounce (the rest rises to the next racket). */
export const SPLIT = 0.66;

export type Ball = { x: number; y: number; h: number; k: number; u: number };

/**
 * The ball at time `t`: which shot it is in (`k`), how far through it (`u`, 0 to 1), and where it is. Struck at
 * 1 m, it arcs over the net to the bounce (two thirds of the shot), then rises to 1 m at the next racket.
 */
export function ball(r: RallySpec, t: number): Ball {
  const local = Math.max(0, t - r.from);
  const k = Math.floor(local / r.shot);
  const u = local / r.shot - k;
  const { hit, bounce, next } = shotPlan(r, k);
  const split = SPLIT;
  if (u < split) {
    // Flight from the racket (1 m) to the bounce (0 m): a parabola under gravity in the time it has.
    const T = split * r.shot;
    const s = u * r.shot;
    const vh = (0 - 1 + 0.5 * GRAVITY * T * T) / T;
    return { x: hit.x + (bounce.x - hit.x) * (u / split), y: hit.y + (bounce.y - hit.y) * (u / split), h: 1 + vh * s - 0.5 * GRAVITY * s * s, k, u };
  }
  // After the bounce, rising (and slowing) to the next racket at 1 m.
  const T = (1 - split) * r.shot;
  const s = (u - split) * r.shot;
  const vh = (1 + 0.5 * GRAVITY * T * T) / T;
  const v = (u - split) / (1 - split);
  return { x: bounce.x + (next.x - bounce.x) * v, y: bounce.y + (next.y - bounce.y) * v, h: vh * s - 0.5 * GRAVITY * s * s, k, u };
}

/** The ball's height as it crosses the net in shot `k` (it must clear it). */
export function heightAtNet(r: RallySpec, k: number): number {
  // Search the flight for the moment x crosses the net.
  let best = { d: Infinity, h: 0 };
  for (let i = 0; i <= 400; i++) {
    const b = ball(r, r.from + (k + (i / 400) * SPLIT) * r.shot);
    const d = Math.abs(b.x - r.x);
    if (d < best.d) best = { d, h: b.h };
  }
  return best.h;
}
