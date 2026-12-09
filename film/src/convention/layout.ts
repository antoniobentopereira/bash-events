/*
 * The convention in three.js metres, from the Hero world's own plan (src/site/heroWorld/scene.ts, CONVENTION), so
 * the film's convention stands where the Site's does: the Hero world's floor point (x, y) at height z is three.js
 * (x, z, y). The Hero world is a diorama with two low walls; the film gives it real sizes: one exhibition hall
 * 124 m by 171 m, closed on all four sides, 27 m high under a dark roof (82b's blockout of the main hall), with
 * its gates cut into the front and right walls. Inside it, the plan's areas: the main stage and its seated
 * audience at the back (matched to clip C3's real frames), the exhibitor hall's booths, artist alley, the two food
 * courts and the way in from the gates. Where the plan's sizes are a diorama's (its 3.6 m-wide round tables, its
 * 2.2 m queue gaps, its 5 m/s streams), the film uses a real place's.
 */
import { CONVENTION, type Piece, type Prop, type Shape, type Tone } from "../../../src/site/heroWorld/scene";
import type { Rect, Spot } from "../festa/crowd";

const piece = (name: string): Piece => {
  const p = CONVENTION.pieces.find((q) => q.name === name);
  if (!p) throw new Error(`No convention piece "${name}"`);
  return p;
};
type Box = Extract<Shape, { kind: "box" }>;
type Drum = Extract<Shape, { kind: "drum" }>;
const boxes = (shapes: readonly unknown[]) => shapes.filter((s): s is Box => (s as Shape).kind === "box");
const props = <K extends Prop["kind"]>(p: Piece, kind: K) => (p.props ?? []).filter((q): q is Extract<Prop, { kind: K }> => q.kind === kind);

const expo = piece("expo floor");
const floor = boxes(expo.shapes)[0];
/** The expo floor's top, and the hall's walls (the plan's floor, closed on all four sides), roof and haze. */
export const FLOOR = floor.z1;
export const HALL = { x0: floor.x0, x1: floor.x1, y0: floor.y0, y1: floor.y1, height: 27, wall: 0.6 };

/** The wall banners (plain fabric in the Hero world's colours, nothing printed on them). */
export const BANNERS = props(expo, "banner");
/** The audience's darker floor in front of the stage. */
const slate = boxes(expo.props ?? [])[0];
export const AUDIENCE: Rect = { x0: slate.x0, x1: slate.x1, y0: slate.y0, y1: slate.y1 };

const stage = piece("main stage");
const [deck, back] = boxes(stage.shapes);
/** The stage deck, the wall behind it (the LED screen hangs on its face) and the speaker stacks either side. */
export const DECK = { x0: deck.x0, x1: deck.x1, y0: deck.y0, y1: deck.y1, top: deck.z1 };
export const BACK = { x0: back.x0, x1: back.x1, y0: back.y0, y1: back.y1, top: back.z1 };
const screen = props(stage, "screen")[0];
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

/**
 * The panel on the stage (clip C3: five people in armchairs, the middle one talking, a lectern at stage left):
 * the armchairs' spots on the deck, turned a little in toward the middle, and the lectern's.
 */
const DECK_MID = (DECK.x0 + DECK.x1) / 2;
export const PANEL = [-6.4, -3.2, 0, 3.2, 6.4].map((dx) => ({ x: DECK_MID + dx, y: 19.5, facing: Math.PI / 2 - dx * 0.035 }));
export const LECTERN = { x: DECK_MID - 15, y: 21 };

/**
 * The audience's seats (clip C3: seated rows, two aisles running back to front, a cross aisle with rails): rows
 * 0.95 m apart from 4 m behind the crush barrier, 0.55 m a seat, three blocks, and a 2.2 m cross aisle after
 * the eighteenth row.
 */
export const SEATING = {
  barrier: DECK.y1 + 2,
  firstRow: DECK.y1 + 4,
  pitch: 0.95,
  rows: 33,
  crossAfter: 18,
  cross: 2.2,
  width: 0.55,
  blocks: [
    { x0: AUDIENCE.x0 + 0.5, x1: 60 },
    { x0: 62.5, x1: 87.5 },
    { x0: 90, x1: AUDIENCE.x1 - 0.5 },
  ],
};

/** The exhibitor hall: each booth's floor (its carpet in the exhibitor's colour), open toward +y (the aisle). */
const exhib = boxes(piece("exhibitor hall").shapes);
export const BOOTH = { w: exhib[0].x1 - exhib[0].x0, d: exhib[0].y1 - exhib[0].y0, wall: exhib[1].y1 - exhib[1].y0, height: exhib[1].z1 };
export const BOOTHS = exhib.filter((_, i) => i % 3 === 0).map((b) => ({ x: b.x0, y: b.y0, tone: b.tone as Tone }));

/**
 * Artist alley: the plan's long 2 m strips, each a run of real tables 0.8 m deep along its aisle (+x) side, the
 * artists behind them, a standee behind every artist, and the artist with the queue (the tall yellow standee).
 */
const alley = piece("artist alley");
export const ALLEY = boxes(alley.shapes).map((b) => ({ x: b.x0, y0: b.y0, y1: b.y1, tone: b.tone as Tone }));
export const ALLEY_TABLE = { depth: 0.8, top: 0.74, from: 1.2 };
export const STANDEES = props(alley, "banner");
/** The artist with the queue's standee: the one taller than the rest. */
export const isStar = (b: (typeof STANDEES)[number]) => b.z1 > 4;
const star = STANDEES.find(isStar)!;
export const STAR: Spot = { x: star.at, y: (star.from + star.to) / 2 };

/** The food courts: the kiosks (with their awnings and menu boards) and the plan's table spots. */
const food = piece("food courts");
export const KIOSKS = boxes(food.shapes);
export const KIOSK_PROPS = food.props ?? [];
export const FOOD_TABLES = food.shapes.filter((s): s is Drum => s.kind === "drum").map((d) => ({ x: d.x, y: d.y }));
/** The left court's kiosks are deeper along y and serve toward +x; the right court's serve toward +y. */
export const servesX = (k: Box) => k.x1 - k.x0 < k.y1 - k.y0;
/** A real café table: 1.2 m across, 0.74 m high, six chairs round it. */
export const CAFE = { r: 0.6, top: 0.74, chairs: 6, chairRing: 0.95 };

/** The gates: each a pair of pylons and a lintel, cut into the wall it stands in. */
const gateBoxes = boxes(piece("gates").shapes);
export const GATES = Array.from({ length: gateBoxes.length / 3 }, (_, i) => {
  const [a, b, lintel] = gateBoxes.slice(i * 3, i * 3 + 3);
  const onFront = lintel.x1 - lintel.x0 > lintel.y1 - lintel.y0;
  return { edge: onFront ? ("y" as const) : ("x" as const), from: onFront ? a.x0 : a.y0, to: onFront ? b.x1 : b.y1, pylons: [a, b], lintel };
});
export const GATE_PROPS = piece("gates").props ?? [];

/**
 * The streams between the halls (the Hero world's moment), with their ends moved off the seating to the back of
 * the audience, where a real walk would stop.
 */
const BEHIND = AUDIENCE.y1 + 1.6;
const offSeats = ([x, y]: [number, number]): [number, number] => {
  if (x > AUDIENCE.x0 - 1.5 && x < AUDIENCE.x1 + 1.5 && y < BEHIND) return x < AUDIENCE.x0 + 2 ? [AUDIENCE.x0 - 1.5, y] : [x, BEHIND];
  return [x, y];
};
export const FLOWS = CONVENTION.moment!.flows!.map((f) => ({ path: f.path.map(offSeats), seed: f.seed }));

/**
 * The queue at the artist's table: along the aisle from the table, 0.75 m a person, one served every 7 s (the
 * served one walks back beside the line at a walking pace, on the table's side, so the line keeps 1.3 m off it).
 */
export const QUEUE = { x: STAR.x + ALLEY_TABLE.from + ALLEY_TABLE.depth + 1.3, y: STAR.y, dx: 0, dy: 1, length: 12, gap: 0.75, every: 7 };

/** Where people browse and chat (the plan's crowd areas, less the audience's, which is seated). */
export const BROWSE: Rect[] = CONVENTION.crowd!.areas.slice(1).map(({ x0, x1, y0, y1 }) => ({ x0, x1, y0, y1 }));

/**
 * The world's clock: 0 is clip C3's start frame (shot 18, B34.1); the clip runs the beams' sweep, which takes
 * SWEEP_FOR (audience.ts) seconds of world time, in its 4 s.
 */
export const TIMES = { c3Start: 0 };
