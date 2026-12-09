/*
 * The garden wedding in three.js metres, from the Hero world's own plan (src/site/heroWorld/scene.ts, WEDDING),
 * so the film's garden stands where the Site's does: the Hero world's floor point (x, y) at height z is three.js
 * (x, z, y). A blockout for clip C2's two frames (ticket 81b): the garden, the hedges and trees, the flower arch,
 * the blush runner, the ceremony's chairs at real size (plan.ts), the marquee, the long tables and the bar, and
 * string lights (81b's blockout for clip C2), grown by ticket 80a into the full world: the late guests and the
 * timings (TIMES), the officiant's spot, the long tables' chairs and lights, the marquee.
 */
import { WEDDING, type Piece, type Prop, type Shape } from "../../../src/site/heroWorld/scene";
import { arrival, pathLength, seatPath, seats, type Arrival, type Ceremony, type Walk } from "./plan";

const piece = (name: string): Piece => {
  const p = WEDDING.pieces.find((q) => q.name === name);
  if (!p) throw new Error(`No wedding piece "${name}"`);
  return p;
};

type Box = Extract<Shape, { kind: "box" }>;
const boxes = (name: string) => piece(name).shapes.filter((s): s is Box => s.kind === "box");
const props = <K extends Prop["kind"]>(name: string, kind: K) => (piece(name).props ?? []).filter((p): p is Extract<Prop, { kind: K }> => p.kind === kind);

/** The lawn (its top is the ground everything stands on) and the hedges along its back and left edges. */
const [lawn, ...hedges] = boxes("garden");
export const GROUND = lawn.z1;
export const GARDEN = { x0: lawn.x0, x1: lawn.x1, y0: lawn.y0, y1: lawn.y1 };
/** The hedges, grown to a real garden's height (the Hero world's are 1.3 m, to keep its diorama open). */
export const HEDGE_TOP = 2.4;
export const HEDGES = hedges;
export const TREES = props("garden", "tree");

/** The arch: its two posts, its flowered top, and the blush runner from it down the aisle. */
const arch = boxes("arch");
const [postA, postB, , runner] = arch;
export const ARCH = { x: (postA.x0 + postA.x1) / 2, y0: (postA.y0 + postA.y1) / 2, y1: (postB.y0 + postB.y1) / 2, top: postA.z1 };
export const RUNNER = { x0: runner.x0, x1: runner.x1, y0: runner.y0, y1: runner.y1 };
/** The arch's flowers (the Hero world's, over the top and up the posts; the aisle's are placed per row below). */
export const ARCH_BLOOMS = props("arch", "bloom").filter((b) => Math.abs(b.x - ARCH.x) < 0.5);

/** The ceremony: the Hero world's first and last rows, its aisle; seated at real size (plan.ts). */
const rows = [...new Set(boxes("rows of chairs").map((c) => c.x0))].sort((a, b) => a - b);
const aisle = WEDDING.moment!.aisle!;
export const CEREMONY: Ceremony = { firstRow: rows[0], lastRow: rows[rows.length - 1], aisleY: aisle.from[1], runnerHalf: (RUNNER.y1 - RUNNER.y0) / 2, perSide: 6 };
export const SEATS = seats(CEREMONY);
export const ROWS = [...new Set(SEATS.map((s) => s.x))];
/** The aisle's flowers: at each row's end on both sides of the runner, on the grass. */
export const AISLE_BLOOMS = ROWS.flatMap((x) => [RUNNER.y0 - 0.22, RUNNER.y1 + 0.22].map((y) => ({ x, y })));

/**
 * The couple's walk: the Hero world's, from the foot of the aisle to just short of the arch, at a slow wedding
 * pace; `gap` metres apart across the aisle.
 */
export const WALK: Walk = { from: aisle.from, to: [ARCH.x + 1.4, aisle.to[1]], speed: 0.8, start: 0 };
export const COUPLE_GAP = aisle.gap;

/** The marquee: its four poles' corners and height (the Hero world's tent piece). */
const tentPoles = boxes("tent").slice(0, 4);
export const TENT = {
  x0: Math.min(...tentPoles.map((p) => p.x0)),
  x1: Math.max(...tentPoles.map((p) => p.x1)),
  y0: Math.min(...tentPoles.map((p) => p.y0)),
  y1: Math.max(...tentPoles.map((p) => p.y1)),
  pole: tentPoles[0].z1,
};
export const TABLES = boxes("long tables");
export const BAR = boxes("bar")[0];

/**
 * String lights over the ceremony (the film's own: the Hero world strings them over the long tables and the
 * marquee, behind C2's camera): wooden posts down both sides of the rows, strings crossing the aisle from post
 * to post in a zigzag.
 */
const SIDE = { near: CEREMONY.aisleY - 5.4, far: CEREMONY.aisleY + 5.4 };
const POST_XS = [ARCH.x + 2.2, CEREMONY.firstRow + 3, CEREMONY.firstRow + 6, CEREMONY.lastRow + 1.4];
export const LIGHT_POST = 4.2;
export const LIGHT_POSTS = POST_XS.flatMap((x) => [SIDE.near, SIDE.far].map((y) => ({ x, y })));
export const STRINGS: { from: [number, number, number]; to: [number, number, number]; sag: number; bulbs: number }[] = POST_XS.slice(1).flatMap((x, i) => {
  const prev = POST_XS[i];
  const h = GROUND + LIGHT_POST - 0.1;
  return [
    { from: [prev, h, SIDE.near], to: [x, h, SIDE.far], sag: 0.7, bulbs: 14 },
    { from: [prev, h, SIDE.far], to: [x, h, SIDE.near], sag: 0.7, bulbs: 14 },
  ];
});

/**
 * The world's clock, in seconds (the couple set off from the foot of the aisle at 0): late guests are still
 * walking to the outermost chairs and sit down between about 5.5 and 7.7 s (storyboard shot 12, "Guests sit"); clip
 * C2's start frame is at 8 s (the couple partway down the aisle); the room rises from 13.1 s as the couple near the
 * arch (all standing by about 14.6 s); the couple arrive at 14.25 s and have turned to face each other by about
 * 15.4 s. Clip C2 plays world 8 to 14 in its 4 s and lands on everyone standing and the couple facing each other,
 * so a shot that comes back to the world after the clip resumes it at `afterC2`.
 */
export const TIMES = { c2Start: 8, c2End: 14, rise: 13.1, afterC2: 15.5 };

/**
 * The late guests: a few going to the outermost chair of their row on each side, setting off from behind the
 * rows a second or so apart (front rows first, as theirs is the longer way), at an unhurried 1.2 m/s.
 */
const LATE_ROWS = { near: [0, 2, 3, 5, 7, 8], far: [0, 1, 3, 4, 6, 8] };
const LATE_FROM = -4.2;
const outermost = (side: number) => SEATS.filter((s) => Math.sign(s.y - CEREMONY.aisleY) === side && Math.abs(s.y - CEREMONY.aisleY) > 3.5);
export const LATE: Arrival[] = ([[-1, LATE_ROWS.near, 0], [1, LATE_ROWS.far, 0.55]] as const).flatMap(([side, rows, offset]) =>
  rows.map((r, k) => {
    const seat = outermost(side)[r];
    const length = pathLength(seatPath(CEREMONY, seat));
    const start = LATE_FROM + offset + k * 1.15;
    return arrival(CEREMONY, seat, start + length / 1.2 + 0.9, 1.2);
  }),
);

/** The officiant: under the arch, on the aisle's line, facing the guests. */
export const OFFICIANT = { x: ARCH.x + 0.3, y: CEREMONY.aisleY };

/** The long tables' chairs: along both long sides, 0.62 m apart, each facing the table (radians about Y). */
const TABLE_SEAT_PITCH = 0.62;
export const TABLE_SEATS: { x: number; y: number; turn: number }[] = TABLES.flatMap((t) => {
  const n = Math.floor((t.x1 - t.x0 - 0.3) / TABLE_SEAT_PITCH);
  const first = (t.x0 + t.x1) / 2 - ((n - 1) * TABLE_SEAT_PITCH) / 2;
  return Array.from({ length: n }, (_, i) => first + i * TABLE_SEAT_PITCH).flatMap((x) => [
    { x, y: t.y0 - 0.32, turn: Math.PI / 2 },
    { x, y: t.y1 + 0.32, turn: -Math.PI / 2 },
  ]);
});
/** The tables' flowers (the Hero world's, three down each table). */
export const TABLE_BLOOMS = props("long tables", "bloom");

/**
 * The string lights over the long tables (the Hero world's): wooden posts at both ends of four lines, a string
 * along each, 4 m up.
 */
const TABLE_POSTS = props("long tables", "box").filter((b) => b.tone === "wood");
/** Each post's place and height above the lawn (the Hero world's heights count from its floor, under the lawn). */
export const TABLE_LIGHT_POSTS = TABLE_POSTS.map((b) => ({ x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2, top: b.z1 - GROUND }));
const POST_LINES = [...new Set(TABLE_LIGHT_POSTS.map((p) => p.y))];
export const TABLE_STRINGS: typeof STRINGS = POST_LINES.map((y) => {
  const [a, b] = TABLE_LIGHT_POSTS.filter((p) => p.y === y).sort((p, q) => p.x - q.x);
  const h = GROUND + a.top - 0.1;
  return { from: [a.x, h, y], to: [b.x, h, y], sag: 0.6, bulbs: 20 };
});

/**
 * The marquee at a real party's build: a pitched white roof over the Hero world's four corners (eaves at the
 * poles' height, the ridge 1.8 m above along its length), side poles every 3.25 m, a parquet dance floor inside.
 */
export const MARQUEE = { ...TENT, ridge: 1.8, overhang: 0.4, sidePoles: 4, floor: { x0: TENT.x0 + 3.5, x1: TENT.x0 + 9.5, y0: (TENT.y0 + TENT.y1) / 2 - 3, y1: (TENT.y0 + TENT.y1) / 2 + 3 } };
