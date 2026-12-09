/*
 * The garden wedding in three.js metres, from the Hero world's own plan (src/site/heroWorld/scene.ts, WEDDING),
 * so the film's garden stands where the Site's does: the Hero world's floor point (x, y) at height z is three.js
 * (x, z, y). A blockout for clip C2's two frames (ticket 81b): the garden, the hedges and trees, the flower arch,
 * the blush runner, the ceremony's chairs at real size (plan.ts), the marquee, the long tables and the bar, and
 * string lights; ticket 80a grows it into the full world.
 */
import { WEDDING, type Piece, type Prop, type Shape } from "../../../src/site/heroWorld/scene";
import { seats, type Ceremony, type Walk } from "./plan";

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
