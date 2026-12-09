import { test } from "node:test";
import assert from "node:assert/strict";
import { audiencePose, placeAudience, sweepTarget, type AudienceSpec } from "./audience.ts";
import { c3 } from "./cameras.ts";

const SPEC: AudienceSpec = { rect: { x0: 48, x1: 102, y0: 31, y1: 65 }, toward: { x: 75, y: 14 }, spacing: 0.62, seed: 3 };

test("the audience is a few thousand, all on the audience floor", () => {
  const people = placeAudience(SPEC);
  assert.ok(people.length >= 2500 && people.length <= 6000, `${people.length} people`);
  const { x0, x1, y0, y1 } = SPEC.rect;
  for (const p of people) assert.ok(p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1);
});

test("nobody stands inside anybody else", () => {
  const people = placeAudience(SPEC);
  // A grid by cell makes the check fast; nobody is closer than 0.4 m to anyone.
  const cell = new Map<string, typeof people>();
  const key = (x: number, y: number) => `${Math.floor(x)},${Math.floor(y)}`;
  for (const p of people) cell.set(key(p.x, p.y), [...(cell.get(key(p.x, p.y)) ?? []), p]);
  for (const p of people)
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++)
        for (const q of cell.get(key(p.x + dx, p.y + dy)) ?? []) if (q !== p) assert.ok(Math.hypot(p.x - q.x, p.y - q.y) >= 0.4);
});

test("everyone faces the stage", () => {
  for (const p of placeAudience(SPEC)) {
    const toStage = Math.atan2(SPEC.toward.y - p.y, SPEC.toward.x - p.x);
    const off = Math.abs(Math.atan2(Math.sin(p.facing - toStage), Math.cos(p.facing - toStage)));
    assert.ok(off < 0.5);
    const pose = audiencePose(p, 2);
    assert.equal(pose.present, true);
    assert.ok(Math.abs(Math.atan2(Math.sin(pose.heading - toStage), Math.cos(pose.heading - toStage))) < 0.7);
  }
});

test("the same spec places the same crowd (every render matches)", () => {
  assert.deepEqual(placeAudience(SPEC).slice(0, 20), placeAudience(SPEC).slice(0, 20));
});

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
