/*
 * The Hero world's scenes as data (stage 7, spec "Hero world (stage 7)"). A scene is its caption, its cast,
 * its pieces (isometric volumes on the floor, in metres), its floor size (the camera's scale) and its crowd.
 * The cycle in HeroWorld.tsx is shared: a new scene is new data here, plus any new piece shape.
 *
 * Floor coordinates: x runs along the stage's top-right edge, y along its top-left edge, z up, all in metres,
 * from the stage's back corner. The stage is the blueprint slab of HeroStage.tsx (a 1200 by 600 diamond).
 */
import { STAGE } from "../HeroStage";

export type Tone = "floor" | "white" | "blue" | "deep" | "night" | "pink" | "gold" | "lawn" | "hedge";

export type Shape =
  | { kind: "box"; x0: number; x1: number; y0: number; y1: number; z0?: number; z1: number; tone?: Tone }
  | { kind: "drum"; x: number; y: number; r: number; h: number; z0?: number; tone?: Tone };

/** One thing the swarm builds: drawn in wireframe first, then solid. Shapes are listed back to front. */
export type Piece = { name: string; shapes: Shape[] };

/** An area of the floor the crowd fills, with its share of the dots; on a dance floor the dots bob. */
export type CrowdArea = { x0: number; x1: number; y0: number; y1: number; share: number; dance?: boolean };

export type Scene = {
  /** The caption's first line. */
  event: string;
  /** The caption's second line, one per beat: brief, build, tick, confirmed. */
  beats: { brief: string; build: string; tick: string; confirmed: string };
  /** The organiser's Agents, by role. One or two. */
  agents: AgentRole[];
  guardian: string;
  /** Where the Guardian clicks the tick, on the floor. */
  tick: { x: number; y: number };
  /** The floor's side in metres: the camera's scale (bigger events, bigger floors, smaller everything). */
  floor: number;
  pieces: Piece[];
  /** Where the brief card lands, flat on the floor. */
  brief: { x0: number; x1: number; y0: number; y1: number };
  crowd: {
    /** Dots on desktop; phones draw half. */
    count: number;
    /** Dot radius in metres. */
    radius: number;
    /** Where the dots come in: each gate is a point on the hall's edge and a direction from outside. */
    gates: { x: number; y: number; dx: number; dy: number }[];
    areas: CrowdArea[];
    /** Floor spots the dots keep clear of (tables, the cake): centre and radius in metres. */
    keepClear: { x: number; y: number; r: number }[];
  };
};

export type AgentRole = "suppliers" | "finance";


/** SVG units per metre along the floor's edges, for a floor of side `floor` metres. */
export const floorUnit = (floor: number) => STAGE.width / 2 / floor;

/** Heights read a little taller than floor lengths, as in the 3D Studio's massing model. */
const HEIGHT_SCALE = 1.15;

/** A floor point in metres to SVG units, for a floor of side `floor` metres. */
export function project(floor: number, x: number, y: number, z = 0): [number, number] {
  const unit = floorUnit(floor);
  return [STAGE.width / 2 + (x - y) * unit, (x + y) * (unit / 2) - z * unit * HEIGHT_SCALE];
}

/** The floor's centre in SVG units: whatever the floor's size, the camera zooms about this point. */
export const FLOOR_CENTRE: [number, number] = [STAGE.width / 2, STAGE.height / 2];

/** The SVG transform that shows a scene laid out for a `sceneFloor` floor while the camera frames `cameraFloor`. */
export function zoomAbout(sceneFloor: number, cameraFloor: number) {
  const z = sceneFloor / cameraFloor;
  const [cx, cy] = FLOOR_CENTRE;
  return `matrix(${z} 0 0 ${z} ${cx * (1 - z)} ${cy * (1 - z)})`;
}

/** A spot the swarm's cursors gather on: a point on screen and the half-size of the area they spread over. */
export type Spot = { x: number; y: number; rx: number; ry: number };

/** Where the swarm works on a piece: one spot per shape, on screen (a cursor per shape, in turn). */
export function pieceSpots(scene: Scene, piece: Piece): Spot[] {
  return piece.shapes.map((s) => {
    let corners: [number, number, number][];
    if (s.kind === "box") {
      corners = [s.x0, s.x1].flatMap((x) => [s.y0, s.y1].map((y): [number, number, number] => [x, y, s.z1]));
    } else {
      const top = (s.z0 ?? 0) + s.h;
      corners = [
        [s.x - s.r, s.y - s.r, top],
        [s.x + s.r, s.y + s.r, top],
        [s.x - s.r, s.y + s.r, top],
        [s.x + s.r, s.y - s.r, top],
      ];
    }
    const points = corners.map(([x, y, z]) => project(scene.floor, x, y, z));
    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    return { x: (minX + maxX) / 2, y: (minY + maxY) / 2, rx: (maxX - minX) / 2, ry: (maxY - minY) / 2 };
  });
}

/* Scene 1: Ana's festa de 15. A hall 26 by 22 m on a 32 m floor; the front stays open to the view. */

const TABLE_SPOTS: [number, number][] = [
  [8, 8.5],
  [8, 12.5],
  [8, 16.5],
  [8, 20.5],
  [24.5, 8.5],
  [24.5, 12.5],
  [24.5, 16.5],
  [24.5, 20.5],
  [12, 18.5],
  [16.2, 18.5],
  [20.4, 18.5],
  [14, 22.3],
  [18.6, 22.3],
];

const tables: Shape[] = [...TABLE_SPOTS]
  .sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
  .map(([x, y]) => ({ kind: "drum", x, y, r: 1.15, h: 0.75, z0: 0.25 }));

const TRUSS = 4.8;

export const FESTA: Scene = {
  event: "Festa de 15 · 250 guests · Rio",
  beats: {
    brief: "Brief from Ana's agents",
    build: "Bash is booking 14 suppliers",
    tick: "Checked by Juliana · Guardian",
    confirmed: "Confirmed",
  },
  agents: ["suppliers", "finance"],
  guardian: "Juliana",
  tick: { x: 16, y: 14 },
  floor: 32,
  pieces: [
    {
      name: "hall",
      shapes: [
        { kind: "box", x0: 3, x1: 29, y0: 3, y1: 25, z1: 0.25, tone: "floor" },
        { kind: "box", x0: 2.7, x1: 3, y0: 3, y1: 25, z1: 3.4 },
        { kind: "box", x0: 3, x1: 29, y0: 2.7, y1: 3, z1: 3.4 },
      ],
    },
    { name: "dance floor", shapes: [{ kind: "box", x0: 11, x1: 20, y0: 7, y1: 14.5, z0: 0.25, z1: 0.35, tone: "blue" }] },
    {
      name: "DJ stage",
      shapes: [
        { kind: "box", x0: 11.5, x1: 19.5, y0: 3, y1: 5.6, z0: 0.25, z1: 1.1, tone: "deep" },
        { kind: "box", x0: 14, x1: 17, y0: 3.6, y1: 4.8, z0: 1.1, z1: 2.1, tone: "night" },
      ],
    },
    { name: "round tables", shapes: tables },
    { name: "bar", shapes: [{ kind: "box", x0: 3, x1: 4.8, y0: 10, y1: 18, z0: 0.25, z1: 1.4, tone: "gold" }] },
    {
      name: "cake table",
      shapes: [
        { kind: "drum", x: 7, y: 4.8, r: 1.1, h: 0.8, z0: 0.25 },
        { kind: "drum", x: 7, y: 4.8, r: 0.6, h: 0.6, z0: 1.05, tone: "pink" },
      ],
    },
    {
      name: "light rig",
      shapes: [
        { kind: "box", x0: 10.6, x1: 10.9, y0: 6.6, y1: 6.9, z0: 0.25, z1: TRUSS },
        { kind: "box", x0: 20.1, x1: 20.4, y0: 6.6, y1: 6.9, z0: 0.25, z1: TRUSS },
        { kind: "box", x0: 10.6, x1: 20.4, y0: 6.6, y1: 6.9, z0: TRUSS - 0.3, z1: TRUSS },
        { kind: "box", x0: 12.5, x1: 13.1, y0: 6.6, y1: 7.2, z0: TRUSS - 0.9, z1: TRUSS - 0.3, tone: "pink" },
        { kind: "box", x0: 15.2, x1: 15.8, y0: 6.6, y1: 7.2, z0: TRUSS - 0.9, z1: TRUSS - 0.3, tone: "gold" },
        { kind: "box", x0: 17.9, x1: 18.5, y0: 6.6, y1: 7.2, z0: TRUSS - 0.9, z1: TRUSS - 0.3, tone: "pink" },
      ],
    },
  ],
  brief: { x0: 12.5, x1: 18.5, y0: 15.5, y1: 19.5 },
  crowd: {
    count: 170,
    radius: 0.24,
    gates: [
      { x: 10, y: 25, dx: 0, dy: 1 },
      { x: 21, y: 25, dx: 0, dy: 1 },
    ],
    areas: [
      { x0: 11.6, x1: 19.4, y0: 7.6, y1: 14, share: 0.55, dance: true },
      { x0: 8.5, x1: 22.5, y0: 15, y1: 24.4, share: 0.3 },
      { x0: 5.2, x1: 10, y0: 7, y1: 23, share: 0.075 },
      { x0: 22, x1: 27.5, y0: 6, y1: 23, share: 0.075 },
    ],
    keepClear: [...TABLE_SPOTS.map(([x, y]) => ({ x, y, r: 1.6 })), { x: 7, y: 4.8, r: 1.6 }],
  },
};

/*
 * Scene 2: Clara and Rafael's wedding in a garden, on a 40 m floor. The ceremony on the left (the arch against
 * the hedge, an aisle, rows of chairs facing it), the marquee at the back, long tables in front of it, the bar by
 * the front gate. Kept inside the part of the floor the hero shows (the world bleeds past the right and bottom).
 */

const CHAIR_ROWS = [8, 9.6, 11.2, 12.8, 14.4, 16];
const CHAIR_SEATS = [16.6, 17.6, 18.6, 22.8, 23.8, 24.8];

const chairs: Shape[] = CHAIR_ROWS.flatMap((x) => CHAIR_SEATS.map((y) => [x, y]))
  .sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
  .map(([x, y]): Shape => ({ kind: "box", x0: x, x1: x + 0.55, y0: y, y1: y + 0.55, z0: 0.2, z1: 0.7 }));

const LONG_TABLES = [19.5, 23.5, 27.5];
const TABLE_ENDS = { x0: 19.5, x1: 29.5 };

const TENT = { x0: 14, x1: 27, y0: 4, y1: 14.5, pole: 3.3 };
const tentPoles: Shape[] = [
  [TENT.x0, TENT.y0],
  [TENT.x1 - 0.3, TENT.y0],
  [TENT.x0, TENT.y1 - 0.3],
  [TENT.x1 - 0.3, TENT.y1 - 0.3],
].map(([x, y]): Shape => ({ kind: "box", x0: x, x1: x + 0.3, y0: y, y1: y + 0.3, z0: 0.2, z1: TENT.pole }));

export const WEDDING: Scene = {
  event: "Wedding · 150 guests · Santa Teresa",
  beats: {
    brief: "Brief from Clara and Rafael's agent",
    build: "Bash is booking 11 suppliers",
    tick: "Checked by Beatriz · Guardian",
    confirmed: "Confirmed",
  },
  agents: ["suppliers"],
  guardian: "Beatriz",
  tick: { x: 18, y: 18 },
  floor: 40,
  pieces: [
    {
      name: "garden",
      shapes: [
        { kind: "box", x0: 3, x1: 32, y0: 3, y1: 34, z1: 0.2, tone: "lawn" },
        { kind: "box", x0: 2.3, x1: 3, y0: 3, y1: 34, z1: 1.3, tone: "hedge" },
        { kind: "box", x0: 3, x1: 32, y0: 2.3, y1: 3, z1: 1.3, tone: "hedge" },
      ],
    },
    {
      name: "arch",
      shapes: [
        { kind: "box", x0: 4.6, x1: 5, y0: 19.2, y1: 19.6, z0: 0.2, z1: 3.2 },
        { kind: "box", x0: 4.6, x1: 5, y0: 22.4, y1: 22.8, z0: 0.2, z1: 3.2 },
        { kind: "box", x0: 4.5, x1: 5.1, y0: 19, y1: 23, z0: 3.2, z1: 3.7, tone: "pink" },
        { kind: "box", x0: 5.6, x1: 17, y0: 20.4, y1: 21.6, z0: 0.2, z1: 0.24, tone: "pink" },
      ],
    },
    { name: "rows of chairs", shapes: chairs },
    {
      name: "tent",
      shapes: [
        ...tentPoles,
        { kind: "box", x0: TENT.x0 - 0.4, x1: TENT.x1 + 0.4, y0: TENT.y0 - 0.4, y1: TENT.y1 + 0.4, z0: TENT.pole, z1: TENT.pole + 0.35 },
        { kind: "box", x0: TENT.x0 - 0.4, x1: TENT.x1 + 0.4, y0: 7.4, y1: 11.1, z0: TENT.pole + 0.35, z1: TENT.pole + 1.4 },
      ],
    },
    {
      name: "long tables",
      shapes: LONG_TABLES.map((y): Shape => ({ kind: "box", ...TABLE_ENDS, y0: y, y1: y + 1.1, z0: 0.2, z1: 0.95 })),
    },
    { name: "bar", shapes: [{ kind: "box", x0: 5, x1: 12, y0: 29.5, y1: 31.2, z0: 0.2, z1: 1.35, tone: "gold" }] },
  ],
  brief: { x0: 12.5, x1: 18.5, y0: 26.5, y1: 30.5 },
  crowd: {
    // A dot per guest: on the bigger floor they are smaller, so the garden still reads full.
    count: 150,
    radius: 0.24,
    gates: [
      { x: 17, y: 34, dx: 0, dy: 1 },
      { x: 32, y: 30, dx: 1, dy: 0 },
    ],
    areas: [
      // The guests in their seats for the ceremony, either side of the aisle.
      { x0: 8, x1: 16.6, y0: 16.6, y1: 19.2, share: 0.17 },
      { x0: 8, x1: 16.6, y0: 22.8, y1: 25.4, share: 0.17 },
      { x0: 18, x1: 31, y0: 17, y1: 31.5, share: 0.4 },
      { x0: 12.5, x1: 18, y0: 26.5, y1: 33.5, share: 0.26 },
    ],
    keepClear: LONG_TABLES.flatMap((y) =>
      Array.from({ length: 9 }, (_, i) => ({ x: TABLE_ENDS.x0 + 0.5 + (i * (TABLE_ENDS.x1 - TABLE_ENDS.x0 - 1)) / 8, y: y + 0.55, r: 1.05 })),
    ),
  },
};

/** The scenes in the order the loop plays them; each is a bigger floor than the last (the camera pulls back). */
export const SCENES: Scene[] = [FESTA, WEDDING];
