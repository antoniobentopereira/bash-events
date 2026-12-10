import { test } from "node:test";
import assert from "node:assert/strict";
import { BAR, BAR_1, BEAT, bar } from "../beats.ts";
import { FILM_END, filmTime, PACE, pictureTime } from "./pace.ts";
import { SHOTS } from "./timeline.ts";

const onBar = (s: number) => Math.abs((s - BAR_1) / BAR - Math.round((s - BAR_1) / BAR)) < 1e-6;
const onBeat = (s: number) => Math.abs((s - BAR_1) / BEAT - Math.round((s - BAR_1) / BEAT)) < 1e-6;
const film = (n: number) => filmTime(SHOTS.find((s) => s.n === n)!.from);
const length = (n: number) => {
  const s = SHOTS.find((q) => q.n === n)!;
  return filmTime(s.to) - filmTime(s.from);
};

test("the film runs the longer track (V2), 94.9 s, and the picture's clock runs forward all the way", () => {
  assert.equal(FILM_END, 94.9);
  assert.deepEqual(PACE[0], [0, 0]);
  assert.equal(PACE[PACE.length - 1][0], FILM_END);
  PACE.slice(1).forEach(([f, p], i) => {
    assert.ok(f > PACE[i][0] && p > PACE[i][1], `knot ${i + 1} moves forward`);
  });
  for (let t = 0; t <= FILM_END; t += 0.37) assert.ok(Math.abs(filmTime(pictureTime(t)) - t) < 1e-9);
});

test("nothing changes up to the riff drop (30.4 s): the opening, the festa and shot 4 keep their times", () => {
  for (let t = 0; t <= bar(16); t += 0.5) assert.ok(Math.abs(pictureTime(t) - t) < 1e-9);
});

test("every shot still starts on a bar line of the music, back to back to the end of the track", () => {
  SHOTS.forEach((s) => assert.ok(onBar(filmTime(s.from)), `shot ${s.n} starts on a bar (${filmTime(s.from)})`));
  assert.ok(Math.abs(filmTime(SHOTS[SHOTS.length - 1].to) - FILM_END) < 1e-9);
});

test("the drops: 1,200 on the riff drop (30.4 s), 10,000 on V2's biggest drop (B40, 77.2 s)", () => {
  assert.ok(Math.abs(film(7) - bar(16)) < 1e-9);
  assert.ok(Math.abs(film(16) - bar(40)) < 1e-9);
  // The city's dots pack into one point on the pickup before it (B39.4).
  assert.ok(Math.abs(filmTime(bar(31, 4)) - bar(39, 4)) < 1e-9);
});

test("Antonio's notes: the riff drop's shots twice as long, the beat cuts two beats apart", () => {
  [7, 8, 9].forEach((n) => assert.ok(Math.abs(length(n) - 2 * BAR) < 1e-9, `shot ${n} is two bars`));
  const cuts = [bar(16, 2), bar(16, 3), bar(16, 4), bar(17)].map(filmTime);
  cuts.slice(1).forEach((c, i) => assert.ok(Math.abs(c - cuts[i] - 2 * BEAT) < 1e-9));
  cuts.forEach((c) => assert.ok(onBeat(c)));
  // The convention's passage too: "10,000" with its cuts, and Plan. See. Contract. Pay., one word every two beats.
  [16, 17].forEach((n) => assert.ok(Math.abs(length(n) - 2 * BAR) < 1e-9, `shot ${n} is two bars`));
});

test("the real clips play their whole 4 s: C1 to the end of the point, C2 for two bars", () => {
  // C1 cuts in on B19.3 of the picture and plays until the line sweeps it away on B20.1.
  assert.ok(filmTime(bar(20)) - filmTime(bar(19, 3)) >= 3.8);
  // C2 cuts in on B23.1 of the picture and runs to the dim (B24.1).
  assert.ok(filmTime(bar(24)) - filmTime(bar(23)) >= 3.8);
  assert.ok(filmTime(bar(24)) - filmTime(bar(23)) <= 4.04);
});

test("the wedding's 3D builds faster, the Guardian's tennis open is shorter, the zoom out over the city is longer", () => {
  const wedding3d = filmTime(bar(23)) - filmTime(bar(20));
  assert.ok(wedding3d < 3 * BAR - 1e-9, `the garden builds in ${wedding3d} s, was 3 bars`);
  assert.ok(length(13) < 4 * BAR - 1e-9 && length(13) >= 3 * BAR - 1e-9, `shot 13: ${length(13)} s`);
  assert.ok(length(14) > 3 * BAR);
  // Her ring still spreads on a downbeat, the bar before V2's final drop (B32) under the pull back.
  assert.ok(onBar(filmTime(bar(27))));
});

test("the ending: the wordmark lands on a bar as the track releases (B47) and holds to the end", () => {
  assert.ok(Math.abs(film(21) - bar(47)) < 1e-9);
  assert.ok(FILM_END - film(21) >= 4);
});

test("every stretch of the pace starts on a beat of the music, and the picture never runs more than twice as fast", () => {
  PACE.slice(1).forEach(([f, p], i) => {
    const [f0, p0] = PACE[i];
    assert.ok(onBeat(f0) || f0 === 0, `knot ${i} at a beat`);
    const rate = (p - p0) / (f - f0);
    assert.ok(rate > 0.2 && rate <= 2 + 1e-9, `stretch ${i}: rate ${rate}`);
  });
});
