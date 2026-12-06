import { describe, expect, it } from "vitest";
import { cursorAt, planBuild, type PlanLine } from "./buildPlan";

/** A straight line from (x0, y0) to (x1, y1), as the scheduler sees it. */
function line(x0: number, y0: number, x1: number, y1: number): PlanLine {
  return { points: [[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1]] };
}

// Twelve lines spread over a 600 by 300 floor, in build order.
const LINES = Array.from({ length: 12 }, (_, i) => line((i % 4) * 150, Math.floor(i / 4) * 100, (i % 4) * 150 + 80, Math.floor(i / 4) * 100 + 40));
const HOME = { x: 900, y: 150 };

describe("planBuild", () => {
  it("draws every line exactly once, one at a time per cursor, within the build budget", () => {
    const plan = planBuild(LINES, 3, HOME, { budget: [2, 3] });

    expect(plan.strokes.map((s) => s.line).sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    for (const strokes of plan.byCursor) {
      for (let i = 1; i < strokes.length; i++) expect(strokes[i].travelFrom).toBeGreaterThanOrEqual(strokes[i - 1].drawEnd);
      for (const s of strokes) expect(s.drawStart).toBeGreaterThan(s.travelFrom);
    }
    expect(plan.end).toBeGreaterThanOrEqual(2 - 1e-9);
    expect(plan.end).toBeLessThanOrEqual(3 + 1e-9);
    expect(Math.max(...plan.strokes.map((s) => s.drawEnd))).toBeCloseTo(plan.end);
  });

  it("sends cursors to work in different places, not all on the same spot", () => {
    // Six short lines at the left of the floor, then six at the right, in build order.
    const cluster = (x: number) => Array.from({ length: 6 }, (_, i) => line(x + i * 6, 0, x + i * 6, 20));
    const lines = [...cluster(0), ...cluster(500)];
    const plan = planBuild(lines, 2, { x: 250, y: 300 }, { budget: [1, 3] });

    const firstAt = plan.byCursor.map((strokes) => lines[strokes[0].line].points[0][0]);
    expect(Math.abs(firstAt[0] - firstAt[1])).toBeGreaterThan(300);
  });
});

describe("cursorAt", () => {
  it("waits off stage, then its tip follows the line it is drawing", () => {
    const lines = [line(0, 0, 200, 0)];
    const plan = planBuild(lines, 1, HOME, { budget: [1, 1] });
    const [stroke] = plan.byCursor[0];

    expect(cursorAt(plan, lines, 0, HOME, 0)).toEqual(HOME);
    const half = cursorAt(plan, lines, 0, HOME, (stroke.drawStart + stroke.drawEnd) / 2);
    expect(half.x).toBeCloseTo(100);
    expect(half.y).toBeCloseTo(0);
    expect(cursorAt(plan, lines, 0, HOME, stroke.drawEnd)).toEqual({ x: 200, y: 0 });
  });
});
