/*
 * The Hero world's scenes as data (stage 7, spec "Hero world (stage 7)"). A scene is its caption, its cast,
 * its pieces (isometric volumes on the floor, in metres), its floor size (the camera's scale) and its crowd.
 * Hero 2.0 (stage 8) adds what the finished scene looks like: materials on a shape's top face, props that only
 * the solid scene shows (the swarm never draws them), and the signature moment that plays during the hold.
 * The cycle in HeroWorld.tsx is shared: a new scene is new data here, plus any new piece shape.
 *
 * Floor coordinates: x runs along the stage's top-right edge, y along its top-left edge, z up, all in metres,
 * from the stage's back corner. The stage is the blueprint slab of HeroStage.tsx (a 1200 by 600 diamond).
 */
import { STAGE } from "../HeroStage";

export type Tone =
  | "floor"
  | "white"
  | "blue"
  | "deep"
  | "night"
  | "pink"
  | "gold"
  | "lawn"
  | "hedge"
  | "clay"
  | "red"
  | "yellow"
  | "teal"
  | "stone"
  | "wood"
  | "grass"
  | "concrete";

/**
 * A pattern drawn in code over a shape's top face (Hero 2.0), in metres on the floor (materials.tsx): mown grass,
 * brushed clay, paving, rows of seats running along x or y.
 */
export type Material = "grass" | "clay" | "paving" | "seats-x" | "seats-y";

export type Shape =
  | { kind: "box"; x0: number; x1: number; y0: number; y1: number; z0?: number; z1: number; tone?: Tone; material?: Material }
  | { kind: "drum"; x: number; y: number; r: number; h: number; z0?: number; tone?: Tone; material?: Material };

/** The upright plane x = `at` (facing +x) or y = `at` (facing +y). */
export type Plane = { plane: "x" | "y"; at: number };

/** An upright panel on a plane, from `from` to `to` along it and `z0` to `z1` up it. */
type Panel = Plane & { from: number; to: number; z0: number; z1: number };

/**
 * What only the finished scene shows (Hero 2.0): the swarm builds the pieces' shapes, the props come with the
 * solid. Listed back to front, drawn over the piece's own shapes.
 * - `box` / `drum`: a plain volume (a counter, the net's tape, a stretch of paving);
 * - `awning`: a striped canopy sloping down `drop` metres from `z` at the stall's face (`at`) out to `out` metres in front;
 * - `board`: a menu board or sign, night blue with lines of light text;
 * - `banner`: a coloured banner with a light stripe; `windows`: a row of lit windows;
 * - `parasol`: a striped sunshade on a pole; `tree`: a trunk and a round crown; `flag`: a flag on a pole.
 */
export type Prop =
  | Shape
  | (Plane & { kind: "awning"; from: number; to: number; z: number; out: number; drop: number; stripes: number; tones: [Tone, Tone] })
  | (Panel & { kind: "board" })
  | (Panel & { kind: "banner"; tone: Tone })
  | (Panel & { kind: "windows"; count: number })
  | { kind: "parasol"; x: number; y: number; r: number; z: number; tones: [Tone, Tone] }
  | { kind: "tree"; x: number; y: number; r: number; h: number }
  | { kind: "flag"; x: number; y: number; h: number; tone: Tone };

/** One thing the swarm builds: drawn in wireframe first, then solid (with its props). Shapes are listed back to front. */
export type Piece = { name: string; shapes: Shape[]; props?: Prop[] };

/**
 * A rally (the tennis open's moment): two player dots with micro rackets trade shots across a court whose long
 * side runs along x, centred on `x`, `y`; the ball arcs and bounces; spectators who `watch` follow it.
 */
export type Rally = { x: number; y: number; z: number };

/**
 * A queue: `length` dots stand in line from the counter at `x`, `y` out along `dx`, `dy` (a unit step on the
 * floor); every `every` seconds the front one is served and walks off and the line steps up. `offset` staggers
 * queues so they don't move together.
 */
export type Queue = { x: number; y: number; dx: number; dy: number; length: number; every: number; offset: number };

/**
 * The scene's signature moment (Hero 2.0): plays on the canvas from the crowd beat to the clear, over the crowd
 * dots and the props. Each part is optional, so a scene picks the ones it needs (the other scenes add theirs).
 */
export type Moment = { rally?: Rally; queues?: Queue[] };

/**
 * An area of the floor the crowd fills, with its share of the dots; on a dance floor the dots bob. `z` is the
 * height the dots stand at (a grandstand's tier), in metres; the floor (`FLOOR_TOP`) when left out.
 */
export type CrowdArea = {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  share: number;
  dance?: boolean;
  z?: number;
  /** Which gate its dots come in by (an index into `gates`); the nearest gate when left out. */
  gate?: number;
  /** Floor points (metres) its dots walk through after the gate, so they keep to the walkways (off the courts). */
  via?: [number, number][];
  /**
   * Its dots follow the moment's ball with a small lean once seated (the tennis grandstands): along x for a stand
   * beside the court, along y for one at its end, which sees the ball move across its view.
   */
  watch?: "x" | "y";
};

/**
 * Where the crowd stands unless an area says otherwise, in metres: the top of the festa's, the tennis open's and
 * the convention's floor slabs (the wedding's lawn is 0.2, close enough).
 */
export const FLOOR_TOP = 0.25;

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
  /** The signature moment during the hold (Hero 2.0); scenes not yet redrawn have none. */
  moment?: Moment;
};

export type AgentRole = "suppliers" | "finance";


/** SVG units per metre along the floor's edges, for a floor of side `floor` metres. */
export const floorUnit = (floor: number) => STAGE.width / 2 / floor;

/** Heights read a little taller than floor lengths, as in the 3D Studio's massing model. */
export const HEIGHT_SCALE = 1.15;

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

/**
 * How far a piece is from a floor point, in metres: from the point to the nearest edge of the piece's footprint
 * (0 when the point is inside it). The scene turns solid outward from the Guardian's tick by this distance.
 */
export function pieceDistance(piece: Piece, x: number, y: number): number {
  const extents = piece.shapes.map((s) => (s.kind === "box" ? [s.x0, s.x1, s.y0, s.y1] : [s.x - s.r, s.x + s.r, s.y - s.r, s.y + s.r]));
  const [x0, x1, y0, y1] = [
    Math.min(...extents.map((e) => e[0])),
    Math.max(...extents.map((e) => e[1])),
    Math.min(...extents.map((e) => e[2])),
    Math.max(...extents.map((e) => e[3])),
  ];
  return Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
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

/** Shapes (boxes or drums) sorted back to front (by x + y), so overlapping volumes paint in the right order. */
const backToFront = (shapes: Shape[]) =>
  [...shapes].sort((a, b) => {
    const depth = (s: Shape) => (s.kind === "box" ? s.x0 + s.y0 : s.x + s.y);
    return depth(a) - depth(b);
  });

/** A gate's size in metres: its pylons' side, their height, and the lintel's top. */
type GateSize = { post: number; height: number; top: number };

/**
 * A gate: two pylons and a lintel (gold unless `lintel` says otherwise), across the floor's front (`y` edge) or
 * right (`x` edge) side at `at`, running from `from` to `to` along that edge.
 */
function gate(edge: "x" | "y", at: number, from: number, to: number, { post, height, top }: GateSize, lintel: Tone = "gold"): Shape[] {
  const half = post / 2;
  const box = (a0: number, a1: number, z0: number, z1: number, tone?: Tone): Shape =>
    edge === "y" ? { kind: "box", x0: a0, x1: a1, y0: at - half, y1: at + half, z0, z1, tone } : { kind: "box", x0: at - half, x1: at + half, y0: a0, y1: a1, z0, z1, tone };
  return [box(from, from + post, FLOOR_TOP, height), box(to - post, to, FLOOR_TOP, height), box(from, to, height, top, lintel)];
}

/*
 * Scene 3: the club's amateur tennis open, on a 90 m floor. The clubhouse at the back left, the centre court with
 * grandstands behind it and at its left end (both rise away from the view, so the seated dots read), an outer
 * court in front, the food court on the left, a gate at the front and one on the right.
 * Hero 2.0's tracer (ticket 62): mown grass and paved walks, brushed clay courts, red seat rows, striped food
 * stalls with menu boards and parasols, banners, trees and flags; its moment is a rally on the centre court,
 * the grandstands following the ball, and queues at the stalls.
 */

/** The top of a court's clay surface, in metres. */
const COURT_TOP = 0.35;
/** Half a net's length: the doubles court's half-width plus the 0.91 m out to each post. */
const NET_HALF = 10.97 / 2 + 0.91;

/** A clay court, its long side along x, centred on (cx, cy): the run-off surface, then its white lines. */
function court(cx: number, cy: number): Shape[] {
  const [half, doubles, singles, service, w] = [23.77 / 2, 10.97 / 2, 8.23 / 2, 6.4, 0.2];
  const top = COURT_TOP;
  const lineTop = top + 0.05;
  const along = (x0: number, x1: number, y: number): Shape => ({ kind: "box", x0, x1, y0: y - w / 2, y1: y + w / 2, z0: top, z1: lineTop });
  const across = (x: number, y0: number, y1: number): Shape => ({ kind: "box", x0: x - w / 2, x1: x + w / 2, y0, y1, z0: top, z1: lineTop });
  return [
    { kind: "box", x0: cx - 16, x1: cx + 16, y0: cy - 9, y1: cy + 9, z0: FLOOR_TOP, z1: top, tone: "clay", material: "clay" },
    along(cx - half, cx + half, cy - doubles),
    along(cx - half, cx + half, cy - singles),
    along(cx - service, cx + service, cy),
    along(cx - half, cx + half, cy + singles),
    along(cx - half, cx + half, cy + doubles),
    across(cx - half, cy - doubles, cy + doubles),
    across(cx - service, cy - singles, cy + singles),
    across(cx + service, cy - singles, cy + singles),
    across(cx + half, cy - doubles, cy + doubles),
  ];
}

/** The net across a court centred on (cx, cy), post to post. */
const net = (cx: number, cy: number): Shape => ({ kind: "box", x0: cx - 0.1, x1: cx + 0.1, y0: cy - NET_HALF, y1: cy + NET_HALF, z0: COURT_TOP, z1: 1.07, tone: "night" });

/** The net's white tape and its two posts. */
const netDress = (cx: number, cy: number): Prop[] => [
  { kind: "box", x0: cx - 0.15, x1: cx + 0.15, y0: cy - NET_HALF - 0.15, y1: cy - NET_HALF + 0.15, z0: COURT_TOP, z1: 1.15, tone: "white" },
  { kind: "box", x0: cx - 0.12, x1: cx + 0.12, y0: cy - NET_HALF, y1: cy + NET_HALF, z0: 1.02, z1: 1.12, tone: "white" },
  { kind: "box", x0: cx - 0.15, x1: cx + 0.15, y0: cy + NET_HALF - 0.15, y1: cy + NET_HALF + 0.15, z0: COURT_TOP, z1: 1.15, tone: "white" },
];

/** A court's furniture on its front side: the umpire's chair by the net and the players' two benches. */
const courtSide = (cx: number, cy: number): Prop[] => [
  { kind: "box", x0: cx - 3.4, x1: cx - 1.2, y0: cy + 7.4, y1: cy + 8, z0: COURT_TOP, z1: 0.85, tone: "teal" },
  { kind: "box", x0: cx - 0.4, x1: cx + 0.4, y0: cy + NET_HALF + 0.6, y1: cy + NET_HALF + 1.4, z0: COURT_TOP, z1: 2.3, tone: "deep" },
  { kind: "box", x0: cx - 0.5, x1: cx + 0.5, y0: cy + NET_HALF + 0.5, y1: cy + NET_HALF + 1.5, z0: 2.3, z1: 2.5, tone: "white" },
  { kind: "box", x0: cx + 1.2, x1: cx + 3.4, y0: cy + 7.4, y1: cy + 8, z0: COURT_TOP, z1: 0.85, tone: "teal" },
];

const CENTRE_COURT = { x: 43, y: 39 };
const OUTER_COURT = { x: 43, y: 65 };
/** The grandstands' three tiers: their outer edges and tops, highest at the back. Two rows of seats each. */
const TIERS = [
  { from: 0, to: 3, z: 1.2 },
  { from: 3, to: 6, z: 2.2 },
  { from: 6, to: 9, z: 3.2 },
];
const CLUB_GATE: GateSize = { post: 1, height: 4.5, top: 5.4 };
const FOOD_TABLES = [16, 20].flatMap((x) => [56, 60, 64, 68, 72, 76].map((y): [number, number] => [x, y]));
/** The food stalls: where each starts along the food court's back (y), its awning's stripes and its queue's rhythm. */
const STALLS: { y: number; tones: [Tone, Tone] }[] = [
  { y: 54, tones: ["red", "white"] },
  { y: 59, tones: ["yellow", "white"] },
  { y: 64, tones: ["teal", "white"] },
  { y: 69, tones: ["red", "white"] },
];
const STALL = { x0: 7, x1: 10, depth: 3, height: 2.6 };

export const TENNIS: Scene = {
  event: "Amateur tennis open · 1,200 a day · Rio",
  beats: {
    brief: "Brief from the club's agent",
    build: "Bash is booking 26 suppliers",
    tick: "Checked by Marina · Guardian",
    confirmed: "Confirmed",
  },
  agents: ["suppliers"],
  guardian: "Marina",
  tick: { x: CENTRE_COURT.x, y: CENTRE_COURT.y },
  floor: 90,
  pieces: [
    {
      name: "club grounds",
      shapes: [
        { kind: "box", x0: 5, x1: 60, y0: 5, y1: 82, z1: FLOOR_TOP, tone: "grass", material: "grass" },
        { kind: "box", x0: 4.5, x1: 5, y0: 5, y1: 82, z1: 2.4 },
        { kind: "box", x0: 5, x1: 60, y0: 4.5, y1: 5, z1: 2.4 },
      ],
      props: [
        // Paved walks: from the clubhouse, between the courts, and the food court's plaza out to the front gate.
        ...[
          { x0: 6, x1: 16, y0: 30, y1: 48 },
          { x0: 22, x1: 60, y0: 48, y1: 56 },
          { x0: 6, x1: 23, y0: 48, y1: 82 },
        ].map((p): Prop => ({ kind: "box", ...p, z0: FLOOR_TOP, z1: FLOOR_TOP + 0.03, tone: "stone", material: "paving" })),
        // Banners on the back walls, then a row of trees in front of them.
        ...[22, 30, 38, 46, 54].map((x, i): Prop => ({ kind: "banner", plane: "y", at: 5, from: x, to: x + 4, z0: 0.5, z1: 2.1, tone: i % 2 ? "blue" : "red" })),
        ...[34, 40].map((y, i): Prop => ({ kind: "banner", plane: "x", at: 5, from: y, to: y + 4, z0: 0.5, z1: 2.1, tone: i % 2 ? "red" : "blue" })),
        ...[19, 26, 34, 42, 50, 57].map((x): Prop => ({ kind: "tree", x, y: 9, r: 2.3, h: 3.2 })),
      ],
    },
    {
      name: "clubhouse",
      shapes: [
        // Left of the back corner: on a phone the caption sits just above that corner.
        { kind: "box", x0: 6, x1: 16, y0: 8, y1: 24, z0: FLOOR_TOP, z1: 6.5 },
        { kind: "box", x0: 5.5, x1: 16.5, y0: 7.5, y1: 24.5, z0: 6.5, z1: 7, tone: "deep" },
        { kind: "box", x0: 6, x1: 13, y0: 24.5, y1: 30, z0: FLOOR_TOP, z1: 3.5 },
      ],
      props: [
        { kind: "windows", plane: "x", at: 16, from: 9, to: 23, z0: 1.3, z1: 2.7, count: 6 },
        { kind: "windows", plane: "x", at: 16, from: 9, to: 23, z0: 3.9, z1: 5.3, count: 6 },
        { kind: "windows", plane: "y", at: 30, from: 7, to: 12, z0: 1.2, z1: 2.6, count: 2 },
        { kind: "banner", plane: "x", at: 13, from: 25.2, to: 29.3, z0: 2.8, z1: 3.4, tone: "red" },
        ...[10, 16, 22].map((y, i): Prop => ({ kind: "flag", x: 15.4, y, h: 10.2, tone: (["red", "yellow", "teal"] as Tone[])[i] })),
        // The terrace in front: two tables under parasols.
        ...[9, 13.5].flatMap((x, i): Prop[] => [
          { kind: "drum", x, y: 34, r: 0.75, h: 0.75, z0: FLOOR_TOP, tone: "white" },
          { kind: "parasol", x, y: 34, r: 1.5, z: 2.4, tones: i ? ["yellow", "white"] : ["red", "white"] },
        ]),
      ],
    },
    {
      name: "court lines",
      shapes: [...court(CENTRE_COURT.x, CENTRE_COURT.y), ...court(OUTER_COURT.x, OUTER_COURT.y)],
      props: [
        // Courtside boards behind the centre court's far baseline and along its back.
        { kind: "banner", plane: "y", at: CENTRE_COURT.y - 8.6, from: 30, to: 56, z0: COURT_TOP, z1: 1.1, tone: "deep" },
        ...courtSide(CENTRE_COURT.x, CENTRE_COURT.y),
        ...courtSide(OUTER_COURT.x, OUTER_COURT.y),
      ],
    },
    {
      name: "net",
      shapes: [net(CENTRE_COURT.x, CENTRE_COURT.y), net(OUTER_COURT.x, OUTER_COURT.y)],
      props: [...netDress(CENTRE_COURT.x, CENTRE_COURT.y), ...netDress(OUTER_COURT.x, OUTER_COURT.y)],
    },
    {
      name: "grandstands",
      shapes: [
        // Behind the centre court (rising toward the back) and at its left end (rising toward the left).
        ...[...TIERS].reverse().map((t): Shape => ({ kind: "box", x0: 28, x1: 58, y0: 29 - t.to, y1: 29 - t.from, z0: FLOOR_TOP, z1: t.z, tone: "concrete", material: "seats-x" })),
        ...[...TIERS].reverse().map((t): Shape => ({ kind: "box", x0: 26 - t.to, x1: 26 - t.from, y0: 31, y1: 47, z0: FLOOR_TOP, z1: t.z, tone: "concrete", material: "seats-y" })),
      ],
      props: [
        // The scoreboard on the back stand's top tier, and banners along the front of both stands.
        { kind: "board", plane: "y", at: 20.6, from: 50, to: 56, z0: 3.2, z1: 6 },
        { kind: "banner", plane: "y", at: 29, from: 29, to: 57, z0: FLOOR_TOP, z1: 1.2, tone: "red" },
        { kind: "banner", plane: "x", at: 26, from: 32, to: 46, z0: FLOOR_TOP, z1: 1.2, tone: "red" },
      ],
    },
    {
      name: "food court",
      shapes: [
        ...STALLS.map((s): Shape => ({ kind: "box", x0: STALL.x0, x1: STALL.x1, y0: s.y, y1: s.y + STALL.depth, z0: FLOOR_TOP, z1: STALL.height, tone: "white" })),
        ...backToFront(FOOD_TABLES.map(([x, y]): Shape => ({ kind: "drum", x, y, r: 0.9, h: 0.75, z0: FLOOR_TOP, tone: "white" }))),
      ],
      props: [
        // Each stall: its counter, a striped awning over it and a menu board on top.
        ...STALLS.flatMap((s): Prop[] => [
          { kind: "box", x0: STALL.x1, x1: STALL.x1 + 0.4, y0: s.y + 0.2, y1: s.y + STALL.depth - 0.2, z0: FLOOR_TOP, z1: 1.1, tone: "wood" },
          { kind: "awning", plane: "x", at: STALL.x1, from: s.y, to: s.y + STALL.depth, z: 2.5, out: 1.6, drop: 0.55, stripes: 6, tones: s.tones },
          { kind: "board", plane: "x", at: STALL.x1 - 0.2, from: s.y + 0.4, to: s.y + STALL.depth - 0.4, z0: STALL.height, z1: STALL.height + 1 },
        ]),
        // Parasols over every other table.
        ...FOOD_TABLES.filter((_, i) => i % 2 === 0)
          .sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
          .map(([x, y], i): Prop => ({ kind: "parasol", x, y, r: 1.5, z: 2.4, tones: i % 2 ? ["yellow", "white"] : ["red", "white"] })),
      ],
    },
    {
      name: "gates",
      shapes: [...gate("x", 60, 49, 55, CLUB_GATE, "red"), ...gate("y", 82, 10, 17, CLUB_GATE, "red")],
      props: [
        { kind: "flag", x: 60, y: 49.5, h: 7.5, tone: "yellow" },
        { kind: "flag", x: 60, y: 54.5, h: 7.5, tone: "yellow" },
        { kind: "flag", x: 10.5, y: 82, h: 7.5, tone: "yellow" },
        { kind: "flag", x: 16.5, y: 82, h: 7.5, tone: "yellow" },
      ],
    },
  ],
  brief: { x0: 35, x1: 52, y0: 33.5, y1: 44.5 },
  crowd: {
    count: 420,
    radius: 0.42,
    gates: [
      { x: 13.5, y: 82, dx: 0, dy: 1 },
      { x: 60, y: 52, dx: 1, dy: 0 },
    ],
    areas: [
      // Spectators on the tiers (they follow the ball), the food court, the walk between the courts, the outer
      // court's side. Nobody crosses a court: the back tiers' crowd walks up the right-hand wall, the left tiers'
      // along the walk.
      ...TIERS.map((t) => ({ x0: 29, x1: 57, y0: 29 - t.to + 0.6, y1: 29 - t.from - 0.6, z: t.z, share: 0.13, gate: 1, via: [[59.4, 29.5]] as [number, number][], watch: "x" as const })),
      ...TIERS.map((t) => ({ x0: 26 - t.to + 0.6, x1: 26 - t.from - 0.6, y0: 32, y1: 46, z: t.z, share: 0.08, gate: 1, via: [[24, 52]] as [number, number][], watch: "y" as const })),
      { x0: 15, x1: 22.5, y0: 53, y1: 80, share: 0.2, gate: 0 },
      { x0: 27, x1: 59, y0: 49, y1: 55.5, share: 0.1, gate: 1 },
      { x0: 27, x1: 59, y0: 74.5, y1: 81, share: 0.07, gate: 0 },
    ],
    keepClear: FOOD_TABLES.map(([x, y]) => ({ x, y, r: 1.3 })),
  },
  moment: {
    rally: { x: CENTRE_COURT.x, y: CENTRE_COURT.y, z: COURT_TOP },
    // A line at each stall's counter, out toward the tables; each moves on its own beat.
    queues: STALLS.map((s, i) => ({ x: STALL.x1 + 1, y: s.y + STALL.depth / 2, dx: 1, dy: 0, length: 4, every: 2.6 + (i % 2) * 0.5, offset: i * 0.9 })),
  },
};

/*
 * Scene 4: the promoter's convention, on a 200 m floor. The main stage at the back with its audience, the
 * exhibitor hall's booths on the right, the artist alley's stalls on the left, two food courts at the front
 * and three gates.
 */

const EXPO_GATE: GateSize = { post: 2, height: 9, top: 11 };
const BOOTH_COLUMNS = [50, 66, 82, 98, 114];
const BOOTH_ROWS = [72, 86, 100, 114];
const BOOTH_TONES: Tone[] = ["white", "blue", "white", "pink", "white", "gold"];
const booths: Shape[] = BOOTH_ROWS.flatMap((y, row) =>
  BOOTH_COLUMNS.map((x, col): Shape => ({ kind: "box", x0: x, x1: x + 12, y0: y, y1: y + 8, z0: FLOOR_TOP, z1: 3.2, tone: BOOTH_TONES[(row + col * 2) % BOOTH_TONES.length] })),
);

const STALL_COLUMNS = [16, 22, 28, 34];
const stalls: Shape[] = backToFront(
  STALL_COLUMNS.flatMap((x, i) =>
    [
      [40, 80],
      [86, 126],
    ].map(([y0, y1]): Shape => ({ kind: "box", x0: x, x1: x + 2, y0, y1, z0: FLOOR_TOP, z1: 2.4, tone: i % 2 ? "white" : "pink" })),
  ),
);

const LEFT_TABLES = [26, 32, 38].flatMap((x) => [144, 151, 158, 165, 172].map((y): [number, number] => [x, y]));
const RIGHT_TABLES = [104, 111, 118, 125].flatMap((x) => [152, 159, 166].map((y): [number, number] => [x, y]));
const tablesAt = (spots: [number, number][]) => spots.map(([x, y]): Shape => ({ kind: "drum", x, y, r: 1.8, h: 1, z0: FLOOR_TOP }));

export const CONVENTION: Scene = {
  event: "Convention · 10,000 a day · São Paulo",
  beats: {
    brief: "Brief from the promoter's agent",
    build: "Bash is booking 212 suppliers",
    tick: "Checked by the Enterprise team · Guardian",
    confirmed: "Confirmed",
  },
  agents: ["suppliers"],
  guardian: "Enterprise team",
  tick: { x: 75, y: 47 },
  floor: 200,
  pieces: [
    {
      name: "expo floor",
      shapes: [
        { kind: "box", x0: 10, x1: 134, y0: 10, y1: 181, z1: FLOOR_TOP, tone: "floor" },
        { kind: "box", x0: 9, x1: 10, y0: 10, y1: 181, z1: 10 },
        { kind: "box", x0: 10, x1: 134, y0: 9, y1: 10, z1: 10 },
      ],
    },
    {
      name: "main stage",
      shapes: [
        { kind: "box", x0: 45, x1: 105, y0: 12, y1: 26, z0: FLOOR_TOP, z1: 2.5, tone: "deep" },
        { kind: "box", x0: 52, x1: 98, y0: 12.5, y1: 14, z0: 2.5, z1: 17, tone: "night" },
      ],
    },
    { name: "exhibitor hall", shapes: booths },
    { name: "artist alley", shapes: stalls },
    {
      name: "food courts",
      shapes: [
        ...[142, 152, 162].map((y, i): Shape => ({ kind: "box", x0: 14, x1: 20, y0: y, y1: y + 7, z0: FLOOR_TOP, z1: 3.4, tone: i % 2 ? "pink" : "gold" })),
        ...backToFront(tablesAt(LEFT_TABLES)),
        ...backToFront(tablesAt(RIGHT_TABLES)),
        ...[100, 110, 120].map((x, i): Shape => ({ kind: "box", x0: x, x1: x + 8, y0: 171, y1: 177, z0: FLOOR_TOP, z1: 3.4, tone: i % 2 ? "gold" : "pink" })),
      ],
    },
    { name: "gates", shapes: [...gate("x", 134, 136, 156, EXPO_GATE), ...gate("y", 181, 18, 34, EXPO_GATE), ...gate("y", 181, 60, 84, EXPO_GATE)] },
  ],
  brief: { x0: 56, x1: 93, y0: 34, y1: 59 },
  crowd: {
    count: 900,
    radius: 0.85,
    gates: [
      { x: 26, y: 181, dx: 0, dy: 1 },
      { x: 72, y: 181, dx: 0, dy: 1 },
      { x: 134, y: 146, dx: 1, dy: 0 },
    ],
    areas: [
      // The main stage's audience, the exhibitor hall's aisles, the artist alley's aisles, the food courts, the way in.
      { x0: 47, x1: 103, y0: 30, y1: 64, share: 0.3 },
      ...BOOTH_ROWS.map((y) => ({ x0: 49, x1: 127, y0: y + 9, y1: y + 13, share: 0.06 })),
      ...STALL_COLUMNS.slice(0, 3).map((x) => ({ x0: x + 2.6, x1: x + 5.4, y0: 40, y1: 126, share: 0.05 })),
      { x0: 22, x1: 44, y0: 140, y1: 178, share: 0.12 },
      { x0: 100, x1: 128, y0: 148, y1: 169, share: 0.09 },
      { x0: 48, x1: 96, y0: 138, y1: 179, share: 0.1 },
    ],
    keepClear: [...LEFT_TABLES, ...RIGHT_TABLES].map(([x, y]) => ({ x, y, r: 2.6 })),
  },
};

/** The scenes in the order the loop plays them; each is a bigger floor than the last (the camera pulls back). */
export const SCENES: Scene[] = [FESTA, WEDDING, TENNIS, CONVENTION];
