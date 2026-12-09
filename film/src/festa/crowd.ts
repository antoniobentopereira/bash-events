/*
 * Ana's guests (option A: stylised figures, matte and faceless). Where each of them is and how they move is a pure
 * function of time, so any frame can be rendered on its own: guests walk in through the gates, chat in small
 * groups, queue at the bar, dance on the beat, and turn to the cake when the sparklers light. Floor coordinates
 * are the Hero world's (metres: x along the hall's back wall, y along the bar's wall); layout.ts fills the spec
 * from the festa's own layout.
 */
import { clamp, drift, easeInOut, lerp } from "../motion.ts";

export type Rect = { x0: number; x1: number; y0: number; y1: number };
export type Spot = { x: number; y: number };

export type CrowdSpec = {
  count: number;
  seed: number;
  /** The dance floor, and the share of the guests on it. */
  dance: Rect;
  danceShare: number;
  /** Where the rest stand and chat, in groups of three to five. */
  mingle: Rect[];
  /** Tables, the cake, the stools: nobody's spot is within `r` metres of these. */
  keepClear: (Spot & { r: number })[];
  /** Where guests walk in from (just outside the hall). */
  gates: [number, number][];
  /**
   * The bar's line: `length` guests, the front one at `x`, `y` and the rest back along (`dx`, `dy`), `gap` metres
   * apart. Every `every` seconds the front one is served and walks back beside the line to its end.
   */
  queue: Spot & { dx: number; dy: number; length: number; gap: number; every: number };
  /** `count` guests still walking in, arriving between `from` and `to` seconds. */
  arrivals: { from: number; to: number; count: number };
  /** People working (the bartenders): they stand at their spot, facing `facing`, and are not guests. */
  staff?: (Spot & { facing: number })[];
  /** The cake, and when its sparklers light (the room turns to it). */
  cake: Spot;
  cakeAt: number;
  /** The music's beat in seconds, and a time on the beat (dancers bob on it). */
  beat: number;
  beatZero: number;
};

export type Role = "dance" | "mingle" | "queue" | "arrive" | "staff";

export type Figure = {
  id: number;
  role: Role;
  /** Where they stand (for the queue: unused, the line places them). */
  home: Spot;
  /** Which way they face at home, in radians on the floor (0 along +x, π/2 along +y). */
  facing: number;
  /** Height in metres, and a tone index into the crowd's palette. */
  height: number;
  tone: number;
  /** A per-guest seed for the small differences (sway, gestures, how they dance). */
  seed: number;
  /** Dancers: their style (0 bob, 1 arms up, 2 sway) and how far behind the beat they move, in beats. */
  style: number;
  beatOffset: number;
  /** Arriving guests: their gate and when they step through it. Queue: their place in the line. */
  gate: number;
  arriveAt: number;
  slot: number;
  /** The one in a chatting group who talks with their hands. */
  talker: boolean;
};

/**
 * A guest's pose at one moment: where they are, which way they face, and the joint angles the rig turns
 * into a body (radians). `drop` lowers the hips (bent knees). `armRaise` lifts an arm out and up.
 */
export type Pose = Spot & {
  present: boolean;
  heading: number;
  drop: number;
  legSwing: number;
  kneeL: number;
  kneeR: number;
  armSwing: number;
  armRaiseL: number;
  armRaiseR: number;
  elbowL: number;
  elbowR: number;
  sway: number;
  lean: number;
  /** Seated (1) or standing (0): the thighs swing forward and the hips drop onto a seat. Standing when left out. */
  sit?: number;
  /** The head's turn from the body's heading, in radians (positive: the head turns to heading minus look). */
  look?: number;
  /** Both arms brought forward (radians at the shoulder), as in clapping or holding something. */
  reach?: number;
};

/** A small seeded random generator (mulberry32), so the crowd is the same in every render. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SPACING = 0.45;
const dist = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.y - b.y);
const inRect = (r: Rect, rand: () => number): Spot => ({ x: lerp(r.x0, r.x1, rand()), y: lerp(r.y0, r.y1, rand()) });

export function placeCrowd(spec: CrowdSpec): Figure[] {
  const rand = rng(spec.seed);
  const taken: Spot[] = [];
  const free = (p: Spot, rect?: Rect) =>
    (!rect || (p.x >= rect.x0 && p.x <= rect.x1 && p.y >= rect.y0 && p.y <= rect.y1)) &&
    spec.keepClear.every((c) => dist(p, c) >= c.r) &&
    taken.every((q) => dist(p, q) >= SPACING);
  /** A free spot in `rect`, or null after many tries (the area is full). */
  const spotIn = (rect: Rect): Spot | null => {
    for (let i = 0; i < 400; i++) {
      const p = inRect(rect, rand);
      if (free(p)) return p;
    }
    return null;
  };

  const figures: Figure[] = [];
  const add = (role: Role, home: Spot, facing: number, extra: Partial<Figure> = {}) => {
    taken.push(home);
    figures.push({
      id: figures.length,
      role,
      home,
      facing,
      height: lerp(1.55, 1.86, rand()),
      tone: Math.floor(rand() * 1000),
      seed: rand() * 100,
      style: Math.floor(rand() * 3),
      beatOffset: rand() * 0.15,
      gate: 0,
      arriveAt: -Infinity,
      slot: 0,
      talker: false,
      ...extra,
    });
  };

  const queueCount = spec.queue.length;
  const arriveCount = spec.arrivals.count;
  const danceCount = Math.round(spec.count * spec.danceShare);
  const mingleCount = spec.count - queueCount - arriveCount - danceCount;

  // The bar's line.
  for (let k = 0; k < queueCount; k++) add("queue", { x: spec.queue.x, y: spec.queue.y }, 0, { slot: k });
  // Keep the line itself clear of anyone else.
  const lineClear = Array.from({ length: queueCount }, (_, k) => ({
    x: spec.queue.x + spec.queue.dx * spec.queue.gap * k,
    y: spec.queue.y + spec.queue.dy * spec.queue.gap * k,
  }));
  taken.splice(0, taken.length, ...lineClear.flatMap((p) => [p, { x: p.x + SIDE * spec.queue.dy, y: p.y + SIDE * spec.queue.dx }]));

  // The dance floor: most face the DJ (toward the back wall, -y), a few turned to their friends.
  for (let i = 0; i < danceCount; i++) {
    const p = spotIn(spec.dance);
    if (!p) break;
    add("dance", p, -Math.PI / 2 + (rand() - 0.5) * 1.6);
  }

  // Chatting groups of three to five around a centre, each facing it; one talks with their hands.
  const areas = spec.mingle;
  let left = mingleCount + (danceCount - figures.filter((f) => f.role === "dance").length);
  for (let guard = 0; left > 0 && guard < 2000; guard++) {
    const area = areas[Math.floor(rand() * areas.length)];
    const centre = inRect(area, rand);
    const size = Math.min(left, 3 + Math.floor(rand() * 3));
    const turn = rand() * Math.PI * 2;
    const ring = 0.38 + size * 0.06;
    const members = Array.from({ length: size }, (_, k) => {
      const a = turn + (k / size) * Math.PI * 2 + (rand() - 0.5) * 0.4;
      return { x: centre.x + Math.cos(a) * ring, y: centre.y + Math.sin(a) * ring };
    });
    if (!members.every((m) => free(m, area))) continue;
    members.forEach((m, k) => add("mingle", m, Math.atan2(centre.y - m.y, centre.x - m.x), { talker: k === 0 }));
    left -= size;
  }

  // Guests still walking in: their spot is in a mingling area, reached in a straight line from a gate that
  // passes clear of the tables.
  for (let i = 0; i < arriveCount; i++) {
    const area = areas[i % areas.length];
    const gate = i % spec.gates.length;
    const [gx, gy] = spec.gates[gate];
    const clearWay = (p: Spot) => spec.keepClear.every((c) => toSegment(c, { x: gx, y: gy }, p) >= c.r - 0.5);
    let p = inRect(area, rand);
    for (let k = 0; k < 400 && !(free(p, area) && clearWay(p)); k++) p = inRect(area, rand);
    const arriveAt = lerp(spec.arrivals.from, spec.arrivals.to, i / Math.max(1, arriveCount - 1)) + (rand() - 0.5) * 0.4;
    add("arrive", p, rand() * Math.PI * 2, { gate, arriveAt });
  }
  for (const s of spec.staff ?? []) add("staff", { x: s.x, y: s.y }, s.facing, { talker: true });
  return figures;
}

/** The distance from `c` to the segment from `a` to `b`. */
function toSegment(c: Spot, a: Spot, b: Spot): number {
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const u = clamp(((c.x - a.x) * dx + (c.y - a.y) * dy) / (dx * dx + dy * dy || 1));
  return Math.hypot(a.x + dx * u - c.x, a.y + dy * u - c.y);
}

const WALK_SPEED = 1.25;
const STRIDE = 1.4;
/** How long the turn to the cake takes, and the most a guest waits before turning. */
const TURN = 0.8;
const TURN_DELAY = 0.6;

/** The bar's line: when in each interval the line steps up, and how far beside it the served guest walks back. */
const STEP_AT = 0.35;
const SIDE = -0.7;

export const angleLerp = (a: number, b: number, u: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * u;

export const still = (x: number, y: number, heading: number): Pose => ({
  x,
  y,
  heading,
  present: true,
  drop: 0,
  legSwing: 0,
  kneeL: 0,
  kneeR: 0,
  armSwing: 0,
  armRaiseL: 0,
  armRaiseR: 0,
  elbowL: 0.15,
  elbowR: 0.15,
  sway: 0,
  lean: 0,
});

/** The walk cycle at `walked` metres along the way. */
export function walking(p: Pose, walked: number): Pose {
  const ph = (walked / STRIDE) * Math.PI * 2;
  const s = Math.sin(ph);
  return {
    ...p,
    legSwing: 0.42 * s,
    kneeL: 0.55 * Math.max(0, Math.sin(ph + 0.6)),
    kneeR: 0.55 * Math.max(0, Math.sin(ph + Math.PI + 0.6)),
    armSwing: -0.38 * s,
    elbowL: 0.35,
    elbowR: 0.35,
    drop: 0.03 * Math.abs(Math.cos(ph)),
    lean: 0.06,
  };
}

/** Standing: weight shifting from foot to foot, a hand that talks now and then. */
function standing(f: Figure, p: Pose, t: number): Pose {
  const w = drift(t * 0.6, f.seed);
  const gesture = f.talker ? clamp(drift(t * 1.4, f.seed + 3) * 1.5 + 0.4) : 0;
  return {
    ...p,
    sway: 0.04 * w,
    kneeL: 0.08 * clamp(w),
    kneeR: 0.08 * clamp(-w),
    armSwing: -0.25 * gesture,
    elbowR: 0.15 + 1.1 * gesture + 0.2 * Math.sin(t * 5 + f.seed) * gesture,
    elbowL: 0.2,
    heading: p.heading + 0.25 * drift(t * 0.3, f.seed + 7),
  };
}

/** Dancing on the beat: knees bend between beats and straighten on it; arms by style. */
function dancing(f: Figure, p: Pose, t: number, spec: CrowdSpec): Pose {
  const b = (t - spec.beatZero) / spec.beat - f.beatOffset;
  const bob = 0.5 - 0.5 * Math.cos(b * Math.PI * 2); // 0 on the beat, 1 between
  const half = Math.sin(b * Math.PI); // a sway over two beats
  const pump = 0.5 - 0.5 * Math.cos(b * Math.PI * 2);
  const out: Pose = {
    ...p,
    drop: 0.07 * bob,
    kneeL: 0.32 * bob + 0.12 * Math.max(0, half),
    kneeR: 0.32 * bob + 0.12 * Math.max(0, -half),
    sway: 0.1 * half,
    lean: 0.05 * bob,
    heading: p.heading + 0.3 * drift(t * 0.5, f.seed),
  };
  if (f.style === 1) {
    // Both arms up, pumping on the beat.
    out.armRaiseL = 2.5 - 0.35 * pump;
    out.armRaiseR = 2.5 - 0.35 * pump;
    out.elbowL = 0.3 + 0.4 * pump;
    out.elbowR = 0.3 + 0.4 * pump;
  } else if (f.style === 2) {
    // Elbows bent, arms swinging with the hips.
    out.armSwing = 0.5 * half;
    out.elbowL = 1.3;
    out.elbowR = 1.3;
    out.armRaiseL = 0.25;
    out.armRaiseR = 0.25;
  } else {
    // One hand up on the beat now and then.
    const up = clamp(drift(t * 0.8, f.seed) * 2);
    out.armRaiseR = 2.3 * up - 0.2 * pump * up;
    out.elbowR = 0.4 + 0.9 * (1 - up);
    out.elbowL = 1.1;
    out.armSwing = 0.2 * half;
  }
  return out;
}

/** The bar's line: slots from the front (0) back; the served guest walks back beside it to the end. */
function queuing(f: Figure, t: number, spec: CrowdSpec): Pose {
  const q = spec.queue;
  const n = q.length;
  const cycle = n * q.every;
  const local = (((t + f.slot * q.every) % cycle) + cycle) % cycle;
  const step = Math.floor(local / q.every); // 0: at the back ... n - 2: at the front, n - 1: walking back
  const u = local / q.every - step;
  const at = (slot: number, side = 0) => ({
    x: q.x + q.dx * q.gap * slot + q.dy * side,
    y: q.y + q.dy * q.gap * slot + q.dx * side,
  });
  const towardBar = Math.atan2(-q.dy, -q.dx);
  if (step < n - 1) {
    const slot = n - 2 - step;
    // Step up early in each interval, once the served guest has stepped out of the line.
    const move = easeInOut(clamp((u * q.every - STEP_AT) / 0.8));
    const b = at(slot + 1 - move);
    const p = still(b.x, b.y, towardBar);
    return move > 0 && move < 1 ? walking(p, move * q.gap) : standing(f, p, t);
  }
  // Served: step out sideways, walk back beside the line, and join it one place behind its end.
  const s = u * q.every;
  const side = SIDE * Math.min(clamp(s / 0.4), clamp((q.every - s) / 0.4));
  const e = easeInOut(clamp((s - 0.2) / (q.every - 0.6)));
  const { x, y } = at(e * (n - 1), side);
  const turn = Math.min(clamp(s / 0.5), clamp((q.every - s) / 0.5));
  const heading = angleLerp(towardBar, towardBar + Math.PI, turn);
  return walking(still(x, y, heading), e * (n - 1) * q.gap + side);
}

export function pose(f: Figure, spec: CrowdSpec, t: number): Pose {
  if (f.role === "queue") return queuing(f, t, spec);

  let p = still(f.home.x, f.home.y, f.facing);
  if (f.role === "arrive") {
    if (t < f.arriveAt) return { ...p, present: false };
    const [gx, gy] = spec.gates[f.gate];
    const length = Math.hypot(f.home.x - gx, f.home.y - gy);
    const walked = (t - f.arriveAt) * WALK_SPEED;
    if (walked < length) {
      const u = walked / length;
      const heading = Math.atan2(f.home.y - gy, f.home.x - gx);
      return walking(still(lerp(gx, f.home.x, u), lerp(gy, f.home.y, u), heading), walked);
    }
    const settle = clamp((walked - length) / WALK_SPEED / 0.6);
    p = { ...p, heading: angleLerp(Math.atan2(f.home.y - gy, f.home.x - gx), f.facing, easeInOut(settle)) };
  }

  p = f.role === "dance" ? dancing(f, p, t, spec) : standing(f, p, t);

  // The cake: everyone turns to it, nearer ones first, and holds there (a little life left in the heading).
  const toCake = Math.atan2(spec.cake.y - p.y, spec.cake.x - p.x);
  const delay = clamp(dist(p, spec.cake) / 20) * TURN_DELAY;
  const turn = easeInOut(clamp((t - spec.cakeAt - delay) / TURN));
  if (turn > 0) p = { ...p, heading: angleLerp(p.heading, toCake + 0.12 * drift(t * 0.4, f.seed), turn) };
  return p;
}
