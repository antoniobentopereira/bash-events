import { test } from "node:test";
import assert from "node:assert/strict";
import { BAR, BAR_1, bar } from "../beats.ts";
import { booked, festaCamera, packed, SHOTS, spiral } from "./timeline.ts";
import { shot5 } from "../festa/cameras.ts";

test("the middle's shots run back to back from the hats (B8.1) to B24.1, each starting on a bar line", () => {
  assert.equal(SHOTS[0].from, bar(8));
  assert.equal(SHOTS[SHOTS.length - 1].to, bar(24));
  SHOTS.forEach((s, i) => {
    if (i > 0) assert.equal(s.from, SHOTS[i - 1].to);
    const bars = (s.from - BAR_1) / BAR;
    assert.ok(Math.abs(bars - Math.round(bars)) < 1e-9, `shot ${s.n} starts on a bar line`);
  });
  assert.deepEqual(
    SHOTS.map((s) => s.n),
    [4, 5, 6, 7, 8, 9, 10, 11, 12],
  );
});

test("Bash books one supplier a beat from B8.3, reaching 14 on B11.4 and staying there", () => {
  assert.equal(booked(bar(8, 2)), 0);
  assert.equal(booked(bar(8, 3)), 1);
  assert.equal(booked(bar(11, 3)), 13);
  assert.equal(booked(bar(11, 4)), 14);
  assert.equal(booked(bar(14)), 14);
});

test("a dot spirals from where it is into the centre, and the pack is one point on the pickup (B15.4)", () => {
  const c: [number, number] = [640, 360];
  assert.deepEqual(spiral([100, 200], c, 0), [100, 200]);
  const [x, y] = spiral([100, 200], c, 1);
  assert.ok(Math.hypot(x - 640, y - 360) < 1e-9);
  assert.equal(packed(bar(15, 4)), 1);
  assert.equal(packed(bar(15, 1)), 0);
});

test("the festa's camera dives from the wireframe to a guest's eye height on B12.1 (shot 5's start) without a jump", () => {
  const at12 = festaCamera(bar(12));
  shot5(0).position.forEach((v, i) => assert.ok(Math.abs(at12.position[i] - v) < 1e-6));
  let most = 0;
  for (let t = bar(8); t < bar(16); t += 1 / 30) {
    const a = festaCamera(t).position;
    const b = festaCamera(t + 1 / 30).position;
    most = Math.max(most, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]));
  }
  assert.ok(most < 1.2, `largest step a frame: ${most}`);
});
