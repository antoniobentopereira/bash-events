/*
 * The Bash swarm's work plan (stage 7, revised 2026-12-06 at Antonio's request): every cursor is its own worker.
 * The scene's wireframe is a list of lines (box faces, drum rims, ellipses), in build order. Whenever a cursor is
 * free it takes the nearest line among the next few waiting, travels to its start and draws it, its tip on the
 * line as it draws in. So the cursors work in different places at once, not as one flock.
 *
 * Pure: points in stage units, times in seconds from when the swarm comes in. HeroWorld.tsx turns the plan into
 * the timeline (each line's draw-in) and asks `cursorAt` where each cursor is on every frame.
 */

/** A wireframe line, sampled along its length from where it starts drawing. */
export type PlanLine = { points: [number, number][] };

export type Point = { x: number; y: number };

/** One line drawn by one cursor: it sets off at `travelFrom`, draws from `drawStart` to `drawEnd`. */
export type Stroke = { line: number; cursor: number; travelFrom: number; drawStart: number; drawEnd: number };

export type BuildPlan = {
  strokes: Stroke[];
  /** Each cursor's strokes, in order. */
  byCursor: Stroke[][];
  /** When the last line is drawn. */
  end: number;
};

export type PlanOptions = {
  /** The build's length is kept within [min, max] seconds: the plan is sped up or slowed down to fit. */
  budget: [number, number];
  /** Each cursor's pace: how many times longer its moves and lines take (1 when left out). */
  pace?: number[];
};

/** Stage units per second, and the shortest and longest a single move takes before the plan is fitted. */
const TRAVEL = { speed: 1400, min: 0.12, max: 0.45 };
const DRAW = { speed: 650, min: 0.14, max: 0.9 };
/**
 * How many waiting lines a free cursor looks at, per cursor: enough to find one away from the others, few enough
 * that the venue still goes up roughly piece by piece.
 */
const LOOKAHEAD = 6;
/** A free cursor leaves alone any line starting this close (stage units) to where another cursor is working. */
const SPACING = 120;

export function lineLength(line: PlanLine) {
  let length = 0;
  for (let i = 1; i < line.points.length; i++) {
    length += Math.hypot(line.points[i][0] - line.points[i - 1][0], line.points[i][1] - line.points[i - 1][1]);
  }
  return length;
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** Plans the build for one cursor per entry in `homes`: where each starts, and comes back to after its last line. */
export function planBuild(lines: PlanLine[], homes: Point[], options: PlanOptions): BuildPlan {
  const cursorCount = homes.length;
  const cursors = homes.map((home) => ({ free: 0, at: [home.x, home.y] as [number, number] }));
  const waiting = lines.map((_, i) => i);
  const strokes: Stroke[] = [];
  while (waiting.length) {
    const c = cursors.reduce((best, cur, i) => (cur.free < cursors[best].free ? i : best), 0);
    const cursor = cursors[c];
    const window = waiting.slice(0, cursorCount * LOOKAHEAD);
    const distance = (i: number) => Math.hypot(lines[i].points[0][0] - cursor.at[0], lines[i].points[0][1] - cursor.at[1]);
    // Where the other cursors are still working when this one is free: their current line's end.
    const busy = cursors.filter((other) => other !== cursor && other.free > cursor.free).map((other) => other.at);
    const apart = window.filter((i) => busy.every(([x, y]) => Math.hypot(lines[i].points[0][0] - x, lines[i].points[0][1] - y) >= SPACING));
    const pick = (apart.length ? apart : window).reduce((best, i) => (distance(i) < distance(best) ? i : best));
    waiting.splice(waiting.indexOf(pick), 1);
    const pace = options.pace?.[c] ?? 1;
    const travel = pace * clamp(distance(pick) / TRAVEL.speed, TRAVEL.min, TRAVEL.max);
    const draw = pace * clamp(lineLength(lines[pick]) / DRAW.speed, DRAW.min, DRAW.max);
    const stroke = { line: pick, cursor: c, travelFrom: cursor.free, drawStart: cursor.free + travel, drawEnd: cursor.free + travel + draw };
    strokes.push(stroke);
    cursor.free = stroke.drawEnd;
    const last = lines[pick].points[lines[pick].points.length - 1];
    cursor.at = [last[0], last[1]];
  }
  const natural = Math.max(0, ...strokes.map((s) => s.drawEnd));
  const fit = natural ? clamp(natural, ...options.budget) / natural : 1;
  for (const s of strokes) {
    s.travelFrom *= fit;
    s.drawStart *= fit;
    s.drawEnd *= fit;
  }
  return {
    strokes,
    byCursor: cursors.map((_, c) => strokes.filter((s) => s.cursor === c)),
    end: natural * fit,
  };
}

/** After its last line, a cursor heads back off stage over this long. */
const EXIT = 0.6;

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

const between = (a: Point, b: Point, t: number): Point => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** The point a share `t` (0 to 1) of the way along a line, by length. */
function pointAlong(line: PlanLine, t: number): Point {
  const { points } = line;
  let left = Math.min(1, Math.max(0, t)) * lineLength(line);
  for (let i = 1; i < points.length; i++) {
    const length = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    if (left <= length || i === points.length - 1) {
      const u = length ? Math.min(1, left / length) : 1;
      return between({ x: points[i - 1][0], y: points[i - 1][1] }, { x: points[i][0], y: points[i][1] }, u);
    }
    left -= length;
  }
  return { x: points[0][0], y: points[0][1] };
}

/**
 * Where cursor `c` is at time `t` (seconds from when the swarm comes in): off stage at `home` before its first
 * line, travelling (eased) between lines, its tip on the line while drawing it, and back home after its last.
 */
export function cursorAt(plan: BuildPlan, lines: PlanLine[], c: number, home: Point, t: number): Point {
  const strokes = plan.byCursor[c];
  let from = home;
  for (const s of strokes) {
    const line = lines[s.line];
    if (t < s.travelFrom) return from;
    if (t < s.drawStart) return between(from, pointAlong(line, 0), easeInOut((t - s.travelFrom) / (s.drawStart - s.travelFrom)));
    if (t < s.drawEnd) return pointAlong(line, (t - s.drawStart) / (s.drawEnd - s.drawStart));
    from = pointAlong(line, 1);
  }
  const last = strokes[strokes.length - 1];
  if (!last) return home;
  return between(from, home, easeInOut(Math.min(1, (t - last.drawEnd) / EXIT)));
}
