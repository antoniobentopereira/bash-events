import assert from "node:assert/strict";
import { test } from "node:test";
import { ball, HALF, heightAtNet, NET, shotPlan, SPLIT, type RallySpec } from "./rally.ts";
import { along, applause } from "./people.ts";

const R: RallySpec = { x: 43, y: 39, shot: 1.25, from: 0, seed: 3 };

test("every shot clears the net and stays in the air until its bounce", () => {
  for (let k = 0; k < 40; k++) {
    const h = heightAtNet(R, k);
    assert.ok(h > NET + 0.1, `shot ${k} crosses the net at ${h.toFixed(2)} m`);
    assert.ok(h < 3.5, `shot ${k} is a lob at ${h.toFixed(2)} m`);
  }
});

test("the ball bounces inside the singles court, on the far side of the net", () => {
  for (let k = 0; k < 40; k++) {
    const { side, bounce } = shotPlan(R, k);
    assert.ok(Math.sign(bounce.x - R.x) === -side, `shot ${k} bounces on the far side`);
    assert.ok(Math.abs(bounce.x - R.x) < HALF, `shot ${k} bounces before the baseline`);
    assert.ok(Math.abs(bounce.y - R.y) < 8.23 / 2, `shot ${k} bounces inside the singles lines`);
    const atBounce = ball(R, R.from + (k + SPLIT) * R.shot);
    assert.ok(Math.abs(atBounce.h) < 0.01, `shot ${k} touches the clay at the bounce`);
  }
});

test("the ball is struck at racket height and never goes below the clay", () => {
  for (let i = 0; i < 2000; i++) {
    const t = i * 0.013;
    assert.ok(ball(R, t).h > -0.001, `below the clay at ${t}`);
  }
  for (let k = 1; k < 10; k++) {
    const b = ball(R, R.from + k * R.shot + 1e-6);
    assert.ok(Math.abs(b.h - 1) < 0.02, `shot ${k} starts at ${b.h.toFixed(2)} m`);
  }
});

test("the ball arrives where the next player hits from (no jump between shots)", () => {
  for (let k = 0; k < 20; k++) {
    const end = ball(R, R.from + (k + 1) * R.shot - 1e-6);
    const start = ball(R, R.from + (k + 1) * R.shot + 1e-6);
    assert.ok(Math.hypot(end.x - start.x, end.y - start.y, end.h - start.h) < 0.05, `jump at shot ${k + 1}`);
  }
});

test("applause rises, holds and falls", () => {
  const w: [number, number][] = [[1, 3]];
  assert.equal(applause(0.5, w), 0);
  assert.equal(applause(2, w), 1);
  assert.ok(applause(3.4, w) > 0 && applause(3.4, w) < 1);
  assert.equal(applause(5, w), 0);
});

test("walking along a path, then holding at its end", () => {
  const path: [number, number][] = [[0, 0], [10, 0], [10, 5]];
  assert.deepEqual(along(path, 4), { x: 4, y: 0, heading: 0, done: false });
  const corner = along(path, 12);
  assert.ok(Math.abs(corner.x - 10) < 1e-9 && Math.abs(corner.y - 2) < 1e-9);
  assert.equal(along(path, 99).done, true);
  assert.deepEqual([along(path, 99).x, along(path, 99).y], [10, 5]);
});
