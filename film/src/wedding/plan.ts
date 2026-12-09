/*
 * The garden wedding's ceremony at real size, as pure functions (layout.ts feeds them the Hero world's plan, so
 * they can be tested without it). The Hero world seats its ceremony as a diorama (six rows of three a side); the
 * film keeps its rows' span and its aisle and seats them as a real wedding is: rows a metre apart, chairs side
 * by side, about a hundred seats. Floor coordinates are the Hero world's (metres: x toward the long tables, y
 * across the aisle); the arch is at the small-x end, so the guests face -x.
 */
import { clamp, easeInOut } from "../motion.ts";

/** A ceremony chair (a white Chiavari-style chair): its side, its seat's height, in metres. */
export const CHAIR = { side: 0.46, seat: 0.46 };
/** Row to row (a chair's depth and the legroom), and chair to chair along a row. */
export const ROW_PITCH = 1.0;
export const SEAT_PITCH = 0.6;
/** Between the runner's edge and the first chair of each row. */
const AISLE_MARGIN = 0.25;

/**
 * The ceremony's plan: the first row (nearest the arch) and the last, both as the chairs' front edges; the
 * aisle's middle; half the runner's width; chairs a side in each row.
 */
export type Ceremony = { firstRow: number; lastRow: number; aisleY: number; runnerHalf: number; perSide: number };

/** A chair's middle, and the way its guest faces (radians on the floor: π is toward -x, the arch). */
export type Seat = { x: number; y: number; facing: number };

/** Every chair, row by row from the arch back, each row's chairs from the aisle out on both sides. */
export function seats(c: Ceremony): Seat[] {
  const rows = Math.floor((c.lastRow - c.firstRow) / ROW_PITCH + 1e-6) + 1;
  const inner = c.runnerHalf + AISLE_MARGIN + CHAIR.side / 2;
  const out: Seat[] = [];
  for (let r = 0; r < rows; r++)
    for (let k = 0; k < c.perSide; k++)
      for (const side of [-1, 1])
        out.push({ x: c.firstRow + r * ROW_PITCH + CHAIR.side / 2, y: c.aisleY + side * (inner + k * SEAT_PITCH), facing: Math.PI });
  return out;
}

/** A walk down the aisle: from and to (floor points), at `speed` metres a second, setting off at `start` seconds. */
export type Walk = { from: [number, number]; to: [number, number]; speed: number; start: number };

/** Where the walk is at `t`: the point, the heading, how far it has come, and whether it has arrived. */
export function walkAt(w: Walk, t: number) {
  const [[x0, y0], [x1, y1]] = [w.from, w.to];
  const length = Math.hypot(x1 - x0, y1 - y0);
  const gone = Math.max(0, t - w.start) * w.speed;
  const walked = Math.min(gone, length);
  const u = length ? walked / length : 1;
  return { x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u, heading: Math.atan2(y1 - y0, x1 - x0), walked, arrived: gone >= length };
}

/**
 * How far a guest has stood up at `t` (0 seated, 1 standing): the room rises from `at`, each guest up to 0.8 s
 * late (by their `seed`, 0 to 1), each taking 0.7 s to stand.
 */
export function rise(t: number, at: number, seed: number): number {
  return easeInOut(clamp((t - at - seed * 0.8) / 0.7));
}

/** A path's length in metres (floor points). */
export const pathLength = (path: [number, number][]) => path.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0);

/** When the walk reaches its end, in seconds. */
export const walkEnds = (w: Walk) => w.start + Math.hypot(w.to[0] - w.from[0], w.to[1] - w.from[1]) / w.speed;

/**
 * A late guest's way to their chair (an outermost one, so they pass nobody's knees): from behind the last row,
 * up the outer side of the rows, then into their row's legroom to stand in front of the chair.
 */
export function seatPath(c: Ceremony, s: Seat): [number, number][] {
  const side = Math.sign(s.y - c.aisleY);
  const outer = c.aisleY + side * (c.runnerHalf + AISLE_MARGIN + CHAIR.side + (c.perSide - 1) * SEAT_PITCH + 0.6);
  // The legroom: halfway between this chair's front edge and the back of the row in front.
  const lane = s.x - CHAIR.side / 2 - (ROW_PITCH - CHAIR.side) / 2;
  return [
    [c.lastRow + 3, outer],
    [lane, outer],
    [lane, s.y],
  ];
}

/** How long sitting down takes: a turn to face the arch and a step back onto the chair. */
const SIT_FOR = 0.9;

/** A late guest's arrival: their path, their seat, when they set off and when they are seated, their pace (m/s). */
export type Arrival = { path: [number, number][]; seat: Seat; start: number; seated: number; speed: number };

/** A late guest walking to `seat`, seated by `seatedBy` seconds, at `speed` metres a second. */
export function arrival(c: Ceremony, seat: Seat, seatedBy: number, speed: number): Arrival {
  const path = seatPath(c, seat);
  return { path, seat, start: seatedBy - SIT_FOR - pathLength(path) / speed, seated: seatedBy, speed };
}

/**
 * Where a late guest is at `t`: away before setting off; walking the path (how far they have walked, for the
 * stride); then turning to face the arch and sitting down (`sit` 0 to 1) as they step back onto the chair.
 */
export function arrivalAt(a: Arrival, t: number) {
  const present = t >= a.start;
  const gone = Math.max(0, t - a.start) * a.speed;
  let left = gone;
  for (let i = 0; i < a.path.length - 1; i++) {
    const [[x0, y0], [x1, y1]] = [a.path[i], a.path[i + 1]];
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (left < len) return { present, x: x0 + ((x1 - x0) * left) / len, y: y0 + ((y1 - y0) * left) / len, heading: Math.atan2(y1 - y0, x1 - x0), walked: gone, sit: 0 };
    left -= len;
  }
  const [[xa, ya], [xb, yb]] = [a.path[a.path.length - 2], a.path[a.path.length - 1]];
  const u = clamp((t - (a.seated - SIT_FOR)) / SIT_FOR);
  if (u >= 1) return { present, x: a.seat.x, y: a.seat.y, heading: a.seat.facing, walked: gone, sit: 1 };
  const from = Math.atan2(yb - ya, xb - xa);
  const turn = Math.atan2(Math.sin(a.seat.facing - from), Math.cos(a.seat.facing - from));
  const e = easeInOut(u);
  return { present, x: xb + (a.seat.x - xb) * e, y: yb + (a.seat.y - yb) * e, heading: from + turn * clamp(u * 1.6), walked: gone, sit: e };
}
