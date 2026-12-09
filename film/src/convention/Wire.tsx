/*
 * The convention's reveal (storyboard shots 16 and 17): the swarm's red line draws the convention in mist
 * wireframe, a part at a time (the halls: the hall's walls, the stage and its truss, the gates; then the expo
 * floor: the booths, artist alley, the food courts' kiosks and tables, the audience's seat blocks and rows), then
 * the wipe turns it into the realistic convention (festa/Wireframe.tsx's Reveal).
 */
import { useMemo } from "react";
import type { Shape } from "../../../src/site/heroWorld/scene";
import { edges, Reveal, type RevealArea, type Seg } from "../festa/Wireframe";
import type { RevealTiming } from "../festa/reveal";
import { useConvention } from "./kit";
import { ALLEY, ALLEY_TABLE, BACK, BOOTH, BOOTHS, CAFE, DECK, FLOOR, FOOD_TABLES, GATES, HALL, KIOSKS, SCREEN, SEATING, TRUSS } from "./layout";
import { rowY } from "./plan";

const cube = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => edges({ kind: "box", x0, x1, y0, y1, z0, z1 } as Shape);
/** Just a rectangle's outline on the floor at height z. */
const rect = (x0: number, x1: number, y0: number, y1: number, z = FLOOR) => cube(x0, x1, y0, y1, z, z).slice(0, 4);

/** The parts the line draws, in order: the halls, then the expo floor. */
export function conventionParts(): Seg[][] {
  const { x0, x1, y0, y1, height } = HALL;
  const halls = [
    ...cube(x0, x1, y0, y1, 0, height),
    ...cube(DECK.x0, DECK.x1, DECK.y0, DECK.y1, FLOOR, DECK.top),
    ...cube(BACK.x0, BACK.x1, BACK.y0, BACK.y1, DECK.top, BACK.top),
    ...cube(SCREEN.x0, SCREEN.x1, SCREEN.y + 0.05, SCREEN.y + 0.05, SCREEN.z0, SCREEN.z1).slice(0, 4),
    ...cube(TRUSS.x0 - 0.25, TRUSS.x1 + 0.25, TRUSS.y - 0.25, TRUSS.y + 0.25, TRUSS.top - 0.5, TRUSS.top),
    ...GATES.flatMap((g) => [...g.pylons, g.lintel].flatMap((b) => cube(b.x0, b.x1, b.y0, b.y1, b.z0 ?? FLOOR, b.z1))),
  ];
  const { w, d, height: bh } = BOOTH;
  const floor = [
    ...BOOTHS.flatMap((b) => [...rect(b.x, b.x + w, b.y, b.y + d), ...cube(b.x, b.x + w, b.y, b.y + 0.4, FLOOR, bh), ...cube(b.x, b.x + 0.4, b.y + 0.4, b.y + d, FLOOR, bh)]),
    ...ALLEY.flatMap((a) => cube(a.x + ALLEY_TABLE.from, a.x + ALLEY_TABLE.from + ALLEY_TABLE.depth, a.y0, a.y1, FLOOR, ALLEY_TABLE.top)),
    ...KIOSKS.flatMap((k) => cube(k.x0, k.x1, k.y0, k.y1, FLOOR, k.z1)),
    ...FOOD_TABLES.flatMap((t) => rect(t.x - CAFE.r, t.x + CAFE.r, t.y - CAFE.r, t.y + CAFE.r, CAFE.top)),
    // The seat blocks: each row a line across its block.
    ...SEATING.blocks.flatMap((b) => Array.from({ length: SEATING.rows }, (_, i): Seg => [[b.x0, FLOOR + 0.45, rowY(SEATING, i)], [b.x1, FLOOR + 0.45, rowY(SEATING, i)]])),
  ];
  return [halls, floor];
}

export const CONVENTION_AREA: RevealArea = {
  x0: HALL.x0,
  x1: HALL.x1,
  y0: HALL.y0,
  y1: HALL.y1,
  height: HALL.height,
  floor: FLOOR + 0.02,
  grid: { x: (HALL.x0 + HALL.x1) / 2, y: (HALL.y0 + HALL.y1) / 2, size: 220 },
  from: HALL.x0 + HALL.y0 - 3,
  to: HALL.x1 + HALL.y1 + 6,
};

export function Wire({ timing }: { timing: RevealTiming }) {
  const convention = useConvention();
  const parts = useMemo(conventionParts, []);
  return <Reveal timing={timing} parts={parts} planes={convention} area={CONVENTION_AREA} />;
}
