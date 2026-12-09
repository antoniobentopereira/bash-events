/*
 * The tennis open in three.js metres, from the Hero world's own layout (src/site/heroWorld/scene.ts, TENNIS), so
 * the film's club stands where the Site's does: the Hero world's floor point (x, y) at height z is three.js
 * (x, z, y). The Hero world is a diorama; the film keeps its plan and gives it real sizes: the grandstands' three
 * tiers become twelve rows of benches (0.75 m deep, 0.4 m rise), the clubhouse two real storeys.
 */
import { TENNIS, type Piece, type Shape } from "../../../src/site/heroWorld/scene";
import type { Spot } from "../festa/crowd";

export const piece = (name: string): Piece => {
  const p = TENNIS.pieces.find((q) => q.name === name);
  if (!p) throw new Error(`No tennis piece "${name}"`);
  return p;
};

type Box = Extract<Shape, { kind: "box" }>;
const boxes = (name: string) => piece(name).shapes.filter((s): s is Box => s.kind === "box");

/** The grounds' lawn top, a court's clay top, the paved walks' top. */
const grounds = boxes("club grounds")[0];
export const GROUND = grounds.z1;
export const GROUNDS = { x0: grounds.x0, x1: grounds.x1, y0: grounds.y0, y1: grounds.y1 };
const clays = boxes("court lines").filter((s) => s.material === "clay");
export const CLAY_TOP = clays[0].z1;
/** The two courts' run-off surfaces (the centre court first) and their centres (the nets' middles). */
export const COURTS = clays.map((c) => ({ x0: c.x0, x1: c.x1, y0: c.y0, y1: c.y1, x: (c.x0 + c.x1) / 2, y: (c.y0 + c.y1) / 2 }));
export const CENTRE = COURTS[0];
/** The white lines (boxes on the clay). */
export const LINES = boxes("court lines").filter((s) => s.material !== "clay");
/** Half a net's length (to the posts). */
export const NET_HALF = 10.97 / 2 + 0.91;

/** The paved walks (props of the club grounds). */
export const WALKS = (piece("club grounds").props ?? []).filter((p): p is Extract<typeof p, { kind: "box" }> => p.kind === "box");
export const TREES = (piece("club grounds").props ?? []).filter((p): p is Extract<typeof p, { kind: "tree" }> => p.kind === "tree");

/**
 * The grandstands at real size: each Hero tier (3 m deep) holds four rows of benches, 0.75 m deep, each 0.4 m
 * above the last. `axis` is the floor axis the rows run along; `dir` the way the rows climb (-1: toward smaller
 * y or x); `edge` the front row's front edge; `from`/`to` the rows' extent along `axis`.
 */
export const ROW = { depth: 0.75, rise: 0.4, rows: 12, seat: 0.45, pitch: 0.55 };
const stand = boxes("grandstands");
const back = stand.filter((s) => s.material === "seats-x");
const left = stand.filter((s) => s.material === "seats-y");
export type Stand = { axis: "x" | "y"; dir: -1 | 1; edge: number; from: number; to: number };
export const STANDS: Stand[] = [
  // Behind the centre court, climbing toward the back (smaller y); the rows run along x.
  { axis: "x", dir: -1, edge: Math.max(...back.map((s) => s.y1)), from: back[0].x0, to: back[0].x1 },
  // At its left end, climbing toward the left (smaller x); the rows run along y.
  { axis: "y", dir: -1, edge: Math.max(...left.map((s) => s.x1)), from: left[0].y0, to: left[0].y1 },
];
/** A stand's row `i` (0 at the front): where its tread starts and ends across the stand, and its top. */
export const rowAt = (s: Stand, i: number) => {
  const a = s.edge + s.dir * i * ROW.depth;
  const b = a + s.dir * ROW.depth;
  return { a: Math.min(a, b), b: Math.max(a, b), top: GROUND + (i + 1) * ROW.rise, mid: (a + b) / 2 };
};

/**
 * Every seat: a bucket seat every `ROW.pitch` along each row, 0.3 m in from the tread's back edge, facing the court;
 * the stairs (a third and two thirds along the back stand, halfway along the end stand) left clear.
 */
export type Seat = { x: number; y: number; floor: number; facing: number };
export const SEATS: Seat[] = STANDS.flatMap((s) => {
  const length = s.to - s.from;
  const aisles = s.axis === "x" ? [length / 3, (2 * length) / 3] : [length / 2];
  const facing = s.axis === "x" ? Math.PI / 2 : 0;
  const out: Seat[] = [];
  for (let i = 0; i < ROW.rows; i++) {
    const r = rowAt(s, i);
    const across = (s.dir < 0 ? r.a : r.b) - s.dir * 0.3;
    for (let along = 0.4; along < length - 0.3; along += ROW.pitch) {
      if (aisles.some((a) => Math.abs(along - a) < 0.7)) continue;
      const a = s.from + along;
      out.push(s.axis === "x" ? { x: a, y: across, floor: r.top, facing } : { x: across, y: a, floor: r.top, facing });
    }
  }
  return out;
});

/** The clubhouse: its main block, its roof slab, its single-storey wing. */
const club = boxes("clubhouse");
export const CLUBHOUSE = { main: club[0], roof: club[1], wing: club[2], windows: (piece("clubhouse").props ?? []).filter((p): p is Extract<typeof p, { kind: "windows" }> => p.kind === "windows") };
export const CLUB_PROPS = piece("clubhouse").props ?? [];

/** The food stalls (white boxes) and the food court's tables. */
const food = piece("food court");
export const STALLS = food.shapes.filter((s): s is Box => s.kind === "box");
export const FOOD_TABLES = food.shapes.filter((s): s is Extract<Shape, { kind: "drum" }> => s.kind === "drum");
export const FOOD_PROPS = food.props ?? [];

/** The gates: pylons and lintels; and the flags beside them. */
export const GATES = boxes("gates");
export const GATE_PROPS = piece("gates").props ?? [];
/** Where people walk in: each gate's middle, just outside, and the way they walk (into the grounds). */
export const ENTRIES = TENNIS.crowd!.gates.map((g) => ({ x: g.x + g.dx * 6, y: g.y + g.dy * 6, dx: -g.dx, dy: -g.dy }));

/** The other dressing the Hero world places: banners, flags, boards, the courtside furniture. */
export const COURT_PROPS = piece("court lines").props ?? [];
export const NET_PROPS = piece("net").props ?? [];
export const STAND_PROPS = piece("grandstands").props ?? [];

/** The food stalls' queues (from the Hero world's moment). */
export const QUEUES = TENNIS.moment!.queues!;
export const RALLY = TENNIS.moment!.rally!;

/** The walkers' areas (food court, the walk between the courts, the outer court's side), from the Hero world's crowd. */
export const AREAS = TENNIS.crowd!.areas.filter((a) => a.z === undefined);
export const KEEP_CLEAR: (Spot & { r: number })[] = TENNIS.crowd!.keepClear ?? [];

/**
 * Floodlight poles (12 m) at the four corners of each court, just outside its windscreens, their lamps aimed at the
 * middle of their own half of the court.
 */
export const FLOODLIGHTS = COURTS.flatMap((c) =>
  [-1, 1].flatMap((sx) =>
    [-1, 1].map((sy) => ({ x: sx < 0 ? c.x0 - 0.4 : c.x1 + 0.4, y: sy < 0 ? c.y0 - 0.4 : c.y1 + 0.4, h: 12, aimX: c.x + sx * 6, aimY: c.y })),
  ),
);

/**
 * The tent crew's way at dusk (shot 13): in at the right gate, along the walk between the courts, up the paved walk
 * past the left grandstand, to the clubhouse's veranda (where the trophy ceremony moves).
 */
export const CREW_PATH: [number, number][] = [
  [ENTRIES[1].x, ENTRIES[1].y],
  [22, 52],
  [13, 47],
  [11, 33],
  [17.6, 26],
];
