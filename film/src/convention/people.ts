/*
 * The convention's people (option A: matte, faceless figures), every pose a pure function of time:
 *  - the main stage's audience seated in its rows (clip C3), a few heads turning, some leaning in, a phone or two
 *    held up to film, now and then a hand up;
 *  - the panel of five in armchairs on the stage, the middle one talking with their hands (the lectern stands
 *    empty, as in the clip);
 *  - streams of people walking between the halls along the aisles, both ways, keeping right (plan.ts);
 *  - browsers in groups in front of the booths, in artist alley and the food courts, and the queue at the
 *    artist's table stepping up as each visitor is served (the festa's crowd code, through the tennis open's
 *    `walkers`);
 *  - the booths' staff at their counters, the artists behind their tables, the kiosks' cooks, people eating at
 *    the café tables.
 * Floor coordinates are the Hero world's (metres); people.ts reads them from layout.ts and plan.ts.
 */
import { drift, lerp } from "../motion.ts";
import { rng, still, walking, type Pose, type Spot } from "../festa/crowd.ts";
import { CLOTHES, walkers, type Person } from "../tennis/people.ts";
import { pathLength, streamWalker, type Seat } from "./plan.ts";

/** A convention's crowd dresses darker than a tennis club's afternoon: the daylight palette and more navy and black. */
export const TONES = [...CLOTHES, "#1d1e22", "#26324a", "#2b2b30", "#4a4f5c", "#1d1e22", "#3a3f4b"];
const tone = (n: number) => TONES[Math.floor(n) % TONES.length];

const SEATED_DROP = 0.43;

/** Seated on a chair at (x, y) facing `facing`: alive (a little sway, the head moving), with a habit of their own. */
function seated(x: number, y: number, facing: number, seed: number, habit: "watch" | "phone" | "lean" | "hand" | "talk" = "watch") {
  return (t: number): Pose => {
    const p: Pose = {
      ...still(x, y, facing + 0.03 * drift(t * 0.4, seed)),
      sit: 1,
      drop: SEATED_DROP,
      kneeL: Math.PI / 2 - 0.1,
      kneeR: Math.PI / 2 + 0.05,
      lean: 0.06 + 0.04 * drift(t * 0.3, seed + 1),
      sway: 0.02 * drift(t * 0.4, seed + 2),
      look: 0.25 * drift(t * 0.35, seed + 3),
      reach: 0.35,
      elbowL: 1.3,
      elbowR: 1.3,
    };
    if (habit === "lean") p.lean = 0.36;
    if (habit === "phone") {
      // A phone up to film the stage: the right arm forward and raised, the elbow bent toward the face.
      p.reach = 1.75;
      p.elbowR = 0.55;
      p.elbowL = 1.4;
    }
    if (habit === "hand") {
      // A hand up now and then (a question for the panel, a wave to a friend).
      const up = Math.max(0, drift(t * 0.6, seed) * 1.8 - 0.4);
      p.armRaiseR = 2.5 * Math.min(1, up);
      p.elbowR = 0.3;
    }
    if (habit === "talk") {
      // Talking with their hands: both forearms up, the right hand moving with the words.
      p.reach = 0.9 + 0.25 * Math.sin(t * 3.1 + seed);
      p.elbowR = 1.2 + 0.4 * Math.sin(t * 4.3 + seed);
      p.elbowL = 1.4;
      p.look = 0.5 * Math.sin(t * 0.45 + seed);
      p.lean = 0.12;
    }
    return p;
  };
}

/** The audience, in most of the seats (`share`), each with a habit: mostly watching, some filming, leaning in. */
export function audience(seats: Seat[], floor: number, seed: number, share = 0.93): Person[] {
  const rand = rng(seed);
  const out: Person[] = [];
  for (const s of seats) {
    const r = [rand(), rand(), rand(), rand()];
    if (r[0] > share) continue;
    const habit = r[1] < 0.03 ? "phone" : r[1] < 0.12 ? "lean" : r[1] < 0.15 ? "hand" : "watch";
    out.push({ height: lerp(1.55, 1.9, r[2]), tone: tone(r[3] * 1000), floor: () => floor, pose: seated(s.x, s.y, s.facing, r[3] * 100, habit) });
  }
  return out;
}

/** The panel in their armchairs, the middle one talking; the others turn their heads to whoever speaks. */
export function panel(chairs: (Spot & { facing: number })[], deck: number): Person[] {
  const speakers = chairs.map((c, i) => {
    const talker = i === Math.floor(chairs.length / 2);
    const base = seated(c.x, c.y, c.facing, i * 7.3 + 1, talker ? "talk" : "watch");
    const toMiddle = Math.sign(chairs[Math.floor(chairs.length / 2)].x - c.x);
    return {
      height: 1.7 + (i % 3) * 0.06,
      tone: ["#26324a", "#e4e1d8", "#1d1e22", "#3d5a80", "#2b2b30"][i % 5],
      floor: () => deck,
      // The listeners look toward the talker, now and then out to the audience.
      pose: (t: number) => {
        const p = base(t);
        return talker ? p : { ...p, look: toMiddle * 0.6 + 0.25 * drift(t * 0.3, i), reach: 0.45 };
      },
    };
  });
  return speakers;
}

/** People walking the streams: about one every `every` metres of path, both ways, keeping right. */
export function streams(flows: { path: [number, number][]; seed: number }[], floor: number, every = 1.3): Person[] {
  return flows.flatMap((f) => {
    const rand = rng(f.seed * 101);
    const count = Math.round(pathLength(f.path) / every);
    return Array.from({ length: count }, (_, i) => {
      const phase = (i + rand() * 0.6) / count;
      const lane = 0.45 + rand() * 0.6;
      const seed = rand() * 100;
      return {
        height: lerp(1.55, 1.9, rand()),
        tone: tone(rand() * 1000),
        floor: () => floor,
        pose: (t: number) => {
          const w = streamWalker(f.path, phase, lane, t);
          const p = still(w.x, w.y, w.heading);
          return w.still ? { ...p, sway: 0.03 * drift(t, seed) } : walking(p, w.walked);
        },
      };
    });
  });
}

/** Browsers in groups and the queue at the artist's table (the festa's crowd: chatting groups, a stepping queue). */
export function browsers(
  spec: { count: number; seed: number; mingle: { x0: number; x1: number; y0: number; y1: number }[]; keepClear: (Spot & { r: number })[]; queue: Spot & { dx: number; dy: number; length: number; gap: number; every: number } },
  floor: number,
): Person[] {
  return walkers({ ...spec, gates: [[0, 0]], arrivals: { from: 0, to: 0, count: 0 } }, floor).map((p, i) => ({ ...p, tone: tone(i * 37 + 11) }));
}

/** People at work, standing at their spots, facing `facing` and busy with their hands. */
export function staff(spots: (Spot & { facing: number })[], floor: number, seed: number, colour?: string): Person[] {
  return spots.map((s, i) => ({
    height: 1.62 + ((i * 7) % 5) * 0.05,
    tone: colour ?? tone(seed + i * 13),
    floor: () => floor,
    pose: (t: number) => ({
      ...still(s.x, s.y, s.facing + 0.25 * drift(t * 0.35, seed + i)),
      reach: 0.7 + 0.2 * drift(t * 0.9, i + seed),
      elbowL: 1.2,
      elbowR: 1.1 + 0.3 * Math.sin(t * 2.2 + i),
      look: 0.3 * drift(t * 0.5, i),
      sway: 0.02 * drift(t * 0.6, i),
    }),
  }));
}

/** People seated at work or at a table: the artists behind theirs (drawing), diners at the café tables. */
export function sitters(spots: (Spot & { facing: number })[], floor: number, seed: number, habit: "talk" | "watch" | "lean" = "watch"): Person[] {
  const rand = rng(seed);
  return spots.map((s) => {
    const r = rand();
    return { height: lerp(1.55, 1.88, rand()), tone: tone(rand() * 1000), floor: () => floor, pose: seated(s.x, s.y, s.facing, r * 100, r < 0.3 ? "talk" : habit) };
  });
}
