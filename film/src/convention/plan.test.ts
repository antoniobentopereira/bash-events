import { test } from "node:test";
import assert from "node:assert/strict";
import { along, cafeChairs, pathLength, rowY, seats, streamWalker, PACE, type Seating } from "./plan.ts";

const SEATING: Seating = {
  firstRow: 30,
  pitch: 0.95,
  rows: 33,
  crossAfter: 18,
  cross: 2.2,
  width: 0.55,
  blocks: [
    { x0: 47.5, x1: 60 },
    { x0: 62.5, x1: 87.5 },
    { x0: 90, x1: 102.5 },
  ],
};

test("the audience has a few thousand seats, every one inside a block and none on an aisle", () => {
  const all = seats(SEATING);
  assert.ok(all.length >= 2500 && all.length <= 3500, `${all.length} seats`);
  for (const s of all) assert.ok(SEATING.blocks.some((b) => s.x - SEATING.width / 2 >= b.x0 - 1e-9 && s.x + SEATING.width / 2 <= b.x1 + 1e-9));
});

test("rows are a seat's pitch apart, with the cross aisle after the eighteenth", () => {
  assert.ok(Math.abs(rowY(SEATING, 1) - rowY(SEATING, 0) - SEATING.pitch) < 1e-9);
  assert.ok(Math.abs(rowY(SEATING, 18) - rowY(SEATING, 17) - (SEATING.pitch + SEATING.cross)) < 1e-9);
  const ys = new Set(seats(SEATING).map((s) => s.y));
  assert.equal(ys.size, SEATING.rows);
});

test("no two seats overlap", () => {
  const all = seats(SEATING);
  const row = all.filter((s) => s.row === 0).sort((a, b) => a.x - b.x);
  for (let i = 1; i < row.length; i++) assert.ok(row[i].x - row[i - 1].x >= SEATING.width - 1e-9);
});

test("café chairs ring their table, each facing it", () => {
  const chairs = cafeChairs({ x: 10, y: 20 }, 6, 0.95);
  for (const c of chairs) {
    assert.ok(Math.abs(Math.hypot(c.x - 10, c.y - 20) - 0.95) < 1e-9);
    const toTable = Math.atan2(20 - c.y, 10 - c.x);
    assert.ok(Math.abs(Math.atan2(Math.sin(c.facing - toTable), Math.cos(c.facing - toTable))) < 1e-9);
  }
});

const PATH: [number, number][] = [
  [0, 0],
  [10, 0],
  [10, 20],
];

test("along a path: its length, its ends and its corners", () => {
  assert.equal(pathLength(PATH), 30);
  assert.deepEqual([along(PATH, 0).x, along(PATH, 0).y], [0, 0]);
  assert.deepEqual([along(PATH, 10).x, along(PATH, 10).y], [10, 0]);
  assert.deepEqual([along(PATH, 99).x, along(PATH, 99).y], [10, 20]);
});

test("a stream's walker never jumps: a frame apart they move at most a walking step", () => {
  for (const phase of [0, 0.3, 0.77])
    for (let t = -20; t < 60; t += 1 / 30) {
      const a = streamWalker(PATH, phase, 0.6, t);
      const b = streamWalker(PATH, phase, 0.6, t + 1 / 30);
      // Even turning round at an end or rounding a corner, nobody moves faster than a brisk walk.
      assert.ok(Math.hypot(b.x - a.x, b.y - a.y) < (2 * PACE) / 30, `${phase} at ${t.toFixed(2)} s`);
    }
});

test("walkers going opposite ways keep to their own lanes", () => {
  // Out along the first leg (heading +x), then back along it (heading -x) 25 m into the way back.
  const leg = 30 / PACE + 2.5;
  const out = streamWalker(PATH, 0, 0.6, 2);
  const back = streamWalker(PATH, 0, 0.6, leg + 25 / PACE);
  assert.ok(out.x > 0 && out.x < 10 && back.x > 0 && back.x < 10);
  assert.ok(Math.abs(out.y - 0.6) < 1e-9 && Math.abs(back.y + 0.6) < 1e-9);
});
