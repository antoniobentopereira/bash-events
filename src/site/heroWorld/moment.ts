import type { Aisle, Cake, Flow, Lights, Queue, Rally } from "./scene";

/*
 * The signature moments' motion (Hero 2.0, stage 8), as pure functions of time so the canvas can paint any
 * instant and the timeline's pause stops them: the tennis rally (the ball's arc and bounce, the players moving to
 * meet it, their swings) and the queues at the food stalls; the festa's moving heads and its cake moment; the
 * wedding's walk down the aisle; the convention's crowds flowing between its halls. Floor coordinates in metres,
 * as in scene.ts.
 */

/**
 * The rally's shape: players stand `baseline` metres either side of the net, reach `spread` metres up or down the
 * court for a shot, and hit with the racket `reach` metres to their +y side at `hitZ`; a shot takes `shot` s, the
 * ball bouncing `bounceAt` of the way through it, `depth` of the way across the court, after arcs of `arc` and
 * `arcAfter` metres.
 */
export const RALLY = { baseline: 12.6, spread: 3, reach: 0.9, hitZ: 1, shot: 1.05, bounceAt: 0.66, depth: 0.78, arc: 2, arcAfter: 0.8 };

type Xy = [number, number];

/** A steady pseudo-random number from -1 to 1 for shot `k`, so the rally places its shots the same way every visit. */
function noise(k: number) {
  const n = Math.sin(k * 12.9898 + 1.7) * 43758.5453;
  return (n - Math.floor(n)) * 2 - 1;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};

/** Which player hits shot `k` (0 at the court's -x end, 1 at its +x end), and where they stand for it. */
const hitter = (k: number) => ((k % 2) + 2) % 2;
const playerX = (rally: Rally, j: number) => rally.x + (j === 0 ? -RALLY.baseline : RALLY.baseline);
const hitY = (rally: Rally, k: number) => rally.y + RALLY.spread * noise(k);

/** Where the ball is struck on shot `k`: at the hitter's racket. */
export function strikePoint(rally: Rally, k: number): Xy {
  return [playerX(rally, hitter(k)), hitY(rally, k) + RALLY.reach];
}

/** Where shot `k` bounces, on the receiver's side of the net. */
export function bouncePoint(rally: Rally, k: number): Xy {
  const [a, b] = [strikePoint(rally, k), strikePoint(rally, k + 1)];
  return [lerp(a[0], b[0], RALLY.depth), lerp(a[1], b[1], RALLY.depth)];
}

export type RallyFrame = {
  /** The ball on the floor plan, and its height above the court. */
  ball: { x: number; y: number; z: number };
  /** Each player's spot and racket angle (radians from their +y side, positive toward the net). */
  players: { x: number; y: number; racket: number }[];
};

/** The racket's angle `s` seconds after (or before, when negative) its player's nearest hit: wind up, swing, recover. */
function racketAngle(s: number) {
  const deg = Math.PI / 180;
  if (s < -0.6 || s > 0.5) return -20 * deg;
  if (s < -0.25) return lerp(-20, -40, smooth((s + 0.6) / 0.35)) * deg;
  if (s < 0.1) return lerp(-40, 60, smooth((s + 0.25) / 0.35)) * deg;
  return lerp(60, -20, smooth((s - 0.1) / 0.4)) * deg;
}

/** The rally `t` seconds after it starts (from 0; earlier times show its first instant). */
export function rallyAt(rally: Rally, t: number): RallyFrame {
  const time = Math.max(0, t) / RALLY.shot;
  const k = Math.floor(time);
  const u = time - k;
  const [from, to, bounce] = [strikePoint(rally, k), strikePoint(rally, k + 1), bouncePoint(rally, k)];
  let ball: RallyFrame["ball"];
  if (u < RALLY.bounceAt) {
    const s = u / RALLY.bounceAt;
    ball = { x: lerp(from[0], bounce[0], s), y: lerp(from[1], bounce[1], s), z: lerp(RALLY.hitZ, 0, s) + 4 * RALLY.arc * s * (1 - s) };
  } else {
    const s = (u - RALLY.bounceAt) / (1 - RALLY.bounceAt);
    ball = { x: lerp(bounce[0], to[0], s), y: lerp(bounce[1], to[1], s), z: lerp(0, RALLY.hitZ, s) + 4 * RALLY.arcAfter * s * (1 - s) };
  }

  const players = [0, 1].map((j) => {
    // The player's last hit (or the one they would have made before the rally began) and the next, two shots on:
    // they move across between the two, arriving in good time.
    const last = k - hitter(k - j);
    const since = time - last;
    const y = lerp(hitY(rally, last), hitY(rally, last + 2), smooth((since - 0.25) / 1.5));
    const nearest = since < 1 ? last : last + 2;
    return { x: playerX(rally, j), y, racket: racketAngle((time - nearest) * RALLY.shot) };
  });
  return { ball, players };
}

/** How far apart people stand in a queue, in metres. */
const QUEUE_GAP = 0.95;

export type QueueDot = { x: number; y: number; opacity: number; id: number };

/**
 * A queue `t` seconds into the moment: its people, front first. Each beat the front one is served and walks off
 * to the side, fading, while the rest step up and a new one joins at the back. `id` follows a person along the
 * line (for their colour).
 */
export function queueAt(queue: Queue, t: number): QueueDot[] {
  const beat = (Math.max(0, t) + queue.offset) / queue.every;
  const whole = Math.floor(beat);
  // The line stands still for most of the beat, then steps up.
  const step = smooth((beat - whole - 0.55) / 0.45);
  const { x, y, dx, dy } = queue;
  const gap = queue.gap ?? QUEUE_GAP;
  // The served one's walk off grows with the spacing, so a big floor's queue still reads.
  const walkScale = gap / QUEUE_GAP;
  return Array.from({ length: queue.length + 1 }, (_, k) => {
    const id = whole + k;
    if (k === 0) {
      // Served: out toward the tables, stepping aside past the line, and gone.
      const [ahead, aside] = [2.4 * walkScale * step, 1.3 * walkScale * step];
      return { x: x + dx * ahead + dy * aside, y: y + dy * ahead + dx * aside, opacity: 1 - step, id };
    }
    const at = (k - step) * gap;
    return { x: x + dx * at, y: y + dy * at, opacity: k === queue.length ? step : 1, id };
  });
}

/** How long the moving heads take to swing onto their focus, in seconds. */
const FOCUS_SWING = 0.7;

/**
 * Where moving head `i`'s beam lands `t` seconds into the moment: sweeping its own figure over the area (each head
 * at its own pace and phase, so the beams cross), then, from the focus's time, swung onto the focus point.
 */
export function beamTarget(lights: Lights, i: number, t: number): { x: number; y: number; z: number } {
  const { x0, x1, y0, y1 } = lights.sweep;
  const [cx, cy, ax, ay] = [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2];
  const pace = 0.9 + 0.25 * i;
  const phase = i * 2.1;
  const sweep = { x: cx + ax * Math.sin(t * pace + phase), y: cy + ay * Math.sin(t * pace * 1.6 + phase * 1.3), z: lights.floor };
  const focus = lights.focus;
  if (!focus) return sweep;
  const s = smooth((t - focus.at - i * 0.08) / FOCUS_SWING);
  return { x: lerp(sweep.x, focus.x, s), y: lerp(sweep.y, focus.y, s), z: lerp(sweep.z, focus.z, s) };
}

/** The birthday girl's walk to the cake: it starts this long before the sparklers and takes this long. */
const CAKE_WALK = { lead: 1.5, walk: 1.2 };

export type CakeFrame = {
  /** The birthday girl's dot, and whether she is dancing (until she sets off for the cake). */
  girl: { x: number; y: number; dancing: boolean };
  /** The sparklers: 0 before they light, then seconds since they lit. */
  lit: number;
};

/** The cake moment `t` seconds into the moment. */
export function cakeAt(cake: Cake, t: number): CakeFrame {
  const setOff = cake.at - CAKE_WALK.lead;
  const s = smooth((t - setOff) / CAKE_WALK.walk);
  return {
    girl: { x: lerp(cake.from[0], cake.to[0], s), y: lerp(cake.from[1], cake.to[1], s), dancing: t < setOff },
    lit: Math.max(0, t - cake.at),
  };
}

/** A sparkler's spark: where it is relative to the cake's top (metres), and how bright (0 to 1). */
export type Spark = { dx: number; dy: number; dz: number; bright: number };

/** How many sparks are in the air at once, and how long one lives (seconds). */
const SPARKS = { count: 26, life: 0.6 };

/** The sparks `lit` seconds after the sparklers lit: each flies out and up from the top and falls as it fades. */
export function sparksAt(lit: number): Spark[] {
  if (lit <= 0) return [];
  return Array.from({ length: SPARKS.count }, (_, k) => {
    // Each spark is reborn every `life` seconds, staggered; a new angle and speed each life.
    const born = (k / SPARKS.count) * SPARKS.life;
    if (lit < born) return { dx: 0, dy: 0, dz: 0, bright: 0 };
    const age = (lit - born) % SPARKS.life;
    const life = Math.floor((lit - born) / SPARKS.life);
    const angle = (noise(k * 7 + life) + 1) * Math.PI;
    const speed = 1.7 + 0.7 * noise(k * 3 + life * 5);
    return {
      dx: Math.cos(angle) * speed * age,
      dy: Math.sin(angle) * speed * age,
      dz: 2.4 * age - 4 * age * age,
      bright: 1 - age / SPARKS.life,
    };
  });
}

export type AisleFrame = {
  /** The two walkers, and how far down the aisle they are (0 to 1). */
  walkers: { x: number; y: number }[];
  progress: number;
  /** How ready the seated guests are to turn: 0 before the walk, 1 shortly after it starts (each turns as the couple near its row). */
  turn: number;
};

/** The walk down the aisle `t` seconds into the moment. */
export function aisleAt(aisle: Aisle, t: number): AisleFrame {
  const progress = smooth((t - aisle.start) / aisle.walk);
  const [x, y] = [lerp(aisle.from[0], aisle.to[0], progress), lerp(aisle.from[1], aisle.to[1], progress)];
  // Side by side across the aisle: perpendicular to the way they walk.
  const [dx, dy] = [aisle.to[0] - aisle.from[0], aisle.to[1] - aisle.from[1]];
  const len = Math.hypot(dx, dy) || 1;
  const [nx, ny] = [(-dy / len) * (aisle.gap / 2), (dx / len) * (aisle.gap / 2)];
  return {
    walkers: [
      { x: x + nx, y: y + ny },
      { x: x - nx, y: y - ny },
    ],
    progress,
    turn: smooth((t - aisle.start) / 0.8),
  };
}

export type FlowDot = { x: number; y: number; opacity: number; id: number };

/** How far from either end of a flow's path its walkers take to fade in or out, in metres. */
const FLOW_FADE = 4;
/** How far either side of a bend a walker eases from one leg's lane to the next's, in metres. */
const FLOW_BEND = 3;

/**
 * A flow `t` seconds into the moment: every walker on its path, each in its own lane across it (so the stream has
 * width) and a little off the even spacing (so it is not a column), fading at both ends. `id` gives its colour.
 */
export function flowAt(flow: Flow, t: number): FlowDot[] {
  const { path } = flow;
  const lengths = path.slice(1).map(([x, y], i) => Math.hypot(x - path[i][0], y - path[i][1]));
  const total = lengths.reduce((sum, n) => sum + n, 0);
  // Each leg's unit direction and its left-hand normal.
  const legs = lengths.map((len, i) => {
    const [dx, dy] = [(path[i + 1][0] - path[i][0]) / (len || 1), (path[i + 1][1] - path[i][1]) / (len || 1)];
    return { dx, dy, nx: -dy, ny: dx };
  });
  const spacing = total / flow.count;
  return Array.from({ length: flow.count }, (_, k) => {
    const jitter = 0.4 * noise(k * 5 + flow.seed * 17);
    const s = (((Math.max(0, t) * flow.speed + (k + jitter) * spacing) % total) + total) % total;
    // Which leg it is on, and how far along that leg.
    let i = 0;
    let left = s;
    while (i < lengths.length - 1 && left > lengths[i]) left -= lengths[i++];
    const leg = legs[i];
    let [nx, ny] = [leg.nx, leg.ny];
    // Near a bend the lane turns with the path, so a walker does not jump sideways at the corner.
    const next = legs[i + 1];
    const prev = legs[i - 1];
    if (next && lengths[i] - left < FLOW_BEND) {
      const w = 0.5 * (1 - (lengths[i] - left) / FLOW_BEND);
      [nx, ny] = [lerp(nx, next.nx, w), lerp(ny, next.ny, w)];
    } else if (prev && left < FLOW_BEND) {
      const w = 0.5 * (1 - left / FLOW_BEND);
      [nx, ny] = [lerp(nx, prev.nx, w), lerp(ny, prev.ny, w)];
    }
    const norm = Math.hypot(nx, ny) || 1;
    const lane = (noise(k * 13 + flow.seed) * flow.width) / 2 / norm;
    return {
      x: path[i][0] + leg.dx * left + nx * lane,
      y: path[i][1] + leg.dy * left + ny * lane,
      opacity: Math.min(1, s / FLOW_FADE, (total - s) / FLOW_FADE),
      id: k,
    };
  });
}
