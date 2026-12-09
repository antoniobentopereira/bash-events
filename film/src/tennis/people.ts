/*
 * The tennis open's people (option A: matte, faceless figures), every pose a pure function of time:
 *  - the grandstands full, seated on their benches, heads following the ball (each a moment late), now and then
 *    a hand at the face or a drink; applauding when a point ends;
 *  - two players a court trading the rally (rally.ts), moving across to meet the ball, swinging through it;
 *  - the umpire on the high chair, the ball kids crouched at the net posts;
 *  - people pouring through the two gates to the food court and the walks, chatting in groups, and a queue at
 *    each food stall stepping up as the front one is served (the festa's crowd code, festa/crowd.ts).
 * Floor coordinates are the Hero world's (metres: x along the back wall, y toward the front).
 */
import { clamp, drift, easeInOut, lerp } from "../motion.ts";
import { angleLerp, placeCrowd, pose as festaPose, rng, still, walking, type CrowdSpec, type Pose, type Rect } from "../festa/crowd.ts";
import { ball, HALF, shotPlan, type RallySpec } from "./rally.ts";
import type { Seat } from "./layout.ts";

export type Person = {
  /** Height in metres and the clothes' colour (a CSS colour). */
  height: number;
  tone: string;
  /** The pose at time `t` (seconds), and the height of the floor under it (a tread, the chair, the ground). */
  pose: (t: number) => Pose;
  floor: (p: Pose) => number;
};

/** Daylight crowd colours: whites, navy and blues, sand, a little red, olive, grey, black; muted, as in life. */
export const CLOTHES = ["#ecebe6", "#e4e1d8", "#26324a", "#3d5a80", "#8fb0cf", "#cdbb98", "#a84a3c", "#6b7350", "#8d8f94", "#1d1e22", "#d9c27a", "#d79aa6", "#f2efe9", "#5f8f8a"];

/** How much of a moment's applause is under way at `t`: up over 0.3 s, held, down over 0.8 s. */
export const applause = (t: number, windows: [number, number][]) =>
  windows.reduce((a, [from, to]) => Math.max(a, Math.min(easeInOut(clamp((t - from) / 0.3)), 1 - easeInOut(clamp((t - to) / 0.8)))), 0);

const SEATED_DROP = 0.43;

/** A seated spectator: watching the ball (`look` toward it, `lag` seconds late), alive, clapping in the windows. */
function spectator(x: number, y: number, facing: number, seed: number, rally: RallySpec, claps: [number, number][]): (t: number) => Pose {
  const rand = rng(Math.floor(seed * 7919));
  const lag = 0.12 + rand() * 0.25;
  const habit = rand(); // < 0.08: a drink or a phone in hand; < 0.16: leaning forward, elbows on knees
  const keen = 0.75 + rand() * 0.35; // how far the head turns with the ball (some turn their shoulders too)
  return (t) => {
    const b = ball(rally, t - lag);
    const toBall = Math.atan2(b.y - y, b.x - x);
    const turn = Math.atan2(Math.sin(toBall - facing), Math.cos(toBall - facing)) * keen;
    const body = clamp(turn * 0.3, -0.35, 0.35);
    const heading = facing + body + 0.03 * drift(t * 0.5, seed);
    const clap = applause(t, claps);
    const beat = Math.sin(t * 2 * Math.PI * (3.6 + (seed % 1))) * clap;
    const lean = habit < 0.16 && habit >= 0.08 ? 0.38 : 0.05 + 0.04 * drift(t * 0.3, seed + 1);
    const holding = habit < 0.08 ? 1 : 0;
    return {
      ...still(x, y, heading),
      sit: 1,
      drop: SEATED_DROP,
      kneeL: Math.PI / 2 - 0.1,
      kneeR: Math.PI / 2 + 0.05,
      lean: lean - 0.1 * clap,
      sway: 0.02 * drift(t * 0.4, seed + 2),
      look: -clamp(turn - body, -1.25, 1.25),
      // Clapping: both arms forward, forearms up, hands meeting and parting; or a drink held at the chest.
      reach: lerp(holding * 0.5, 1.1, clap),
      armRaiseL: lerp(0.05, -0.32 + 0.1 * beat, clap),
      armRaiseR: lerp(0.05, -0.32 + 0.1 * beat, clap),
      elbowL: lerp(0.25 + holding * 1.3, 1.5, clap),
      elbowR: lerp(0.25, 1.5, clap),
    };
  };
}

/** Fill the seats (`share` of them taken), every spectator following `rally`. */
export function fillSeats(seats: Seat[], rally: RallySpec, claps: [number, number][], seed: number, share = 0.9): Person[] {
  const rand = rng(seed);
  return seats.flatMap((s) => {
    if (rand() > share) return [];
    const p = spectator(s.x, s.y, s.facing, rand() * 100, rally, claps);
    return [{ height: lerp(1.55, 1.88, rand()), tone: CLOTHES[Math.floor(rand() * CLOTHES.length)], pose: p, floor: () => s.floor }];
  });
}

/**
 * The two players of a rally: each hits every other shot from behind their baseline, moving across in between
 * to meet the next ball, turned side-on in the backswing and swinging through it at the hit.
 */
export function players(r: RallySpec, floor: number): Person[] {
  const one = (side: -1 | 1): Person => ({
    height: 1.8 + (side > 0 ? -0.06 : 0),
    tone: side > 0 ? "#f4f3ef" : "#eef1f4",
    floor: () => floor,
    pose: (t) => {
      const local = Math.max(0, t - r.from) / r.shot;
      // This player's hits are the shots whose side is theirs; find the last and the next.
      const first = side < 0 ? 0 : 1;
      const n = Math.max(0, Math.floor((local - first) / 2));
      const kPrev = first + 2 * n;
      const kNext = kPrev + 2;
      const before = local < first;
      const at = (k: number) => shotPlan(r, k).hit;
      const prev = at(kPrev);
      const next = at(before ? first : kNext);
      // Recover toward the middle after the hit, then out to meet the next ball.
      const u = before ? 1 : clamp((local - kPrev) / 2);
      const y = before ? next.y : u < 0.35 ? lerp(prev.y, lerp(prev.y, r.y, 0.5), easeInOut(u / 0.35)) : lerp(lerp(prev.y, r.y, 0.5), next.y, easeInOut((u - 0.35) / 0.65));
      const x = r.x + side * (HALF + 0.9) + 0.4 * drift(t * 0.8, side * 5);
      const facing = side < 0 ? 0 : Math.PI;
      // The swing around each hit: a backswing turned side-on, the hit, the follow-through.
      const toHit = (local - (before ? first : kNext)) * r.shot; // seconds from the coming hit (negative before it)
      const sinceHit = (local - kPrev) * r.shot;
      const s = before ? toHit : Math.abs(toHit) < sinceHit ? toHit : sinceHit;
      const back = clamp(1 - Math.abs(s + 0.25) / 0.35);
      const through = s >= 0 ? clamp(1 - s / 0.4) * clamp(s / 0.08) : 0;
      const moving = Math.abs(next.y - y) > 0.05 && u > 0.1 && u < 0.95;
      let p = still(x, y, facing + side * 0.9 * back - side * 0.5 * through);
      if (moving) p = walking(p, Math.abs(y - prev.y) * 1.3);
      return {
        ...p,
        drop: 0.12 + p.drop,
        kneeL: Math.max(p.kneeL, 0.35),
        kneeR: Math.max(p.kneeR, 0.35),
        lean: 0.18,
        armSwing: lerp(p.armSwing, 1.3, back) - 1.6 * through,
        armRaiseR: 0.25 + 0.55 * through,
        elbowR: 0.25 + 0.2 * back,
        armRaiseL: 0.2 + 0.3 * back,
        elbowL: 0.9,
      };
    },
  });
  return [one(-1), one(1)];
}

/** The umpire on the high chair (seat `seatTop` metres up), facing across the court and following the ball. */
export function umpire(r: RallySpec, x: number, y: number, seatTop: number): Person {
  const watch = spectator(x, y, -Math.PI / 2, 42, r, []);
  return { height: 1.76, tone: "#26324a", floor: () => seatTop - 0.5, pose: watch };
}

/** Ball kids crouched at the net posts, ready, turning with the play. */
export function ballKids(r: RallySpec, spots: { x: number; y: number; facing: number }[], floor: number): Person[] {
  return spots.map((s, i) => ({
    height: 1.45,
    tone: "#3f5d4b",
    floor: () => floor,
    pose: (t) => {
      const b = ball(r, t - 0.2);
      const toBall = Math.atan2(b.y - s.y, b.x - s.x);
      return {
        ...still(s.x, s.y, angleLerp(s.facing, toBall, 0.3)),
        drop: 0.32,
        kneeL: 1.0,
        kneeR: 1.0,
        legSwing: 0.15,
        lean: 0.45,
        armSwing: -0.25,
        elbowL: 0.4,
        elbowR: 0.4,
        sway: 0.02 * drift(t, i * 3),
      };
    },
  }));
}

/**
 * People on the walks and the food court: groups chatting, more walking in through a gate (`arrivals`), and
 * a stall's queue (the festa's crowd: its queue steps up as the front one is served and walks back).
 */
export function walkers(spec: Omit<CrowdSpec, "dance" | "danceShare" | "cake" | "cakeAt" | "beat" | "beatZero">, floor: number): Person[] {
  const full: CrowdSpec = { ...spec, dance: { x0: -99, x1: -98, y0: -99, y1: -98 } as Rect, danceShare: 0, cake: { x: 0, y: 0 }, cakeAt: Infinity, beat: 0.5, beatZero: 0 };
  return placeCrowd(full).map((f) => ({
    height: f.height,
    tone: CLOTHES[f.tone % CLOTHES.length],
    floor: () => floor,
    pose: (t: number) => festaPose(f, full, t),
  }));
}

/** A point `d` metres along a path of floor points (held at its end), and the heading there. */
export function along(path: [number, number][], d: number): { x: number; y: number; heading: number; done: boolean } {
  let left = Math.max(0, d);
  for (let i = 0; i < path.length - 1; i++) {
    const [[x0, y0], [x1, y1]] = [path[i], path[i + 1]];
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (left <= len) return { x: x0 + ((x1 - x0) * left) / len, y: y0 + ((y1 - y0) * left) / len, heading: Math.atan2(y1 - y0, x1 - x0), done: false };
    left -= len;
  }
  const [[xa, ya], [xb, yb]] = [path[path.length - 2], path[path.length - 1]];
  return { x: xb, y: yb, heading: Math.atan2(yb - ya, xb - xa), done: true };
}

/**
 * The tent crew (shot 13): `count` people in high-visibility orange, in pairs, walking briskly along `path` from
 * `from` seconds (when the first steps off), each pair a little behind the last; at the end they stand, waiting.
 */
export function crew(path: [number, number][], from: number, floor: number, count = 6): Person[] {
  return Array.from({ length: count }, (_, i) => {
    const pair = Math.floor(i / 2);
    const side = i % 2 ? 0.45 : -0.45;
    const start = from + pair * 1.6 + (i % 2) * 0.2;
    return {
      height: 1.72 + (i % 3) * 0.05,
      tone: "#e8772e",
      floor: () => floor,
      pose: (t: number) => {
        const walked = (t - start) * 1.6;
        const a = along(path, walked);
        const x = a.x - Math.sin(a.heading) * side;
        const y = a.y + Math.cos(a.heading) * side;
        const p = still(x, y, a.heading);
        return a.done || walked <= 0 ? { ...p, sway: 0.03 * drift(t, i) } : walking(p, walked);
      },
    };
  });
}
