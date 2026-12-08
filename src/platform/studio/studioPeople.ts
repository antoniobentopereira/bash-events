// The people in the 3D Studio (stage 5): one token per confirmed guest in the guest list, in fixed positions
// (no motion). By day everyone sits at their own table; by night every third guest is on the dance floor.
// Plain numbers only (no three.js), so it is tested; StudioCanvas draws the tokens.

import { SEATS_PER_TABLE, type Guest } from "../../guests";
import type { TwinLayout } from "./twinLayout";

export type StudioTime = "day" | "night";

export interface Person {
  x: number;
  z: number;
  /** On a chair at a table; false when dancing. */
  seated: boolean;
  /** Which of the crowd's colours (0 to 4, as the Hero world's dots), so it reads as people rather than one block. */
  tone: number;
}

/** How many colours the crowd's dots come in (CROWD_COLOURS in modelParts.tsx, which this plain module cannot import). */
export const CROWD_TONES = 5;

/** How far a chair stands from its table's centre (StudioCanvas draws the chairs there). */
export const CHAIR_RADIUS = 1.12;
/** Dancers keep this far from the dance floor's edge, and stand about this far apart. */
const DANCE_MARGIN = 0.4;
const DANCE_STEP = 0.8;
const JITTER = 0.15;

export function studioPeople(layout: TwinLayout, guests: readonly Guest[], time: StudioTime): Person[] {
  // A table's seats go to its guests in the order they were seated (pending guests keep theirs, so a chair stays empty).
  const seated = guests.filter((g) => g.table !== null).sort((a, b) => a.id - b.id);
  const slot = new Map<number, number>();
  const filled = new Map<number, number>();
  for (const g of seated) {
    const n = filled.get(g.table!) ?? 0;
    slot.set(g.id, n);
    filled.set(g.table!, n + 1);
  }

  const confirmed = seated.filter((g) => g.rsvp === "Confirmed");
  const dancers = time === "night" ? confirmed.filter((_, i) => i % 3 === 1) : [];
  const spots = danceSpots(layout, dancers.length);

  return confirmed.map((g) => {
    const tone = g.id % CROWD_TONES;
    const dancer = dancers.indexOf(g);
    if (dancer >= 0) return { ...spots[dancer], seated: false, tone };
    const [tx, tz] = layout.tables[g.table! - 1];
    const angle = (slot.get(g.id)! / SEATS_PER_TABLE) * Math.PI * 2;
    return { x: tx + Math.cos(angle) * CHAIR_RADIUS, z: tz + Math.sin(angle) * CHAIR_RADIUS, seated: true, tone };
  });
}

/** Spots spread over the dance floor: a loose grid, each cell nudged a little, a fixed scatter of cells left empty. */
function danceSpots(layout: TwinLayout, count: number): { x: number; z: number }[] {
  const { x0, x1, z0, z1 } = layout.danceFloor;
  const cols = Math.floor((x1 - x0 - DANCE_MARGIN * 2) / DANCE_STEP) + 1;
  const rows = Math.floor((z1 - z0 - DANCE_MARGIN * 2) / DANCE_STEP) + 1;
  const left = (x0 + x1) / 2 - ((cols - 1) * DANCE_STEP) / 2;
  const back = (z0 + z1) / 2 - ((rows - 1) * DANCE_STEP) / 2;
  const cells: { x: number; z: number; order: number }[] = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const i = c * rows + r;
      cells.push({
        x: left + c * DANCE_STEP + (noise(i, 1) - 0.5) * 2 * JITTER,
        z: back + r * DANCE_STEP + (noise(i, 2) - 0.5) * 2 * JITTER,
        order: noise(i, 3),
      });
    }
  }
  return cells
    .sort((a, b) => a.order - b.order)
    .slice(0, count)
    .map(({ x, z }) => ({ x, z }));
}

/** A fixed number in [0, 1) for a cell, so the crowd looks scattered but is the same on every visit. */
function noise(i: number, salt: number): number {
  const s = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return s - Math.floor(s);
}
