import { test } from "node:test";
import assert from "node:assert/strict";
import { shot4, shot5, shot20, type CameraKey } from "./cameras.ts";
import { drawn, wipe, WIPE_FROM, WIPE_TO, type RevealTiming } from "./reveal.ts";

const step = (shot: (u: number) => CameraKey) => {
  let most = 0;
  for (let i = 1; i <= 100; i++) {
    const a = shot((i - 1) / 100).position;
    const b = shot(i / 100).position;
    most = Math.max(most, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]));
  }
  return most;
};

test("the camera never jumps inside a shot", () => {
  for (const shot of [shot4, shot5, shot20]) assert.ok(step(shot) < 1.2);
});

test("shot 5 starts at a guest's eye height and rises out to the high three-quarter view", () => {
  assert.ok(Math.abs(shot5(0).position[1] - 1.6) < 0.1);
  assert.ok(shot5(1).position[1] > 15);
});

test("shot 20 looks at the cake (Hero world x 7, y 4.8)", () => {
  for (const u of [0, 0.5, 1]) {
    const [x, , z] = shot20(u).target;
    assert.ok(Math.hypot(x - 7, z - 4.8) < 0.6);
  }
});

const R: RevealTiming = { drawFrom: 0, perPart: 0.3, parts: 4, wipeFrom: 1.2, wipeFor: 1.951 };

test("the line draws the parts one after another, then the wipe crosses in one bar", () => {
  assert.equal(drawn(R, 0, 0), 0);
  assert.equal(drawn(R, 0, 0.3), 1);
  assert.equal(drawn(R, 1, 0.3), 0);
  assert.equal(drawn(R, 3, 1.2), 1);
  assert.equal(wipe(R, 1.2), WIPE_FROM);
  assert.ok(wipe(R, 2.2) > WIPE_FROM && wipe(R, 2.2) < WIPE_TO);
  assert.equal(wipe(R, 1.2 + 1.951), WIPE_TO);
});
