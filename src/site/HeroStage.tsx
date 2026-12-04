/**
 * The empty isometric stage under the Site Home hero (stage 3 placeholder).
 * A 2:1 isometric slab drawn as a blueprint: fine mist lines for the edges and the tile grid, no fills.
 * Stage 4 replaces it with the Hero world inside the same `.hero-world` box (built in the same blueprint lines).
 */
type Point = { x: number; y: number };

const TOP: Point = { x: 600, y: 0 };
const RIGHT: Point = { x: 1200, y: 300 };
const LEFT: Point = { x: 0, y: 300 };
const BOTTOM: Point = { x: 600, y: 600 };
const DEPTH = 64;
const TILES = 8;

// A point on the floor, u along the top-right edge, v along the top-left edge (both 0 to 1).
function floorPoint(u: number, v: number): Point {
  return {
    x: TOP.x + u * (RIGHT.x - TOP.x) + v * (LEFT.x - TOP.x),
    y: TOP.y + u * (RIGHT.y - TOP.y) + v * (LEFT.y - TOP.y),
  };
}

const points = (...ps: Point[]) => ps.map((p) => `${p.x},${p.y}`).join(" ");
// The same point at the bottom of the slab's side.
const lowered = (p: Point): Point => ({ x: p.x, y: p.y + DEPTH });

const gridLines = Array.from({ length: TILES - 1 }, (_, i) => (i + 1) / TILES).flatMap((t) => [
  [floorPoint(t, 0), floorPoint(t, 1)],
  [floorPoint(0, t), floorPoint(1, t)],
]);

export function HeroStage() {
  return (
    <svg className="hero-stage" viewBox={`0 0 1200 ${600 + DEPTH}`} focusable="false">
      <polygon className="hero-stage-side" points={points(LEFT, BOTTOM, lowered(BOTTOM), lowered(LEFT))} />
      <polygon className="hero-stage-side" points={points(BOTTOM, RIGHT, lowered(RIGHT), lowered(BOTTOM))} />
      <polygon className="hero-stage-floor" points={points(TOP, RIGHT, BOTTOM, LEFT)} />
      {gridLines.map(([a, b], i) => (
        <line key={i} className="hero-stage-grid" x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
      ))}
    </svg>
  );
}
