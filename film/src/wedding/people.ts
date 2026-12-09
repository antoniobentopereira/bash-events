/*
 * The wedding's people (option A: matte, faceless figures), every pose a pure function of time:
 *  - the guests on the ceremony's chairs, heads turning to follow the couple as they pass (never right round, so
 *    no face turns to the camera behind the rows), then standing up, row by row, as the couple reach the arch;
 *  - the couple walking the aisle side by side at a wedding's pace, the bride in a long white dress.
 * Floor coordinates are the Hero world's (metres: x toward the long tables, y across the aisle).
 */
import { clamp, drift, lerp } from "../motion.ts";
import { rng, still, walking, type Pose } from "../festa/crowd.ts";
import type { Person } from "../tennis/people.ts";
import { rise, walkAt, type Seat, type Walk } from "./plan.ts";

/** Garden-party colours at golden hour: navy and charcoal suits, sage, dusty blue, champagne, terracotta, blush, lilac; never the bride's white. */
export const CLOTHES = ["#26324a", "#3a3d44", "#8a9a7b", "#7f9bb5", "#d8c7a4", "#b8664a", "#d6a3a6", "#a89ab8", "#5d6b4f", "#c9b48a", "#1d1e22", "#9aa7a0", "#e0b48c", "#6f5a7a"];

const SEATED_DROP = 0.43;

/**
 * A seated guest at `seat`: alive (a little sway), head turned toward the couple (lagging a little, the turn split
 * between the shoulders and the head, the head never past side-on), standing up from `riseAt` (plan.ts's rise).
 */
function guest(seat: Seat, seed: number, couple: (t: number) => { x: number; y: number }, riseAt: number): (t: number) => Pose {
  const rand = rng(Math.floor(seed * 7919) + 1);
  const lag = 0.2 + rand() * 0.4;
  const late = rand();
  const keen = 0.6 + rand() * 0.5;
  return (t) => {
    const c = couple(t - lag);
    const toCouple = Math.atan2(c.y - seat.y, c.x - seat.x);
    const turn = Math.atan2(Math.sin(toCouple - seat.facing), Math.cos(toCouple - seat.facing)) * keen;
    const up = rise(t, riseAt, late);
    // Standing, they turn their shoulders further toward the couple.
    const body = clamp(turn * lerp(0.3, 0.6, up), -0.6, 0.6);
    const sitting = 1 - up;
    return {
      ...still(seat.x, seat.y, seat.facing + body + 0.03 * drift(t * 0.5, seed)),
      sit: sitting,
      drop: SEATED_DROP * sitting,
      kneeL: (Math.PI / 2 - 0.1) * sitting,
      kneeR: (Math.PI / 2 + 0.05) * sitting,
      // Leaning forward to stand (most at the middle of the rise), upright once up.
      lean: 0.06 + 0.04 * drift(t * 0.3, seed + 1) + 0.45 * Math.sin(Math.PI * up),
      sway: 0.02 * drift(t * 0.4, seed + 2),
      // Head and shoulders together never past side-on (about 80°), so no face turns back to the camera.
      look: -clamp(turn - body, -1.4 + Math.abs(body), 1.4 - Math.abs(body)),
      // Hands in the lap; standing, hands together in front.
      armRaiseL: 0.05,
      armRaiseR: 0.05,
      elbowL: lerp(0.9, 0.6, up),
      elbowR: lerp(0.9, 0.6, up),
      reach: lerp(0.35, 0.2, up),
    };
  };
}

/** The guests: `share` of the seats taken; they stand up from `riseAt` seconds, each a moment apart. */
export function guests(seats: Seat[], walk: Walk, riseAt: number, ground: number, seed: number, share = 0.92): Person[] {
  const rand = rng(seed);
  const couple = (t: number) => walkAt(walk, t);
  return seats.flatMap((s) => {
    if (rand() > share) return [];
    const pose = guest(s, rand() * 100, couple, riseAt);
    return [{ height: lerp(1.58, 1.9, rand()), tone: CLOTHES[Math.floor(rand() * CLOTHES.length)], pose, floor: () => ground }];
  });
}

/** The couple's figures: the bride in white (with her dress, drawn by Figures), the groom in a navy suit. */
export const BRIDE = { height: 1.68, tone: "#f4efe6" };
export const GROOM = { height: 1.82, tone: "#22283a" };

/** Where one of the couple is at `t` (side: +1 the bride, -1 the groom, either side of the walk's line), walking until they arrive. */
export function partner(walk: Walk, gap: number, side: 1 | -1): (t: number) => Pose {
  return (t) => {
    const w = walkAt(walk, t);
    // Across the aisle from the walk's line (left of its heading for +1).
    const x = w.x - Math.sin(w.heading) * (gap / 2) * side;
    const y = w.y + Math.cos(w.heading) * (gap / 2) * side;
    // Turned a little toward each other, arm in arm; once arrived, facing the arch.
    const p = still(x, y, w.heading - side * 0.08);
    const moving = !w.arrived && t > walk.start;
    const arm = { armRaiseL: side > 0 ? 0.05 : 0.25, armRaiseR: side > 0 ? 0.25 : 0.05, elbowL: side > 0 ? 0.3 : 1.2, elbowR: side > 0 ? 1.2 : 0.3 };
    if (!moving) return { ...p, ...arm, sway: 0.015 * drift(t, side) };
    const step = walking(p, w.walked);
    return { ...step, ...arm, armSwing: 0.4 * step.armSwing };
  };
}

/** The couple, `gap` metres apart across the aisle: the bride first (Figures dresses the first figure). */
export function couple(walk: Walk, gap: number, ground: number): Person[] {
  return [
    { ...BRIDE, pose: partner(walk, gap, 1), floor: () => ground },
    { ...GROOM, pose: partner(walk, gap, -1), floor: () => ground },
  ];
}
