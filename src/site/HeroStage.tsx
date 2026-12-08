import type { ReactNode } from "react";

/**
 * The isometric stage under the Site Home hero: a 2:1 slab drawn as a blueprint (fine mist lines for the
 * edges and the tile grid, no fills). On its own it is the hero's still picture while the Hero world loads;
 * the Hero world (heroWorld/HeroWorld.tsx) draws its scenes inside it as `children`, with its own floor grid
 * that the camera can zoom (`grid={false}` leaves this fixed one out).
 */
type Point = { x: number; y: number };

/** Stage size in SVG units, and the room left above the slab's back corner for the tallest pieces. */
export const STAGE = { width: 1200, height: 600, depth: 64, headroom: 40 };
export const STAGE_VIEW_BOX = `0 ${-STAGE.headroom} ${STAGE.width} ${STAGE.height + STAGE.depth + STAGE.headroom}`;

const TOP: Point = { x: STAGE.width / 2, y: 0 };
const RIGHT: Point = { x: STAGE.width, y: STAGE.height / 2 };
const LEFT: Point = { x: 0, y: STAGE.height / 2 };
const BOTTOM: Point = { x: STAGE.width / 2, y: STAGE.height };
const TILES = 8;

// A point on the floor, u along the top-right edge, v along the top-left edge (both 0 to 1).
function floorPoint(u: number, v: number): Point {
  return {
    x: TOP.x + u * (RIGHT.x - TOP.x) + v * (LEFT.x - TOP.x),
    y: TOP.y + u * (RIGHT.y - TOP.y) + v * (LEFT.y - TOP.y),
  };
}

const points = (...ps: Point[]) => ps.map((p) => `${p.x},${p.y}`).join(" ");

/** The slab's top face as SVG polygon points (the Hero world clips its floor grid to it). */
export const STAGE_FLOOR_POINTS = points(TOP, RIGHT, BOTTOM, LEFT);
// The same point at the bottom of the slab's side.
const lowered = (p: Point): Point => ({ x: p.x, y: p.y + STAGE.depth });

const gridLines = Array.from({ length: TILES - 1 }, (_, i) => (i + 1) / TILES).flatMap((t) => [
  [floorPoint(t, 0), floorPoint(t, 1)],
  [floorPoint(0, t), floorPoint(1, t)],
]);

export function HeroStage({ children, grid = true }: { children?: ReactNode; grid?: boolean }) {
  return (
    <svg className="hero-stage" viewBox={STAGE_VIEW_BOX} focusable="false" aria-hidden="true">
      <polygon className="hero-stage-side" points={points(LEFT, BOTTOM, lowered(BOTTOM), lowered(LEFT))} />
      <polygon className="hero-stage-side" points={points(BOTTOM, RIGHT, lowered(RIGHT), lowered(BOTTOM))} />
      <polygon className="hero-stage-floor" points={STAGE_FLOOR_POINTS} />
      {grid &&
        gridLines.map(([a, b], i) => <line key={i} className="hero-stage-grid" x1={a.x} y1={a.y} x2={b.x} y2={b.y} />)}
      {children}
    </svg>
  );
}
