import { test } from "node:test";
import assert from "node:assert/strict";
import { sweepTarget } from "./audience.ts";
import { c3 } from "./cameras.ts";

test("the beams sweep one way across the clip and the other way after it", () => {
  const sweep = { x0: 51, x1: 99, y0: 33, y1: 61 };
  for (let i = 0; i < 5; i++) {
    const start = sweepTarget(i, 0, sweep)[0];
    const end = sweepTarget(i, 3.5, sweep)[0];
    assert.ok(end - start > 8, `head ${i} moves ${end - start} m`);
    for (const t of [0, 1, 2, 3.5]) {
      const [x, y] = sweepTarget(i, t, sweep);
      assert.ok(x >= sweep.x0 - 0.01 && x <= sweep.x1 + 0.01 && y >= sweep.y0 - 0.01 && y <= sweep.y1 + 0.01);
    }
  }
});

test("C3's camera is high at the back and pushes a little forward, toward the stage", () => {
  const [a, b] = [c3(0), c3(1)];
  assert.ok(a.position[1] > 14 && b.position[1] > 14);
  // Forward is toward the stage (smaller Hero y, three.js z).
  const push = a.position[2] - b.position[2];
  assert.ok(push > 1 && push < 8, `push ${push} m`);
  for (let i = 1; i <= 100; i++) {
    const p = c3((i - 1) / 100).position;
    const q = c3(i / 100).position;
    assert.ok(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.3);
  }
});
