/*
 * The tennis open (ticket 79a): the realistic world the film's shots 7, 10 and 13 place and animate. `Open` is the
 * scene inside a <World>: the grounds, the sky (day or dusk), the people and the balls. The world's own clock is
 * the `t` the World is given; the rallies have been going since before it starts.
 */
import { useMemo } from "react";
import { CENTRE, CLAY_TOP, COURTS, CREW_PATH, ENTRIES, AREAS, GROUND, KEEP_CLEAR, NET_HALF, QUEUES, SEATS } from "./layout";
import { ballKids, crew, fillSeats, players, umpire, walkers, type Person } from "./people";
import { HALF, type RallySpec } from "./rally";
import { Ball, Figures } from "./Figures";
import { Grounds } from "./Grounds";
import { Sky, type Variant } from "./Sky";

/** The two rallies: the centre court's (the stands follow it) and the outer court's. */
export const RALLIES: RallySpec[] = [
  { x: CENTRE.x, y: CENTRE.y, shot: 1.25, from: -30, seed: 3 },
  { x: COURTS[1].x, y: COURTS[1].y, shot: 1.4, from: -31.3, seed: 9 },
];

const NO_CLAPS: [number, number][] = [];
const QUIET = { x: 0, y: 0, dx: 1, dy: 0, length: 0, gap: 1, every: 1 };

/**
 * Everyone at the open. `claps`: when the stands applaud (world seconds). `crewFrom`: when the tent crew sets off
 * for the clubhouse (dusk only). The players come first (they carry the rackets).
 */
export function crowd(claps: [number, number][] = NO_CLAPS, crewFrom?: number): { people: Person[]; rackets: number[] } {
  const [centre, outer] = RALLIES;
  const people: Person[] = [...players(centre, CLAY_TOP), ...players(outer, CLAY_TOP)];
  const rackets = [0, 1, 2, 3];
  people.push(umpire(centre, centre.x, centre.y + NET_HALF + 1.0, 2.32));
  people.push(
    ...ballKids(centre, [
      { x: centre.x, y: centre.y - NET_HALF - 0.6, facing: Math.PI / 2 },
      { x: centre.x - HALF - 3.4, y: centre.y + 7.2, facing: 0 },
      { x: centre.x + HALF + 3.4, y: centre.y - 7.2, facing: Math.PI },
    ], CLAY_TOP),
  );
  people.push(...fillSeats(SEATS, centre, claps, 101));
  // People pouring in: at the front gate to the food court, at the right gate along the walk between the courts
  // (each walks a straight line from outside its gate, so each gate serves the area in front of it); groups
  // chatting there and along the outer court's side.
  const [food, walk, outerSide] = AREAS;
  people.push(
    ...walkers({ count: 170, seed: 31, mingle: [food], keepClear: KEEP_CLEAR, gates: [[ENTRIES[0].x, ENTRIES[0].y]], queue: QUIET, arrivals: { from: -25, to: 40, count: 130 } }, GROUND + 0.03),
    ...walkers({ count: 120, seed: 37, mingle: [walk], keepClear: KEEP_CLEAR, gates: [[ENTRIES[1].x, ENTRIES[1].y]], queue: QUIET, arrivals: { from: -25, to: 40, count: 90 } }, GROUND + 0.03),
    ...walkers({ count: 30, seed: 41, mingle: [outerSide], keepClear: KEEP_CLEAR, gates: [], queue: QUIET, arrivals: { from: 0, to: 0, count: 0 } }, GROUND + 0.03),
  );
  // A queue at every food stall, each stepping up on its own rhythm (no two stalls serve at the same moment).
  QUEUES.forEach((q, i) =>
    people.push(...walkers({ count: 6, seed: 50 + i, mingle: [], keepClear: [], gates: [], queue: { x: q.x, y: q.y, dx: q.dx, dy: q.dy, length: 6, gap: 0.8, every: q.every + i * 0.37 }, arrivals: { from: 0, to: 0, count: 0 } }, GROUND + 0.03)),
  );
  if (crewFrom !== undefined) people.push(...crew(CREW_PATH, crewFrom, GROUND + 0.03));
  return { people, rackets };
}

export function Open({ variant, claps = NO_CLAPS, crewFrom }: { variant: Variant; claps?: [number, number][]; crewFrom?: number }) {
  const { people, rackets } = useMemo(() => crowd(claps, variant === "dusk" ? crewFrom : undefined), [claps, variant, crewFrom]);
  return (
    <>
      <Sky variant={variant} />
      <Grounds />
      <Figures people={people} rackets={rackets} />
      {RALLIES.map((r, i) => (
        <Ball key={i} rally={r} />
      ))}
    </>
  );
}
