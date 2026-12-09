/*
 * The convention's main hall in three.js metres, from the Hero world's own plan (src/site/heroWorld/scene.ts,
 * CONVENTION), so the film's stage stands where the Site's does: the Hero world's floor point (x, y) at height z
 * is three.js (x, z, y). The Hero world is a diorama with two low walls; the film gives the hall real sizes: four
 * walls 27 m high under a dark roof, the stage, its LED screen, the truss and its five moving heads as the plan
 * has them. This is ticket 82b's blockout of the main hall; ticket 81a grows it into the full convention.
 */
import { CONVENTION, type Piece, type Shape } from "../../../src/site/heroWorld/scene";
import type { Rect, Spot } from "../festa/crowd";
import type { AudienceSpec } from "./audience";

const piece = (name: string): Piece => {
  const p = CONVENTION.pieces.find((q) => q.name === name);
  if (!p) throw new Error(`No convention piece "${name}"`);
  return p;
};
type Box = Extract<Shape, { kind: "box" }>;
const boxes = (shapes: readonly unknown[]) => shapes.filter((s): s is Box => (s as Shape).kind === "box");

const expo = piece("expo floor");
const floor = boxes(expo.shapes)[0];
/** The expo floor's top, and the hall's walls (the plan's floor, closed on all four sides), roof and haze. */
export const FLOOR = floor.z1;
export const HALL = { x0: floor.x0, x1: floor.x1, y0: floor.y0, y1: floor.y1, height: 27, wall: 0.6 };

/** The wall banners (plain fabric in the Hero world's colours, nothing printed on them). */
export const BANNERS = (expo.props ?? []).filter((p): p is Extract<typeof p, { kind: "banner" }> => p.kind === "banner");
/** The audience's darker floor in front of the stage. */
const slate = boxes(expo.props ?? [])[0];
export const AUDIENCE: Rect = { x0: slate.x0, x1: slate.x1, y0: slate.y0, y1: slate.y1 };

const stage = piece("main stage");
const [deck, back] = boxes(stage.shapes);
/** The stage deck, the wall behind it (the LED screen hangs on its face) and the speaker stacks either side. */
export const DECK = { x0: deck.x0, x1: deck.x1, y0: deck.y0, y1: deck.y1, top: deck.z1 };
export const BACK = { x0: back.x0, x1: back.x1, y0: back.y0, y1: back.y1, top: back.z1 };
const screen = (stage.props ?? []).find((p): p is Extract<typeof p, { kind: "screen" }> => p.kind === "screen")!;
export const SCREEN = { y: screen.at, x0: screen.from, x1: screen.to, z0: screen.z0, z1: screen.z1 };
export const SPEAKERS = boxes(stage.props ?? []);
/** The screen's middle on the floor plan: where the audience faces. */
export const FACING: Spot = { x: (SCREEN.x0 + SCREEN.x1) / 2, y: SCREEN.y };

const rig = boxes(piece("light rig").shapes);
/** The truss: its two towers and the top beam across the stage's front. */
export const TRUSS = { x0: rig[0].x0 + 0.7, x1: rig[1].x1 - 0.7, y: (rig[0].y0 + rig[0].y1) / 2, top: rig[2].z1 };

const lights = CONVENTION.moment!.lights!;
/** The moving heads (left to right) and the floor their beams sweep. */
export const HEADS = lights.heads;
export const SWEEP: Rect = lights.sweep;

/** The audience: the floor in front of the stage, packed (a crush barrier 2 m off the deck's front edge). */
export const AUDIENCE_SPEC: AudienceSpec = {
  rect: { x0: AUDIENCE.x0 + 1, x1: AUDIENCE.x1 - 1, y0: DECK.y1 + 2, y1: AUDIENCE.y1 },
  toward: FACING,
  spacing: 0.62,
  seed: 82,
};
/** Either side of it, on the expo floor: a looser crowd still turned to the stage. */
export const WINGS: AudienceSpec[] = [
  { rect: { x0: 24, x1: AUDIENCE.x0 - 1, y0: DECK.y1 + 4, y1: AUDIENCE.y1 + 4 }, toward: FACING, spacing: 1.05, seed: 83 },
  { rect: { x0: AUDIENCE.x1 + 1, x1: 126, y0: DECK.y1 + 4, y1: AUDIENCE.y1 + 4 }, toward: FACING, spacing: 1.05, seed: 84 },
];
/** The crowd's back edge, behind the slate floor: the rest of the hall's floor, the way to the halls behind. */
export const REAR: AudienceSpec = { rect: { x0: AUDIENCE.x0 + 1, x1: AUDIENCE.x1 - 1, y0: AUDIENCE.y1, y1: AUDIENCE.y1 + 5 }, toward: FACING, spacing: 0.95, seed: 85 };
