import { test } from "node:test";
import assert from "node:assert/strict";
import { c5, shot4, shot5, shot20, type CameraKey } from "./cameras.ts";
import { drawn, wipe, wireOpacity, WIPE_FROM, WIPE_TO, type RevealTiming } from "./reveal.ts";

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

test("C5 looks down on the dance floor from high in a corner of the hall, drifting only a little", () => {
  // The Hero world's festa: the hall x 3 to 29, y 3 to 25, its walls 6.2 m in the film; the dance floor x 11 to 20, y 7 to 14.5.
  const HALL = { x0: 3, x1: 29, y0: 3, y1: 25, height: 6.2 };
  const DANCE = { x0: 11, x1: 20, y0: 7, y1: 14.5 };
  for (const u of [0, 0.5, 1]) {
    const { position: [x, y, z], target: [tx, , tz] } = c5(u);
    assert.ok(y > 4.5 && y < HALL.height, "high, under the hall's ceiling height");
    assert.ok(x > HALL.x0 && x < HALL.x1 && z > HALL.y0 && z < HALL.y1, "inside the hall");
    assert.ok(tx > DANCE.x0 && tx < DANCE.x1 && tz > DANCE.y0 && tz < DANCE.y1, "looking at the dance floor");
  }
  const [a, b] = [c5(0).position, c5(1).position];
  const drift = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  assert.ok(drift > 0.3 && drift < 1.5, "a slight drift the video model can fill in 3 to 4 s");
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

test("the reveal can run back (real to wireframe) and fade the wireframe away", () => {
  const R: RevealTiming = { drawFrom: 0, perPart: 0.3, parts: 4, wipeFrom: 1.2, wipeFor: 1, unwipeFrom: 5, unwipeFor: 0.5, fadeFrom: 6, fadeFor: 0.5 };
  assert.equal(wipe(R, 4), WIPE_TO);
  assert.ok(wipe(R, 5.25) < WIPE_TO && wipe(R, 5.25) > WIPE_FROM);
  assert.equal(wipe(R, 5.5), WIPE_FROM);
  assert.equal(wireOpacity(R, 5.9), 1);
  assert.equal(wireOpacity(R, 6.5), 0);
  assert.equal(wireOpacity({ ...R, fadeFrom: undefined }, 99), 1);
});
