/*
 * Ana's festa in three.js metres, from the Hero world's own layout (src/site/heroWorld/scene.ts, FESTA), so the
 * film's hall stands where the Site's does: the Hero world's floor point (x, y) at height z is three.js
 * (x, z, y). The Hero world is a diorama; the film's hall keeps its plan and gives it real heights (walls
 * 6.2 m, not 3.4).
 */
import { FESTA, type Piece, type Shape } from "../../../src/site/heroWorld/scene";
import { BAR_1, BEAT } from "../beats";
import type { CrowdSpec } from "./crowd";
import type { Vec3 } from "./cameras";

/** A Hero world floor point, `z` metres up, in three.js coordinates. */
export const at = (x: number, y: number, z = 0): Vec3 => [x, z, y];

export const piece = (name: string): Piece => {
  const p = FESTA.pieces.find((q) => q.name === name);
  if (!p) throw new Error(`No festa piece "${name}"`);
  return p;
};

type Drum = Extract<Shape, { kind: "drum" }>;
const drums = (p: Piece) => p.shapes.filter((s): s is Drum => s.kind === "drum");

type Box = Extract<Shape, { kind: "box" }>;
const boxes = (p: Piece) => p.shapes.filter((s): s is Box => s.kind === "box");

const carpet = boxes(piece("hall"))[0];
const dance = boxes(piece("dance floor"))[0];
const [postA, postB, beam] = boxes(piece("light rig"));
const bar = boxes(piece("bar"))[0];
const stools = (piece("bar").props ?? []).filter((q): q is Drum => q.kind === "drum");

/** The carpet's top and the dance floor's top. */
export const FLOOR = carpet.z1;
export const DANCE = { x0: dance.x0, x1: dance.x1, y0: dance.y0, y1: dance.y1, top: dance.z1 };
/**
 * The hall: its carpet, the two walls (the back wall along x at y = 3, the bar's wall along y at x = 3), and its
 * real height (the Hero world's walls are a diorama's 3.4 m).
 */
export const HALL = { x0: carpet.x0, x1: carpet.x1, y0: carpet.y0, y1: carpet.y1, wall: 0.3, height: 6.2 };

export const TABLES = drums(piece("round tables"));
export const CAKE = FESTA.moment!.cake!;
export const LIGHTS = FESTA.moment!.lights!;
export const TRUSS = { x0: beam.x0, x1: beam.x1, y: (beam.y0 + beam.y1) / 2, top: beam.z1, posts: [postA, postB].map((p) => (p.x0 + p.x1) / 2) };
/**
 * The bar: along the bar's wall where the Hero world has it, its stools where the Hero world puts them. The film's
 * counter is only its front 0.7 m (x 4.1 to 4.8), leaving room behind it for the bartenders.
 */
export const BAR = { y0: bar.y0, y1: bar.y1, counter: [4.1, bar.x1] as const, top: bar.z1, stools: stools.map((s) => s.y), stoolX: stools[0].x };

/** The string lights, as the Hero world hangs them (along the walls, and from the truss to the front corners). */
export const STRINGS = FESTA.pieces.flatMap((p) => (p.props ?? []).filter((q): q is Extract<typeof q, { kind: "string" }> => q.kind === "string"));

/** The drapes along the walls (the Hero world's pink banners). */
export const DRAPES = piece("hall").props!.filter((q): q is Extract<typeof q, { kind: "banner" }> => q.kind === "banner");

/** When the music's beat falls: the dancers bob on it. */
export const BEAT_ZERO = BAR_1;

export const crowdSpec = (cakeAt: number): CrowdSpec => {
  const areas = FESTA.crowd.areas;
  return {
    count: 250,
    seed: 15,
    dance: areas[0],
    danceShare: 0.48,
    mingle: areas.slice(1),
    keepClear: [
      ...FESTA.crowd.keepClear,
      // The truss's posts, and the bar's counter.
      ...TRUSS.posts.map((x) => ({ x, y: TRUSS.y, r: 0.45 })),
      ...[10.5, 12.5, 14.5, 16.5].map((y) => ({ x: 4.4, y, r: 1.1 })),
      // Where shot 5's camera stands at a guest's eye height (cameras.ts), so nobody stands in the lens.
      ...[[10.6, 23.2], [10.3, 22.1], [10.0, 21.1]].map(([x, y]) => ({ x, y, r: 0.9 })),
    ],
    gates: FESTA.crowd.gates.map((g) => [g.x, g.y + 1] as [number, number]),
    queue: { x: 5.7, y: 18.4, dx: 0, dy: 1, length: 8, gap: 0.7, every: 3.5 },
    arrivals: { from: -3, to: 5, count: 18 },
    staff: [
      { x: 3.6, y: 12, facing: 0 },
      { x: 3.6, y: 15.6, facing: 0 },
    ],
    cake: { x: CAKE.x, y: CAKE.y },
    cakeAt,
    beat: BEAT,
    beatZero: BEAT_ZERO,
  };
};
