/*
 * The wedding's people (option A: matte, faceless figures), every pose a pure function of time:
 *  - the guests on the ceremony's chairs, heads turning to follow the couple as they pass (never right round, so
 *    no face turns to the camera behind the rows), then standing up, row by row, as the couple reach the arch; a
 *    few late guests still walking to the outermost chairs and sitting down;
 *  - the couple walking the aisle side by side at a wedding's pace, the bride in a long white dress, turning to
 *    face each other at the arch;
 *  - the officiant under the arch; the caterers carrying trays to the long tables; the bartenders.
 * Floor coordinates are the Hero world's (metres: x toward the long tables, y across the aisle).
 */
import { clamp, drift, easeInOut, lerp } from "../motion.ts";
import { angleLerp, rng, still, walking, type Pose } from "../festa/crowd.ts";
import { along, type Person } from "../tennis/people.ts";
import { arrivalAt, pathLength, rise, walkAt, walkEnds, type Arrival, type Seat, type Walk } from "./plan.ts";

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

/** A late guest's pose while they are still on their way to `a.seat` (away, walking, or sitting down). */
function arriving(a: Arrival, t: number): Pose | null {
  const at = arrivalAt(a, t);
  if (at.sit >= 1) return null;
  const p = still(at.x, at.y, at.heading);
  if (!at.present) return { ...p, present: false };
  if (at.sit === 0) return walking(p, at.walked);
  return { ...p, sit: at.sit, drop: SEATED_DROP * at.sit, kneeL: (Math.PI / 2 - 0.1) * at.sit, kneeR: (Math.PI / 2 + 0.05) * at.sit, lean: 0.06 + 0.4 * Math.sin(Math.PI * at.sit) };
}

/**
 * The guests: `share` of the seats taken; they stand up from `riseAt` seconds, each a moment apart. `late`: the
 * guests still walking to their chairs (plan.ts's arrival), until they sit down.
 */
export function guests(seats: Seat[], walk: Walk, riseAt: number, ground: number, seed: number, share = 0.92, late: Arrival[] = []): Person[] {
  const rand = rng(seed);
  const couple = (t: number) => walkAt(walk, t);
  return seats.flatMap((s) => {
    if (rand() > share) return [];
    // A late guest only for a chair that is taken (so the seated room stays as in clip C2's frames).
    const coming = late.find((a) => a.seat === s);
    const seated = guest(s, rand() * 100, couple, riseAt);
    const pose = coming ? (t: number) => arriving(coming, t) ?? seated(t) : seated;
    return [{ height: lerp(1.58, 1.9, rand()), tone: CLOTHES[Math.floor(rand() * CLOTHES.length)], pose, floor: () => ground }];
  });
}

/**
 * The officiant under the arch, facing the guests, holding the book open in both hands; looking from one of the
 * couple to the other as they come (the clip's celebrant).
 */
export function officiant(x: number, y: number, walk: Walk, ground: number): Person {
  return {
    height: 1.76,
    tone: "#1d1e22",
    floor: () => ground,
    pose: (t) => {
      const c = walkAt(walk, t);
      const look = clamp(Math.atan2(c.y - y, c.x - x) * 0.5 + 0.25 * drift(t * 0.4, 3), -0.5, 0.5);
      return { ...still(x, y, 0), reach: 0.55, armRaiseL: 0.08, armRaiseR: 0.08, elbowL: 1.15, elbowR: 1.15, look: -look, sway: 0.015 * drift(t * 0.5, 7) };
    },
  };
}

/** The couple's figures: the bride in white (with her dress, drawn by Figures), the groom in a navy suit. */
export const BRIDE = { height: 1.68, tone: "#f4efe6" };
export const GROOM = { height: 1.82, tone: "#22283a" };

/**
 * Where one of the couple is at `t` (side: +1 the bride, -1 the groom, either side of the walk's line): walking
 * side by side down the aisle; at the arch they turn to face each other and take both hands (as in clip C2).
 */
export function partner(walk: Walk, gap: number, side: 1 | -1): (t: number) => Pose {
  const arrives = walkEnds(walk);
  return (t) => {
    const w = walkAt(walk, t);
    // Across the aisle from the walk's line (left of its heading for +1).
    const x = w.x - Math.sin(w.heading) * (gap / 2) * side;
    const y = w.y + Math.cos(w.heading) * (gap / 2) * side;
    const arm = { armRaiseL: side > 0 ? 0.05 : 0.25, armRaiseR: side > 0 ? 0.25 : 0.05, elbowL: side > 0 ? 0.3 : 1.2, elbowR: side > 0 ? 1.2 : 0.3 };
    if (!w.arrived) {
      // Turned a little toward each other, arm in arm.
      const p = still(x, y, w.heading - side * 0.08);
      if (t <= walk.start) return { ...p, ...arm, sway: 0.015 * drift(t, side) };
      const step = walking(p, w.walked);
      return { ...step, ...arm, armSwing: 0.4 * step.armSwing };
    }
    // Arrived: a quarter turn toward the other, both hands held between them.
    const u = easeInOut(clamp((t - arrives) / 1.1));
    const facing = w.heading - side * (Math.PI / 2);
    return {
      ...still(x, y, angleLerp(w.heading - side * 0.08, facing, u)),
      armRaiseL: lerp(arm.armRaiseL, 0.1, u),
      armRaiseR: lerp(arm.armRaiseR, 0.1, u),
      elbowL: lerp(arm.elbowL, 0.5, u),
      elbowR: lerp(arm.elbowR, 0.5, u),
      reach: 0.45 * u,
      sway: 0.015 * drift(t, side),
    };
  };
}

/** The couple, `gap` metres apart across the aisle: the bride first (Figures dresses the first figure). */
export function couple(walk: Walk, gap: number, ground: number): Person[] {
  return [
    { ...BRIDE, pose: partner(walk, gap, 1), floor: () => ground },
    { ...GROOM, pose: partner(walk, gap, -1), floor: () => ground },
  ];
}

/**
 * The caterers laying the long tables: walking to and fro along `path` (from the marquee to the tables and back)
 * at a brisk 1.1 m/s, a tray held in front, each a few metres behind the last.
 */
export function waiters(path: [number, number][], count: number, ground: number): Person[] {
  const length = pathLength(path);
  return Array.from({ length: count }, (_, i) => ({
    height: 1.7 + (i % 3) * 0.06,
    tone: i % 2 ? "#1d1e22" : "#f2efe9",
    floor: () => ground,
    pose: (t: number) => {
      const d = ((t * 1.1 + (i * length * 2) / count) % (2 * length) + 2 * length) % (2 * length);
      const back = d > length;
      const at = along(back ? [...path].reverse() : path, back ? d - length : d);
      return { ...walking(still(at.x, at.y, at.heading), d), reach: 0.5, elbowL: 1.3, elbowR: 0.4, armSwing: 0 };
    },
  }));
}

/** The bartenders behind the bar, facing the garden, busy (a little sway, hands at the counter). */
export function bartenders(spots: { x: number; y: number; facing: number }[], ground: number): Person[] {
  return spots.map((s, i) => ({
    height: 1.74,
    tone: "#1d1e22",
    floor: () => ground,
    pose: (t: number) => ({ ...still(s.x + 0.3 * drift(t * 0.3, i * 4), s.y, s.facing + 0.4 * drift(t * 0.5, i)), reach: 0.4 + 0.2 * drift(t, i + 2), elbowL: 0.9, elbowR: 0.9, lean: 0.08 }),
  }));
}
