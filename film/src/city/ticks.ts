/*
 * The Guardians' ticks over the city (storyboard shot 14): white ticks land on the venues on the beats, more each
 * bar (one a beat in B28, two in B29, four in B30), and on B30.1 Ana's festa gets Juliana's, alone on that beat. A tick goes only to
 * a venue that is on screen when it lands (the camera is pulling back, so the city grows into the frame), in the
 * plan's order (the tennis open first). Pure: the film's seconds in, venues and landing times out.
 */
import { bar, BEAT } from "../beats.ts";
import { tickOrder, VENUES, type Venue } from "./plan.ts";

/** When Juliana's tick lands on the festa, and how long her name stays beside it. */
export const JULIANA_AT = bar(30);
export const JULIANA_UNTIL = bar(31);

/** Every landing time, in film seconds. */
export function landings(): number[] {
  const out: number[] = [];
  [1, 2, 4].forEach((perBeat, k) => {
    for (let b = 0; b < 4 * perBeat; b++) {
      const at = bar(28 + k) + (b * BEAT) / perBeat;
      if (Math.abs(at - JULIANA_AT) > 1e-6) out.push(at); // B30.1 is Juliana's alone
    }
  });
  return out;
}

export type Tick = { venue: number; at: number };
/** Where a venue is on screen at a moment (`inside`: within the frame, clear of its edges). */
export type Project = (v: Venue, t: number) => { inside: boolean };

/** Which venue each tick lands on: the next in order that is on screen then; the festa's at JULIANA_AT. */
export function placeTicks(project: Project): Tick[] {
  const order = tickOrder();
  const festa = order[order.length - 1];
  const rest = order.slice(0, -1);
  const used = new Set<number>();
  const out: Tick[] = [];
  for (const at of landings()) {
    const next = rest.find((i) => !used.has(i) && project(VENUES[i], at).inside);
    if (next === undefined) continue;
    used.add(next);
    out.push({ venue: next, at });
  }
  out.push({ venue: festa, at: JULIANA_AT });
  return out;
}
