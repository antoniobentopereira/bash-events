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
  | "hedge"
  | "clay"
  | "red"
  | "yellow"
  | "teal"
  | "stone"
  | "wood"
  | "grass"
  | "concrete"
  | "carpet"
  | "expo"
  | "slate";

/**
 * A pattern drawn in code over a shape's top face (Hero 2.0), in metres on the floor (materials.tsx): mown grass,
 * brushed clay, paving, rows of seats running along x or y, a parquet of boards along x, a patterned carpet, an
 * expo hall's big floor tiles.
 */
export type Material = "grass" | "clay" | "paving" | "seats-x" | "seats-y" | "parquet" | "carpet" | "tiles";

export type Shape =
  | { kind: "box"; x0: number; x1: number; y0: number; y1: number; z0?: number; z1: number; tone?: Tone; material?: Material }
  | { kind: "drum"; x: number; y: number; r: number; h: number; z0?: number; tone?: Tone; material?: Material };

/** The flowers' colours (hero-world.css has a `.hw-bloom-*` class for each). */
export type FlowerTone = "pink" | "white" | "red";

/** The upright plane x = `at` (facing +x) or y = `at` (facing +y). */
export type Plane = { plane: "x" | "y"; at: number };

/** An upright panel on a plane, from `from` to `to` along it and `z0` to `z1` up it. */
type Panel = Plane & { from: number; to: number; z0: number; z1: number };

/**
 * What only the finished scene shows (Hero 2.0): the swarm builds the pieces' shapes, the props come with the
 * solid. Listed back to front, drawn over the piece's own shapes.
 * - `box` / `drum`: a plain volume (a counter, the net's tape, a stretch of paving);
 * - `awning`: a striped canopy sloping down `drop` metres from `z` at the stall's face (`at`) out to `out` metres in front;
 * - `board`: a menu board or sign, night blue with lines of light text; `screen`: a lit LED screen (the stage's);
 * - `banner`: a coloured banner with a light stripe; `windows`: a row of lit windows;
 * - `parasol`: a striped sunshade on a pole; `tree`: a trunk and a round crown; `flag`: a flag on a pole;
 * - `bloom`: a cluster of flowers centred `z` metres up, `r` metres across, in its tones;
 * - `string`: a string of lights hanging from `from` to `to` (floor points with heights), sagging `sag` metres.
 */
export type Prop =
  | Shape
  | (Plane & { kind: "awning"; from: number; to: number; z: number; out: number; drop: number; stripes: number; tones: [Tone, Tone] })
  | (Panel & { kind: "board" })
  | (Panel & { kind: "screen" })
  | (Panel & { kind: "banner"; tone: Tone })
  | (Panel & { kind: "windows"; count: number })
  | { kind: "parasol"; x: number; y: number; r: number; z: number; tones: [Tone, Tone] }
  | { kind: "tree"; x: number; y: number; r: number; h: number }
  | { kind: "flag"; x: number; y: number; h: number; tone: Tone }
  | { kind: "bloom"; x: number; y: number; z: number; r: number; tones: FlowerTone[] }
  | { kind: "string"; from: [number, number, number]; to: [number, number, number]; sag: number; bulbs: number };

/** One thing the swarm builds: drawn in wireframe first, then solid (with its props). Shapes are listed back to front. */
export type Piece = { name: string; shapes: Shape[]; props?: Prop[] };

/**
 * A rally (the tennis open's moment): two player dots with micro rackets trade shots across a court whose long
 * side runs along x, centred on `x`, `y`; the ball arcs and bounces; spectators who `watch` follow it.
 */
export type Rally = { x: number; y: number; z: number };

/**
 * A queue: `length` dots stand in line from the counter at `x`, `y` out along `dx`, `dy` (a unit step on the
 * floor), `gap` metres apart (0.95 when left out; a big floor's bigger dots need more); every `every` seconds the
 * front one is served and walks off and the line steps up. `offset` staggers queues so they don't move together.
 */
export type Queue = { x: number; y: number; dx: number; dy: number; length: number; every: number; offset: number; gap?: number };

/**
 * A stream of people walking between two parts of the floor (the convention's halls): `count` dots spread along
 * the `path` (floor points, metres) walk it at `speed` metres a second within a lane `width` metres wide, fading
 * in where it starts and out where it ends, then setting off again from the start. `seed` places them.
 */
export type Flow = { path: [number, number][]; count: number; speed: number; width: number; seed: number };

/** A moving head's beam colour (draw.ts reads it from the design tokens). */
export type BeamColour = "pink" | "yellow" | "blue";

/**
 * Moving-head lights (the festa's rig, the convention's stage): each head hangs at `x`, `y`, `z` and sweeps its
 * beam over `sweep` (a floor area at height `floor`), each on its own path, leaving a pool of light `pool` metres
 * in radius where it lands (1.3 when left out); from `focus.at` seconds into the moment every beam swings onto the
 * `focus` point and stays there.
 */
export type Lights = {
  heads: { x: number; y: number; z: number; colour: BeamColour }[];
  sweep: { x0: number; x1: number; y0: number; y1: number };
  floor: number;
  pool?: number;
  focus?: { x: number; y: number; z: number; at: number };
};

/**
 * The cake moment (the festa): the birthday girl's dot, there on the dance floor from the start at `from`, walks
 * to `to` in front of the cake just before `at` seconds into the moment; at `at` the sparklers on the cake's top
 * (`x`, `y`, `z`) light.
 */
export type Cake = { x: number; y: number; z: number; from: [number, number]; to: [number, number]; at: number };

/**
 * An aisle walk (the wedding): two dots side by side, `gap` metres apart across the aisle, walk from `from` to `to`
 * between `start` and `start + walk` seconds into the moment; the seated guests turn toward them.
 */
export type Aisle = { from: [number, number]; to: [number, number]; z: number; gap: number; start: number; walk: number };

/**
 * The scene's signature moment (Hero 2.0): plays on the canvas from the crowd beat to the clear, over the crowd
 * dots and the props. Each part is optional, so a scene picks the ones it needs (the other scenes add theirs).
 */
export type Moment = {
  rally?: Rally;
  queues?: Queue[];
  lights?: Lights;
  cake?: Cake;
  aisle?: Aisle;
  flows?: Flow[];
  /**
   * The streams' and queues' people drawn as larger paper dots ringed in night blue, not in the crowd's colours, so
   * they read against a big crowd at a big floor's scale (the convention, critique F22).
   */
  bright?: boolean;
};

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
   * beside the court, along y for one at its end, which sees the ball move across its view. `aisle`: they turn
   * toward the couple walking the aisle (the wedding's seated rows).
   */
  watch?: "x" | "y" | "aisle";
  /**
   * Exact places for its dots (chairs), in metres, instead of random spots in the area: one dot per spot (phones,
   * drawing fewer dots, take every other one).
   */
  spots?: [number, number][];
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

/** Shapes (boxes or drums) sorted back to front (by x + y), so overlapping volumes paint in the right order. */
const backToFront = <T extends Shape>(shapes: T[]) =>
  [...shapes].sort((a, b) => {
    const depth = (s: Shape) => (s.kind === "box" ? s.x0 + s.y0 : s.x + s.y);
    return depth(a) - depth(b);
  });

/** A string of lights in scallops: from `from` to `to` (floor points with their height), hung at `every` metres. */
function scallops(from: [number, number, number], to: [number, number, number], spans: number, sag: number, bulbs: number): Prop[] {
  return Array.from({ length: spans }, (_, i) => {
    const at = (k: number) => from.map((v, j) => v + ((to[j] - v) * k) / spans) as [number, number, number];
    return { kind: "string", from: at(i), to: at(i + 1), sag, bulbs };
  });
}

/*
 * Scene 1: Ana's festa de 15. A hall 26 by 22 m on a 32 m floor; the front stays open to the view.
 * Hero 2.0 (ticket 63): a plum carpet, a parquet dance floor under a truss of three moving heads, white
 * tablecloths with flowers in gold vases, the DJ booth with its speakers and a sign, a three-tier cake, the bar's
 * lit shelves, string lights along the walls and from the truss. Its moment: the dots dance under the sweeping
 * beams; Sofia walks to the cake, every beam swings onto it and the sparklers light.
 */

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
/** The moving heads along the truss: their centres along x, and their beams' colours. */
const HEADS: { x: number; colour: BeamColour }[] = [
  { x: 12.8, colour: "pink" },
  { x: 15.5, colour: "yellow" },
  { x: 18.2, colour: "blue" },
];
/** The cake: its place, and the top of its top tier (the sparklers stand there). */
const CAKE = { x: 7, y: 4.8, top: 2.35 };
/** Where the moving heads hang: under the truss, along its middle. */
const HEAD = { y: 6.9, z: TRUSS - 0.9 };
const STOOLS = [11, 12.6, 14.2, 15.8, 17.4];
/** The dance floor's top. */
const DANCE_TOP = 0.35;
/** The cake moment, in seconds into the festa's moment: the beams swing onto the cake and the sparklers light. */
const CAKE_AT = 3.9;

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
        { kind: "box", x0: 3, x1: 29, y0: 3, y1: 25, z1: 0.25, tone: "carpet", material: "carpet" },
        { kind: "box", x0: 2.7, x1: 3, y0: 3, y1: 25, z1: 3.4 },
        { kind: "box", x0: 3, x1: 29, y0: 2.7, y1: 3, z1: 3.4 },
      ],
      props: [
        // Drapes along the walls, then string lights scalloped along their tops.
        ...[21.5, 25].map((x): Prop => ({ kind: "banner", plane: "y", at: 3, from: x, to: x + 2.6, z0: 0.6, z1: 3.2, tone: "pink" })),
        ...[5, 21].map((y): Prop => ({ kind: "banner", plane: "x", at: 3, from: y, to: y + 2.6, z0: 0.6, z1: 3.2, tone: "pink" })),
        ...scallops([3.6, 3.15, 3.25], [28.6, 3.15, 3.25], 6, 0.45, 9),
        ...scallops([3.15, 3.6, 3.25], [3.15, 24.6, 3.25], 5, 0.45, 9),
      ],
    },
    {
      name: "dance floor",
      shapes: [{ kind: "box", x0: 11, x1: 20, y0: 7, y1: 14.5, z0: 0.25, z1: DANCE_TOP, tone: "wood", material: "parquet" }],
    },
    {
      name: "DJ stage",
      shapes: [
        { kind: "box", x0: 11.5, x1: 19.5, y0: 3, y1: 5.6, z0: 0.25, z1: 1.1, tone: "deep" },
        { kind: "box", x0: 14, x1: 17, y0: 3.6, y1: 4.8, z0: 1.1, z1: 2.1, tone: "night" },
      ],
      props: [
        // The sign on the wall behind, the speakers either side, the booth's lit front and its decks.
        { kind: "board", plane: "y", at: 3, from: 13.6, to: 17.4, z0: 2.3, z1: 3.3 },
        ...[12, 18.2].flatMap((x): Prop[] => [
          { kind: "box", x0: x, x1: x + 1.1, y0: 3.4, y1: 4.5, z0: 1.1, z1: 2.9, tone: "night" },
          { kind: "drum", x: x + 0.55, y: 4.5, r: 0.3, h: 0.05, z0: 1.6, tone: "deep" },
        ]),
        { kind: "banner", plane: "y", at: 4.8, from: 14.2, to: 16.8, z0: 1.3, z1: 1.9, tone: "red" },
        { kind: "box", x0: 14.4, x1: 16.6, y0: 3.8, y1: 4.5, z0: 2.1, z1: 2.2, tone: "deep" },
      ],
    },
    {
      name: "round tables",
      shapes: tables,
      // A white tablecloth each: the table is the cloth's skirt, its top overhangs a little. Flowers in a gold
      // vase in the middle.
      props: tables.flatMap((t): Prop[] =>
        t.kind === "drum"
          ? [
              { kind: "drum", x: t.x, y: t.y, r: t.r + 0.12, h: 0.1, z0: 0.92, tone: "white" },
              { kind: "drum", x: t.x, y: t.y, r: 0.1, h: 0.3, z0: 1, tone: "gold" },
              { kind: "bloom", x: t.x, y: t.y, z: 1.45, r: 0.45, tones: ["pink", "red", "white"] },
            ]
          : [],
      ),
    },
    {
      name: "bar",
      shapes: [{ kind: "box", x0: 3, x1: 4.8, y0: 10, y1: 18, z0: 0.25, z1: 1.4, tone: "gold" }],
      props: [
        // Lit shelves on the wall behind, the counter's top, stools in front.
        { kind: "windows", plane: "x", at: 3, from: 10.2, to: 17.8, z0: 1.7, z1: 2.6, count: 4 },
        { kind: "box", x0: 3, x1: 5, y0: 9.9, y1: 18.1, z0: 1.4, z1: 1.5, tone: "wood" },
        ...STOOLS.map((y): Prop => ({ kind: "drum", x: 5.6, y, r: 0.25, h: 0.75, z0: 0.25, tone: "night" })),
      ],
    },
    {
      name: "cake table",
      shapes: [
        { kind: "drum", x: CAKE.x, y: CAKE.y, r: 1.1, h: 0.8, z0: 0.25 },
        { kind: "drum", x: CAKE.x, y: CAKE.y, r: 0.6, h: 0.6, z0: 1.05, tone: "pink" },
      ],
      // Two more tiers, and flowers on the table at the cake's foot.
      props: [
        { kind: "bloom", x: CAKE.x - 0.7, y: CAKE.y + 0.3, z: 1.15, r: 0.4, tones: ["pink", "white"] },
        { kind: "drum", x: CAKE.x, y: CAKE.y, r: 0.42, h: 0.4, z0: 1.65, tone: "white" },
        { kind: "drum", x: CAKE.x, y: CAKE.y, r: 0.26, h: CAKE.top - 2.05, z0: 2.05, tone: "pink" },
        { kind: "bloom", x: CAKE.x + 0.6, y: CAKE.y + 0.4, z: 1.15, r: 0.4, tones: ["red", "pink"] },
      ],
    },
    {
      name: "light rig",
      shapes: [
        { kind: "box", x0: 10.6, x1: 10.9, y0: 6.6, y1: 6.9, z0: 0.25, z1: TRUSS },
        { kind: "box", x0: 20.1, x1: 20.4, y0: 6.6, y1: 6.9, z0: 0.25, z1: TRUSS },
        { kind: "box", x0: 10.6, x1: 20.4, y0: 6.6, y1: 6.9, z0: TRUSS - 0.3, z1: TRUSS },
        ...HEADS.map((h): Shape => ({ kind: "box", x0: h.x - 0.3, x1: h.x + 0.3, y0: HEAD.y - 0.3, y1: HEAD.y + 0.3, z0: HEAD.z, z1: TRUSS - 0.3, tone: "night" })),
      ],
      props: [
        // String lights from the truss's ends out to the hall's front corners.
        ...scallops([10.75, 6.9, TRUSS - 0.1], [3.4, 24.6, 3.3], 3, 0.5, 8),
        ...scallops([20.25, 6.9, TRUSS - 0.1], [28.6, 3.4, 3.3], 2, 0.4, 7),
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
    keepClear: [...TABLE_SPOTS.map(([x, y]) => ({ x, y, r: 1.6 })), { x: CAKE.x, y: CAKE.y, r: 1.6 }, ...STOOLS.map((y) => ({ x: 5.6, y, r: 0.6 }))],
  },
  moment: {
    lights: {
      heads: HEADS.map((h) => ({ x: h.x, y: HEAD.y, z: HEAD.z, colour: h.colour })),
      sweep: { x0: 11.8, x1: 19.2, y0: 8, y1: 13.8 },
      floor: DANCE_TOP,
      // On the cake table's top, so the pools ring the cake rather than wash over it.
      focus: { x: CAKE.x + 0.3, y: CAKE.y + 0.3, z: 1.05, at: CAKE_AT },
    },
    cake: { x: CAKE.x, y: CAKE.y, z: CAKE.top, from: [15.5, 10.8], to: [8.25, 6.05], at: CAKE_AT },
  },
};

/*
 * Scene 2: Clara and Rafael's wedding in a garden, on a 40 m floor. The ceremony on the left (the arch against
 * the hedge, an aisle, rows of chairs facing it), the marquee at the back, long tables in front of it, the bar by
 * the front gate. Kept inside the part of the floor the hero shows (the world bleeds past the right and bottom).
 * Hero 2.0 (ticket 63): mown grass, trees along the hedges, a flower arch, a blush aisle runner lined with
 * flowers, the white marquee with string lights under its edges, the long tables dressed with gold runners and flowers, string
 * lights on posts over them. Its moment: the guests sit on the chairs; the couple walks the aisle to the arch
 * while the seated rows turn to follow them.
 */

const CHAIR_ROWS = [8, 9.6, 11.2, 12.8, 14.4, 16];
const CHAIR_SEATS = [16.6, 17.6, 18.6, 22.8, 23.8, 24.8];
/** A ceremony chair's side, and its seat's height, in metres. */
const CHAIR = { side: 0.55, seat: 0.7 };
const AISLE_Y = 21;

const chairs: Shape[] = CHAIR_ROWS.flatMap((x) => CHAIR_SEATS.map((y) => [x, y]))
  .sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
  .map(([x, y]): Shape => ({ kind: "box", x0: x, x1: x + CHAIR.side, y0: y, y1: y + CHAIR.side, z0: 0.2, z1: CHAIR.seat }));

/** The seat in the middle of each ceremony chair on one side of the aisle (before it, or after it). */
const seats = (side: "before" | "after") =>
  CHAIR_ROWS.flatMap((x) => CHAIR_SEATS.filter((y) => (side === "before" ? y < AISLE_Y : y > AISLE_Y)).map((y): [number, number] => [x + CHAIR.side / 2, y + CHAIR.side / 2]));

const LONG_TABLES = [19.5, 23.5, 27.5];
const TABLE_ENDS = { x0: 19.5, x1: 29.5 };
/** Where the posts for the string lights over the long tables stand (each string runs along x between two). */
const LIGHT_POSTS = { x0: 18.6, x1: 30.6, ys: [18.4, 22.4, 26.4, 30.4], h: 4 };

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
        { kind: "box", x0: 3, x1: 32, y0: 3, y1: 34, z1: 0.2, tone: "grass", material: "grass" },
        { kind: "box", x0: 2.3, x1: 3, y0: 3, y1: 34, z1: 1.3, tone: "hedge" },
        { kind: "box", x0: 3, x1: 32, y0: 2.3, y1: 3, z1: 1.3, tone: "hedge" },
      ],
      props: [
        ...[
          [6, 5.5],
          [10, 5.5],
          [30, 5.5],
          [5, 12],
          [4.8, 27.5],
        ].map(([x, y]): Prop => ({ kind: "tree", x, y, r: 1.6, h: 2.6 })),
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
      props: [
        // Flowers over the arch and up its posts, then along both sides of the runner, one at each row's end.
        ...[19.3, 20.1, 20.9, 21.7, 22.5].map((y, i): Prop => ({ kind: "bloom", x: 4.8, y, z: 3.75 + (i % 2) * 0.15, r: 0.6, tones: ["pink", "white", "red"] })),
        ...[19.4, 22.6].flatMap((y): Prop[] => [1.1, 2.2].map((z) => ({ kind: "bloom", x: 4.8, y, z, r: 0.45, tones: ["white", "pink"] }))),
        ...CHAIR_ROWS.flatMap((x): Prop[] =>
          [20.1, 21.9].map((y) => ({ kind: "bloom", x: x + 0.3, y, z: 0.45, r: 0.3, tones: ["white", "pink"] })),
        ),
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
      props: [
        // String lights along the marquee's front and right edges, just under its rim.
        ...scallops([TENT.x0, TENT.y1 + 0.2, TENT.pole - 0.1], [TENT.x1, TENT.y1 + 0.2, TENT.pole - 0.1], 4, 0.45, 8),
        ...scallops([TENT.x1 + 0.2, TENT.y0, TENT.pole - 0.1], [TENT.x1 + 0.2, TENT.y1, TENT.pole - 0.1], 3, 0.45, 8),
      ],
    },
    {
      name: "long tables",
      shapes: LONG_TABLES.map((y): Shape => ({ kind: "box", ...TABLE_ENDS, y0: y, y1: y + 1.1, z0: 0.2, z1: 0.95 })),
      props: [
        // A gold runner and flowers down each table, then the posts and the strings of lights over them.
        ...LONG_TABLES.flatMap((y): Prop[] => [
          { kind: "box", ...TABLE_ENDS, y0: y + 0.35, y1: y + 0.75, z0: 0.95, z1: 0.97, tone: "gold" },
          ...[21, 24.5, 28].map((x): Prop => ({ kind: "bloom", x, y: y + 0.55, z: 1.15, r: 0.4, tones: ["white", "pink", "red"] })),
        ]),
        ...LIGHT_POSTS.ys.flatMap((y): Prop[] =>
          [LIGHT_POSTS.x0, LIGHT_POSTS.x1].map((x) => ({ kind: "box", x0: x - 0.08, x1: x + 0.08, y0: y - 0.08, y1: y + 0.08, z0: 0.2, z1: LIGHT_POSTS.h, tone: "wood" })),
        ),
        ...LIGHT_POSTS.ys.flatMap((y) => scallops([LIGHT_POSTS.x0, y, LIGHT_POSTS.h - 0.1], [LIGHT_POSTS.x1, y, LIGHT_POSTS.h - 0.1], 2, 0.6, 9)),
      ],
    },
    {
      name: "bar",
      shapes: [{ kind: "box", x0: 5, x1: 12, y0: 29.5, y1: 31.2, z0: 0.2, z1: 1.35, tone: "gold" }],
      props: [
        { kind: "box", x0: 4.9, x1: 12.1, y0: 29.4, y1: 31.3, z0: 1.35, z1: 1.45, tone: "wood" },
        { kind: "bloom", x: 6, y: 30.3, z: 1.6, r: 0.4, tones: ["pink", "white"] },
      ],
    },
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
      // The guests on the ceremony's chairs, either side of the aisle (one dot per chair; they turn toward the
      // couple), then the rest around the long tables and by the bar.
      { x0: 8, x1: 16.6, y0: 16.6, y1: 19.2, share: 0, z: CHAIR.seat, spots: seats("before"), watch: "aisle" },
      { x0: 8, x1: 16.6, y0: 22.8, y1: 25.4, share: 0, z: CHAIR.seat, spots: seats("after"), watch: "aisle" },
      { x0: 18, x1: 31, y0: 17, y1: 31.5, share: 0.5 },
      { x0: 12.5, x1: 18, y0: 26.5, y1: 33.5, share: 0.26 },
    ],
    keepClear: [
      ...LONG_TABLES.flatMap((y) =>
        Array.from({ length: 9 }, (_, i) => ({ x: TABLE_ENDS.x0 + 0.5 + (i * (TABLE_ENDS.x1 - TABLE_ENDS.x0 - 1)) / 8, y: y + 0.55, r: 1.05 })),
      ),
      ...LIGHT_POSTS.ys.flatMap((y) => [LIGHT_POSTS.x0, LIGHT_POSTS.x1].map((x) => ({ x, y, r: 0.5 }))),
    ],
  },
  moment: {
    aisle: { from: [17.6, AISLE_Y], to: [6.4, AISLE_Y], z: 0.24, gap: 0.7, start: 1.7, walk: 3.4 },
  },
};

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
 * exhibitor hall's booths on the right, the artist alley's tables on the left, two food courts at the front
 * and three gates.
 * Hero 2.0 (ticket 64): a tiled expo floor with a darker floor in front of the stage, the stage's LED screen and
 * speaker stacks under a truss of five moving heads, booths as coloured platforms with back walls, counters and
 * header signs, artist alley's tables with a standee behind each artist, kiosks with striped awnings and menu
 * boards, banners on the walls and under the gates. Its moment: the stage lights sweep the audience, streams of
 * people flow between the halls, and a long queue waits at one artist's table.
 */

const EXPO_GATE: GateSize = { post: 2, height: 9, top: 11 };
const BOOTH_COLUMNS = [50, 66, 82, 98, 114];
const BOOTH_ROWS = [72, 86, 100, 114];
const BOOTH = { w: 12, d: 8, wall: 0.4, height: 3.6 };
const BOOTH_TONES: Tone[] = ["blue", "red", "teal", "yellow", "pink", "gold"];
const boothSpots = BOOTH_ROWS.flatMap((y, row) => BOOTH_COLUMNS.map((x, col) => ({ x, y, tone: BOOTH_TONES[(row + col * 2) % BOOTH_TONES.length] })));

/** Artist alley: a long table per column and range, the artists behind them (at x), their visitors in the aisle beyond. */
const ALLEY_COLUMNS = [16, 22, 28, 34];
const ALLEY_RANGES: [number, number][] = [
  [40, 80],
  [86, 126],
];
const ALLEY_TABLE = { w: 2, top: 1 };
/** The artist with the queue: their table's column, and where along it they sit. */
const STAR = { x: 28, y: 58 };

/** The stage: its deck, the screen wall at the back, and the truss of moving heads in front. */
const STAGE_DECK = { x0: 45, x1: 105, y0: 12, y1: 26, top: 2.5 };
const CONV_TRUSS = { y: 27, z: 16, x0: 43, x1: 107 };
const CONV_HEADS: { x: number; colour: BeamColour }[] = [
  { x: 55, colour: "pink" },
  { x: 65, colour: "yellow" },
  { x: 75, colour: "blue" },
  { x: 85, colour: "yellow" },
  { x: 95, colour: "pink" },
];
/** The audience's floor in front of the stage (the beams sweep it). */
const AUDIENCE = { x0: 47, x1: 103, y0: 29, y1: 65 };

const LEFT_TABLES = [26, 32, 38].flatMap((x) => [144, 151, 158, 165, 172].map((y): [number, number] => [x, y]));
const RIGHT_TABLES = [104, 111, 118, 125].flatMap((x) => [152, 159, 166].map((y): [number, number] => [x, y]));
const tablesAt = (spots: [number, number][]) => spots.map(([x, y]): Shape => ({ kind: "drum", x, y, r: 1.8, h: 1, z0: FLOOR_TOP }));
/** The kiosks: three down the left food court (facing +x), three across the back of the right one (facing +y). */
const LEFT_KIOSKS = [142, 152, 162];
const RIGHT_KIOSKS = [100, 110, 120];
const KIOSK = { depth: 6, length: 7, height: 3.4 };
const KIOSK_TONES: [Tone, Tone][] = [
  ["red", "white"],
  ["yellow", "white"],
  ["teal", "white"],
];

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
        { kind: "box", x0: 10, x1: 134, y0: 10, y1: 181, z1: FLOOR_TOP, tone: "expo", material: "tiles" },
        { kind: "box", x0: 9, x1: 10, y0: 10, y1: 181, z1: 10 },
        { kind: "box", x0: 10, x1: 134, y0: 9, y1: 10, z1: 10 },
      ],
      props: [
        // Banners hanging on both back walls, clear of the stage.
        ...[14, 28, 110, 122].map((x, i): Prop => ({ kind: "banner", plane: "y", at: 10, from: x, to: x + 8, z0: 2.5, z1: 9, tone: i % 2 ? "blue" : "red" })),
        ...[30, 54, 90, 114, 146, 166].map((y, i): Prop => ({ kind: "banner", plane: "x", at: 10, from: y, to: y + 8, z0: 2.5, z1: 9, tone: (["red", "yellow", "blue"] as Tone[])[i % 3] })),
        // The audience's darker floor, in front of the stage.
        { kind: "box", ...AUDIENCE, z0: FLOOR_TOP, z1: FLOOR_TOP + 0.03, tone: "slate" },
      ],
    },
    {
      name: "main stage",
      shapes: [
        { kind: "box", x0: STAGE_DECK.x0, x1: STAGE_DECK.x1, y0: STAGE_DECK.y0, y1: STAGE_DECK.y1, z0: FLOOR_TOP, z1: STAGE_DECK.top, tone: "deep" },
        { kind: "box", x0: 52, x1: 98, y0: 12.5, y1: 14, z0: STAGE_DECK.top, z1: 17, tone: "night" },
      ],
      props: [
        // The LED screen on the wall's face, then the speaker stacks either side and a red lip along the deck.
        { kind: "screen", plane: "y", at: 14, from: 54, to: 96, z0: 4, z1: 15.8 },
        ...[46, 100].map((x): Prop => ({ kind: "box", x0: x, x1: x + 4, y0: 14, y1: 18, z0: STAGE_DECK.top, z1: 10, tone: "night" })),
        { kind: "banner", plane: "y", at: STAGE_DECK.y1, from: STAGE_DECK.x0, to: STAGE_DECK.x1, z0: FLOOR_TOP, z1: STAGE_DECK.top, tone: "red" },
      ],
    },
    {
      name: "light rig",
      shapes: [
        { kind: "box", x0: CONV_TRUSS.x0, x1: CONV_TRUSS.x0 + 1.4, y0: CONV_TRUSS.y - 0.7, y1: CONV_TRUSS.y + 0.7, z0: FLOOR_TOP, z1: CONV_TRUSS.z },
        { kind: "box", x0: CONV_TRUSS.x1 - 1.4, x1: CONV_TRUSS.x1, y0: CONV_TRUSS.y - 0.7, y1: CONV_TRUSS.y + 0.7, z0: FLOOR_TOP, z1: CONV_TRUSS.z },
        { kind: "box", x0: CONV_TRUSS.x0, x1: CONV_TRUSS.x1, y0: CONV_TRUSS.y - 0.7, y1: CONV_TRUSS.y + 0.7, z0: CONV_TRUSS.z - 1.2, z1: CONV_TRUSS.z },
        ...CONV_HEADS.map((h): Shape => ({ kind: "box", x0: h.x - 1, x1: h.x + 1, y0: CONV_TRUSS.y - 1, y1: CONV_TRUSS.y + 1, z0: CONV_TRUSS.z - 3, z1: CONV_TRUSS.z - 1.2, tone: "night" })),
      ],
    },
    {
      name: "exhibitor hall",
      // Each booth: its carpet in the exhibitor's colour, a white back wall and side wall.
      shapes: boothSpots.flatMap(({ x, y, tone }): Shape[] => [
        { kind: "box", x0: x, x1: x + BOOTH.w, y0: y, y1: y + BOOTH.d, z0: FLOOR_TOP, z1: FLOOR_TOP + 0.3, tone },
        { kind: "box", x0: x, x1: x + BOOTH.w, y0: y, y1: y + BOOTH.wall, z0: FLOOR_TOP, z1: BOOTH.height },
        { kind: "box", x0: x, x1: x + BOOTH.wall, y0: y + BOOTH.wall, y1: y + BOOTH.d, z0: FLOOR_TOP, z1: BOOTH.height },
      ]),
      // A header sign over the back wall, a screen on it, and a counter at the front.
      props: boothSpots.flatMap(({ x, y, tone }): Prop[] => [
        { kind: "banner", plane: "y", at: y + BOOTH.wall, from: x + 1, to: x + BOOTH.w - 1, z0: BOOTH.height + 0.2, z1: BOOTH.height + 2, tone },
        { kind: "board", plane: "y", at: y + BOOTH.wall, from: x + 4, to: x + 9, z0: 1.2, z1: 3 },
        { kind: "box", x0: x + 7, x1: x + 11, y0: y + 5.6, y1: y + 7, z0: FLOOR_TOP + 0.3, z1: 1.4, tone: "white" },
      ]),
    },
    {
      name: "artist alley",
      shapes: backToFront(
        ALLEY_COLUMNS.flatMap((x, i) =>
          ALLEY_RANGES.map(([y0, y1]): Shape => ({ kind: "box", x0: x, x1: x + ALLEY_TABLE.w, y0, y1, z0: FLOOR_TOP, z1: ALLEY_TABLE.top, tone: i % 2 ? "white" : "pink" })),
        ),
      ),
      // A standee behind each artist, every 5 m along the tables, and a taller yellow one for the artist with the queue.
      props: [
        ...ALLEY_COLUMNS.flatMap((x, i) =>
          ALLEY_RANGES.flatMap(([y0, y1]) =>
            Array.from({ length: (y1 - y0) / 5 }, (_, k) => y0 + 1 + k * 5)
              .filter((y) => x !== STAR.x || Math.abs(y + 1.5 - STAR.y) > 3)
              .map((y, k): Prop => ({ kind: "banner", plane: "x", at: x, from: y, to: y + 3, z0: ALLEY_TABLE.top, z1: 3.6, tone: (["blue", "red", "teal", "gold"] as Tone[])[(i + k) % 4] })),
          ),
        ),
        { kind: "banner", plane: "x", at: STAR.x, from: STAR.y - 2.5, to: STAR.y + 2.5, z0: ALLEY_TABLE.top, z1: 6, tone: "yellow" },
      ],
    },
    {
      name: "food courts",
      shapes: [
        ...LEFT_KIOSKS.map((y, i): Shape => ({ kind: "box", x0: 14, x1: 14 + KIOSK.depth, y0: y, y1: y + KIOSK.length, z0: FLOOR_TOP, z1: KIOSK.height, tone: i % 2 ? "pink" : "gold" })),
        ...RIGHT_KIOSKS.map((x, i): Shape => ({ kind: "box", x0: x, x1: x + KIOSK.length + 1, y0: 139, y1: 139 + KIOSK.depth, z0: FLOOR_TOP, z1: KIOSK.height, tone: i % 2 ? "gold" : "pink" })),
        ...backToFront(tablesAt(LEFT_TABLES)),
        ...backToFront(tablesAt(RIGHT_TABLES)),
      ],
      props: [
        // Each kiosk: a striped awning over its counter and a menu board on top.
        ...LEFT_KIOSKS.flatMap((y, i): Prop[] => [
          { kind: "awning", plane: "x", at: 14 + KIOSK.depth, from: y, to: y + KIOSK.length, z: KIOSK.height - 0.2, out: 2.6, drop: 0.9, stripes: 6, tones: KIOSK_TONES[i] },
          { kind: "board", plane: "x", at: 14 + KIOSK.depth - 0.3, from: y + 0.8, to: y + KIOSK.length - 0.8, z0: KIOSK.height, z1: KIOSK.height + 2.2 },
        ]),
        ...RIGHT_KIOSKS.flatMap((x, i): Prop[] => [
          { kind: "awning", plane: "y", at: 139 + KIOSK.depth, from: x, to: x + KIOSK.length + 1, z: KIOSK.height - 0.2, out: 2.6, drop: 0.9, stripes: 6, tones: KIOSK_TONES[(i + 1) % 3] },
          { kind: "board", plane: "y", at: 139 + KIOSK.depth - 0.3, from: x + 0.8, to: x + KIOSK.length + 0.2, z0: KIOSK.height, z1: KIOSK.height + 2.2 },
        ]),
      ],
    },
    {
      name: "gates",
      shapes: [...gate("x", 134, 136, 156, EXPO_GATE), ...gate("y", 181, 18, 34, EXPO_GATE), ...gate("y", 181, 60, 84, EXPO_GATE)],
      // A red banner under each lintel, then flags on the pylons.
      props: [
        { kind: "banner", plane: "x", at: 135, from: 138, to: 154, z0: 7, z1: 9, tone: "red" },
        { kind: "banner", plane: "y", at: 182, from: 20, to: 32, z0: 7, z1: 9, tone: "red" },
        { kind: "banner", plane: "y", at: 182, from: 62, to: 82, z0: 7, z1: 9, tone: "red" },
        ...[
          [134, 137],
          [134, 155],
          [19, 181],
          [33, 181],
          [61, 181],
          [83, 181],
        ].map(([x, y]): Prop => ({ kind: "flag", x, y, h: 15, tone: "yellow" })),
      ],
    },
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
      // The main stage's audience, the exhibitor hall's aisles, the artist alley's first aisle (the stream up the
      // second and the queue in the third keep theirs), the food courts, the way in. Fewer stand in the aisles and the way in than in stage 7: the
      // moment's streams walk there.
      { ...AUDIENCE, x0: AUDIENCE.x0 + 1, x1: AUDIENCE.x1 - 1, y0: AUDIENCE.y0 + 1, share: 0.34 },
      ...BOOTH_ROWS.map((y) => ({ x0: 49, x1: 127, y0: y + 9, y1: y + 13, share: 0.04 })),
      ...ALLEY_COLUMNS.slice(0, 1).map((x) => ({ x0: x + 2.6, x1: x + 5.4, y0: 40, y1: 126, share: 0.08 })),
      { x0: 22, x1: 44, y0: 140, y1: 178, share: 0.12 },
      { x0: 100, x1: 128, y0: 150, y1: 169, share: 0.09 },
      { x0: 48, x1: 96, y0: 138, y1: 179, share: 0.06 },
    ],
    keepClear: [...LEFT_TABLES, ...RIGHT_TABLES].map(([x, y]) => ({ x, y, r: 2.6 })),
  },
  moment: {
    lights: {
      heads: CONV_HEADS.map((h) => ({ x: h.x, y: CONV_TRUSS.y, z: CONV_TRUSS.z - 3, colour: h.colour })),
      sweep: { x0: AUDIENCE.x0 + 4, x1: AUDIENCE.x1 - 4, y0: AUDIENCE.y0 + 4, y1: AUDIENCE.y1 - 4 },
      floor: FLOOR_TOP,
      pool: 7,
    },
    // Streams between the halls, in single file along the aisles (bright, so they read against the crowd, F22): in
    // from the front gate up to the stage; from the stage down to the right food court; up artist alley to the
    // stage; across the exhibitor hall to artist alley and the left food court; through the hall's back aisle and
    // out of the side gate.
    flows: [
      { path: [[72, 186], [72, 130], [80, 125], [80, 64]], count: 30, speed: 5, width: 0.8, seed: 1 },
      { path: [[96, 64], [96, 148], [100, 156]], count: 22, speed: 5, width: 0.8, seed: 2 },
      { path: [[30, 142], [26, 130], [26, 40], [36, 34], [48, 40]], count: 26, speed: 5, width: 0.8, seed: 3 },
      { path: [[126, 83], [44, 83], [44, 130], [34, 140]], count: 30, speed: 5, width: 0.8, seed: 4 },
      { path: [[44, 70], [44, 111], [130.5, 111], [131, 140], [140, 146]], count: 30, speed: 5, width: 0.8, seed: 5 },
    ],
    // The queue at the artist's table: down the aisle toward the front, stepping up as each visitor gets a signature.
    queues: [{ x: STAR.x + ALLEY_TABLE.w + 1.2, y: STAR.y, dx: 0, dy: 1, length: 12, every: 2.2, offset: 0, gap: 2.2 }],
    bright: true,
  },
};

/** The scenes in the order the loop plays them; each is a bigger floor than the last (the camera pulls back). */
export const SCENES: Scene[] = [FESTA, WEDDING, TENNIS, CONVENTION];
