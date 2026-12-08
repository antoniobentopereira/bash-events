import type { Queue, Rally } from "./scene";

/*
 * The signature moments' motion (Hero 2.0, stage 8), as pure functions of time so the canvas can paint any
 * instant and the timeline's pause stops them: the tennis rally (the ball's arc and bounce, the players moving to
 * meet it, their swings) and the queues at the food stalls. Floor coordinates in metres, as in scene.ts.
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
  return Array.from({ length: queue.length + 1 }, (_, k) => {
    const id = whole + k;
    if (k === 0) {
      // Served: out toward the tables, stepping aside past the line, and gone.
      const [ahead, aside] = [2.4 * step, 1.3 * step];
      return { x: x + dx * ahead + dy * aside, y: y + dy * ahead + dx * aside, opacity: 1 - step, id };
    }
    const at = (k - step) * QUEUE_GAP;
    return { x: x + dx * at, y: y + dy * at, opacity: k === queue.length ? step : 1, id };
  });
}
