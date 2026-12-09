/*
 * The convention's audience at the main stage (option A: matte, faceless figures), standing shoulder to shoulder
 * and facing the stage, every pose a pure function of time: bobbing on the beat, swaying, a share of them with one
 * or both hands up, a few holding a phone up to film. And where the stage's moving heads point: one sweep across
 * the audience over clip C3's 3.5 s, the other way after it. Floor coordinates are the Hero world's (metres: x
 * along the hall's back wall, y toward the gates); the convention's layout (layout.ts) fills the spec.
 */
import { drift, lerp } from "../motion.ts";
import { rng, still, type Pose, type Rect, type Spot } from "../festa/crowd.ts";

export type AudienceSpec = {
  /** The audience floor, and the point everyone faces (the LED screen's middle). */
  rect: Rect;
  toward: Spot;
  /** The grid's spacing in metres (each place is jittered a little, and some left empty). */
  spacing: number;
  seed: number;
};

export type Hands = "down" | "one" | "both" | "phone";

export type Member = Spot & {
  /** Which way they face (radians on the floor), height in metres, a clothes index, a seed for their quirks. */
  facing: number;
  height: number;
  tone: number;
  seed: number;
  /** Hands down, one hand up, both up, or a phone held up to film. */
  hands: Hands;
};

/** The music's beat (seconds): the convention's headline set, 128 bpm. */
const BEAT = 60 / 128;

/**
 * Fill the audience floor: jittered rows (no two people closer than `spacing` less the jitter), fuller at the
 * front by the stage and thinning toward the back, with a few gaps everywhere.
 */
export function placeAudience(spec: AudienceSpec): Member[] {
  const rand = rng(spec.seed);
  const { rect, spacing } = spec;
  const jitter = spacing * 0.17;
  const out: Member[] = [];
  for (let y = rect.y0 + spacing / 2; y <= rect.y1 - spacing / 2; y += spacing) {
    // Each row starts at its own offset, so no lines of people run straight back through the crowd.
    const shift = rand() * spacing;
    for (let x = rect.x0 + spacing / 2 + shift; x <= rect.x1 - spacing / 2; x += spacing) {
      const back = (y - rect.y0) / (rect.y1 - rect.y0);
      const r = [rand(), rand(), rand(), rand(), rand(), rand(), rand()];
      if (r[0] < 0.06 + 0.22 * back * back) continue;
      const px = x + (r[1] * 2 - 1) * jitter;
      const py = y + (r[2] * 2 - 1) * jitter;
      const toStage = Math.atan2(spec.toward.y - py, spec.toward.x - px);
      out.push({
        x: px,
        y: py,
        facing: toStage + (r[3] * 2 - 1) * 0.3,
        height: lerp(1.55, 1.9, r[4]),
        tone: Math.floor(r[5] * 1000),
        seed: r[6] * 100,
        hands: r[6] < 0.12 ? "one" : r[6] < 0.2 ? "both" : r[6] < 0.24 ? "phone" : "down",
      });
    }
  }
  return out;
}

/** A member of the audience at `t` (seconds): bobbing on the beat, swaying, hands up as they are. */
export function audiencePose(m: Member, t: number): Pose {
  const phase = (t / BEAT + (m.seed % 1) * 0.3) * Math.PI * 2;
  const bob = Math.max(0, Math.sin(phase));
  const pump = Math.sin(phase);
  const p: Pose = {
    ...still(m.x, m.y, m.facing + 0.08 * drift(t * 0.4, m.seed)),
    drop: 0.035 * bob,
    kneeL: 0.12 * bob,
    kneeR: 0.12 * bob,
    sway: 0.05 * drift(t * 0.9, m.seed + 1),
    look: 0.15 * drift(t * 0.5, m.seed + 2),
    armRaiseL: 0.08,
    armRaiseR: 0.08,
  };
  if (m.hands === "one") {
    p.armRaiseR = 2.6 - 0.25 * pump;
    p.elbowR = 0.3;
  } else if (m.hands === "both") {
    p.armRaiseL = 2.55 - 0.3 * pump;
    p.armRaiseR = 2.55 - 0.3 * pump;
    p.elbowL = p.elbowR = 0.35;
  } else if (m.hands === "phone") {
    // A phone up to film: the arm forward and raised, the elbow bent toward the face.
    p.reach = 1.9;
    p.elbowR = 0.6;
  }
  return p;
}

/** The length of clip C3 (seconds): the beams sweep across the audience once in it. */
export const SWEEP_FOR = 3.5;

/**
 * Where moving head `i` (of five, left to right) points at `t`, on the floor `sweep`: all five swing across the
 * audience together, left to right over 0 to `SWEEP_FOR` seconds and back over the next, each a little apart
 * from its neighbours, drifting slowly toward and away from the stage.
 */
export function sweepTarget(i: number, t: number, sweep: Rect): [number, number] {
  const [cx, cy] = [(sweep.x0 + sweep.x1) / 2, (sweep.y0 + sweep.y1) / 2];
  const [hx, hy] = [(sweep.x1 - sweep.x0) / 2, (sweep.y1 - sweep.y0) / 2];
  const across = -Math.cos((Math.PI * t) / SWEEP_FOR);
  return [cx + hx * (0.55 * across + 0.4 * ((i - 2) / 2)), cy + hy * 0.6 * Math.sin(0.9 * t + i * 1.7)];
}
