// The Venue twins (stage 5): what each of the 5 venues that fit Ana's event is like in 3D, and where the event's
// objects go in it. One parametric description per venue (footprint, roof or open, garden, pool, columns) plus
// its signature element; one layout pattern adapted to each footprint, so nothing stands in a wall,
// in the water or on another object. Plain numbers only (no three.js), so it is tested; StudioCanvas draws it.
// Units are metres. The party floor is centred on the origin; its back edge (negative z) is the stage end.

import type { SceneObject, StudioScene } from "../../event-state/studioScene";

/** An axis-aligned rectangle on the floor plan. */
export interface Rect {
  x0: number;
  x1: number;
  z0: number;
  z1: number;
}

/** Each twin's one signature element, from the venue's description. */
export type Signature =
  | "glass-roof-lawn" // Casa Amendoeira: a glass roof, the dance floor opening onto the lawn
  | "deck-pool-sea" // Terraço da Lagoa: a deck and pool facing the sea
  | "brick-mezzanine" // Galpão Recreio: a brick warehouse with a mezzanine
  | "hall-in-trees" // Sítio das Bromélias: a covered hall among trees, on a slope with lawns
  | "business-floor"; // Centro de Eventos Atlântico: one of four plain halls on a business-centre floor

/**
 * What covers the floor: a glass roof, a roof frame on posts (rafters), a warehouse's trusses, or a ceiling (left
 * off, so the room shows from above). An open twin has none.
 */
export type Roof = "glass" | "rafters" | "trusses" | "ceiling";

/** The parametric description one builder turns into any twin. */
export interface VenueTwin {
  /** The party floor: walls, deck edge or posts stand just outside it. */
  width: number;
  depth: number;
  /** Covered (with which roof) or open (null). */
  roof: Roof | null;
  /** A flat lawn all round the building. */
  garden: boolean;
  /** Water on the party floor itself, kept clear of everything. */
  pool: Rect | null;
  /** Columns standing on the party floor (the mezzanine's), as their centres. */
  columns: [number, number][];
  signature: Signature;
}

const TWINS: Record<string, VenueTwin> = {
  "venue-amendoeira": { width: 32, depth: 24, roof: "glass", garden: true, pool: null, columns: [], signature: "glass-roof-lawn" },
  "venue-terraco-lagoa": {
    width: 34,
    depth: 24,
    roof: null,
    garden: false,
    pool: { x0: 10, x1: 16, z0: 3, z1: 10.5 },
    columns: [],
    signature: "deck-pool-sea",
  },
  "venue-galpao-recreio": {
    width: 36,
    depth: 24,
    roof: "trusses",
    garden: false,
    pool: null,
    columns: [-3, 3, 9].map((z): [number, number] => [-11, z]),
    signature: "brick-mezzanine",
  },
  "venue-sitio-bromelias": { width: 32, depth: 24, roof: "rafters", garden: false, pool: null, columns: [], signature: "hall-in-trees" },
  "venue-centro-atlantico": { width: 32, depth: 24, roof: "ceiling", garden: false, pool: null, columns: [], signature: "business-floor" },
};

/** The twin of a venue that has one (see studioScene's venueTwin). */
export function venueTwin(venueId: string): VenueTwin {
  const twin = TWINS[venueId];
  if (!twin) throw new Error(`No Venue twin for ${venueId}`);
  return twin;
}

/** A round table's chairs reach this far from its centre. */
export const TABLE_REACH = 1.35;
export const COLUMN_SIZE = 0.6;
/** Columns rise to the mezzanine they hold up. */
export const COLUMN_HEIGHT = 3.4;
/** The gap in the front wall, kept clear of tables. */
export const ENTRANCE_WIDTH = 6;
const WALL_GAP = 0.5;
const BAR_LENGTH = 6;
const BUFFET_LENGTH = 4.8;
const SPEAKER_BASE = 1.3;
const CAKE_SIZE = 1.8;
/** Room to walk around things, and a wider edge round the dance floor. */
const AISLE = 0.4;
const DANCE_EDGE = 0.8;
const TABLE_STEP = { x: 2.9, z: 2.8 };

export interface TwinLayout {
  twin: VenueTwin;
  floor: Rect;
  /** What stands on the floor before the event arrives: the pool and the columns. */
  obstacles: Rect[];
  /** Kept clear from the entrance (the front edge's middle) into the room. */
  entrance: Rect;
  danceFloor: Rect;
  booth: Rect | null;
  speakers: Rect[];
  cake: Rect | null;
  bars: Rect[];
  buffets: Rect[];
  /** Round tables' centres, nearest the dance floor first. */
  tables: [number, number][];
}

/**
 * Where the scene's objects go in its venue's twin. The pattern: the DJ booth against the back edge with a speaker
 * stack each side, the dance floor in front of it, the cake beside the dance floor, bars along the right edge and
 * buffets along the left (each in the first free stretch from the back), the entrance kept clear, and the round
 * tables in rows filling what is left, nearest the dance floor first. A bar or buffet that finds no free stretch is
 * left out of the picture (the Studio's list still names it).
 */
export function twinLayout(scene: StudioScene): TwinLayout {
  const twin = venueTwin(scene.venueTwin ?? "");
  const objects = scene.inScene.map((item) => item.object);
  const count = (kind: SceneObject["kind"]) => objects.filter((o) => o.kind === kind).length;
  const venue = objects.find((o): o is Extract<SceneObject, { kind: "venue" }> => o.kind === "venue");

  const floor: Rect = { x0: -twin.width / 2, x1: twin.width / 2, z0: -twin.depth / 2, z1: twin.depth / 2 };
  const obstacles = [...(twin.pool ? [twin.pool] : []), ...twin.columns.map(([x, z]) => square(x, z, COLUMN_SIZE))];
  const entrance: Rect = { x0: -ENTRANCE_WIDTH / 2, x1: ENTRANCE_WIDTH / 2, z0: floor.z1 - 3, z1: floor.z1 };

  const boothZ = floor.z0 + WALL_GAP + 1;
  const booth = count("dj-booth") > 0 ? centred(0, boothZ, 5, 2) : null;
  const speakers = count("speakers") > 0 ? [-3.6, 3.6].map((x) => square(x, boothZ, SPEAKER_BASE)) : [];
  const danceFloor: Rect = { x0: -5, x1: 5, z0: boothZ + 1.4, z1: boothZ + 8.4 };
  const cake = count("cake-table") > 0 ? square(danceFloor.x0 - 2.4, (danceFloor.z0 + danceFloor.z1) / 2, CAKE_SIZE) : null;

  const taken: Rect[] = [...obstacles, entrance, danceFloor, ...(booth ? [booth] : []), ...speakers, ...(cake ? [cake] : [])];
  const alongEdge = (n: number, x0: number, x1: number, length: number) => {
    const placed: Rect[] = [];
    for (let z = floor.z0 + WALL_GAP; placed.length < n && z + length <= floor.z1 - WALL_GAP; z += 0.5) {
      const spot = { x0, x1, z0: z, z1: z + length };
      if (!taken.some((r) => overlaps(grow(r, AISLE), spot))) {
        placed.push(spot);
        taken.push(spot);
      }
    }
    return placed;
  };
  const bars = alongEdge(count("bar"), floor.x1 - WALL_GAP - 2, floor.x1 - WALL_GAP, BAR_LENGTH);
  const buffets = alongEdge(count("buffet"), floor.x0 + WALL_GAP, floor.x0 + WALL_GAP + 1.2, BUFFET_LENGTH);

  const tables = venue ? tableSpots(floor, taken, danceFloor).slice(0, venue.tables) : [];
  return { twin, floor, obstacles, entrance, danceFloor, booth, speakers, cake, bars, buffets, tables };
}

/** Every free spot on a grid centred on the room, nearest the dance floor first. */
function tableSpots(floor: Rect, taken: Rect[], danceFloor: Rect): [number, number][] {
  const inner = grow(floor, -(WALL_GAP + TABLE_REACH));
  const spots: [number, number][] = [];
  for (let x = 0; x <= inner.x1; x += TABLE_STEP.x) {
    for (let z = inner.z0; z <= inner.z1; z += TABLE_STEP.z) {
      for (const sx of x === 0 ? [0] : [-x, x]) {
        const table = square(sx, z, TABLE_REACH * 2);
        const clear = taken.every((r) => !overlaps(grow(r, r === danceFloor ? DANCE_EDGE : AISLE), table));
        if (sx >= inner.x0 && clear) spots.push([sx, z]);
      }
    }
  }
  const [mx, mz] = centre(danceFloor);
  const distance = ([x, z]: [number, number]) => Math.hypot(x - mx, z - mz);
  return spots.sort((a, b) => distance(a) - distance(b));
}

export function centre(r: Rect): [number, number] {
  return [(r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2];
}

export function size(r: Rect) {
  return { w: r.x1 - r.x0, d: r.z1 - r.z0 };
}

export function centred(x: number, z: number, width: number, depth: number): Rect {
  return { x0: x - width / 2, x1: x + width / 2, z0: z - depth / 2, z1: z + depth / 2 };
}

function square(x: number, z: number, size: number): Rect {
  return centred(x, z, size, size);
}

function grow(r: Rect, by: number): Rect {
  return { x0: r.x0 - by, x1: r.x1 + by, z0: r.z0 - by, z1: r.z1 + by };
}

/** True when the two share any area (touching edges do not count). */
export function overlaps(a: Rect, b: Rect): boolean {
  return a.x0 < b.x1 && b.x0 < a.x1 && a.z0 < b.z1 && b.z0 < a.z1;
}

/** One string of lights: its two ends at its posts, [x, y, z], and its bulbs, already hung. */
export interface LightString {
  ends: [[number, number, number], [number, number, number]];
  bulbs: { x: number; y: number; z: number }[];
}

/** How high the strings hang at their posts, how far they sag in the middle, and a bulb every this many metres. */
export const STRING = { top: 3.4, sag: 0.5, bulbEvery: 0.9 };

/**
 * Strings of lights across the room over the tables (Hero 2.0's festa strings, ticket 71): from 2.5 m in front of
 * the dance floor to 3 m short of the entrance, about one every 5 m, each from a post at one side of the floor to
 * one at the other, sagging between them. None in a room with no space there. StudioCanvas draws them.
 */
export function stringLights(layout: TwinLayout): LightString[] {
  const { floor, danceFloor, entrance } = layout;
  const from = danceFloor.z1 + 2.5;
  const to = entrance.z0 - 3;
  if (to < from) return [];
  const count = Math.round((to - from) / 5) + 1;
  const x0 = floor.x0 + 0.4;
  const x1 = floor.x1 - 0.4;
  const n = Math.round((x1 - x0) / STRING.bulbEvery);
  return Array.from({ length: count }, (_, i) => {
    const z = count === 1 ? (from + to) / 2 : from + ((to - from) * i) / (count - 1);
    const bulbs = Array.from({ length: n }, (_, b) => {
      const t = (b + 0.5) / n;
      return { x: x0 + (x1 - x0) * t, y: STRING.top - STRING.sag * 4 * t * (1 - t), z };
    });
    return { ends: [[x0, STRING.top, z], [x1, STRING.top, z]], bulbs };
  });
}
