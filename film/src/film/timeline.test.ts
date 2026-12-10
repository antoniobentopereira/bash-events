import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { BAR, BAR_1, BEAT, bar } from "../beats.ts";
import { drawn, drawnCount } from "../festa/reveal.ts";
import { BOOKINGS, FESTA_REVEAL, SUPPLIERS, booked, C4, c4Time, cityPacked, CITY_PACK_AT, CITY_PACK_FROM, festaCamera, GLOW_AT, MARINA, packed, ring, SHOTS, SPARKLERS_LIT, spiral } from "./timeline.ts";
import { shot5 } from "../festa/cameras.ts";
import { PICTURE_END } from "./pace.ts";

test("on the picture's clock the shots run back to back from the hats (B8.1) to the end, each starting on a bar line", () => {
  assert.equal(SHOTS[0].from, bar(8));
  assert.equal(SHOTS[SHOTS.length - 1].to, PICTURE_END);
  // On the picture's clock shot 16 is still on B32 (pace.ts puts it on the music's B40).
  assert.equal(SHOTS.find((s) => s.n === 16)!.from, bar(32));
  SHOTS.forEach((s, i) => {
    if (i > 0) assert.equal(s.from, SHOTS[i - 1].to);
    const bars = (s.from - BAR_1) / BAR;
    assert.ok(Math.abs(bars - Math.round(bars)) < 1e-9, `shot ${s.n} starts on a bar line`);
  });
  assert.deepEqual(
    SHOTS.map((s) => s.n),
    [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  );
});

test("Bash books the 14 suppliers faster and faster from B8.3, the 14th on B11.4, and stays there", () => {
  assert.equal(booked(bar(8, 2)), 0);
  assert.equal(booked(bar(8, 3)), 1);
  assert.equal(booked(bar(11, 4) - 0.001), 13);
  assert.equal(booked(bar(11, 4)), 14);
  assert.equal(booked(bar(14)), 14);
  assert.equal(BOOKINGS.length, 14);
  assert.equal(BOOKINGS[0], bar(8, 3));
  assert.ok(Math.abs(BOOKINGS[13] - bar(11, 4)) < 1e-9);
});

test("the booking count accelerates: every gap shorter than the last, the first over a beat, the last under half a beat", () => {
  const gaps = BOOKINGS.slice(1).map((at, i) => at - BOOKINGS[i]);
  gaps.slice(1).forEach((g, i) => assert.ok(g < gaps[i], `gap ${i + 1} (${g}) is shorter than gap ${i} (${gaps[i]})`));
  assert.ok(gaps[0] > BEAT, `first gap ${gaps[0]}`);
  assert.ok(gaps[gaps.length - 1] < BEAT / 2, `last gap ${gaps[gaps.length - 1]}`);
  // Never faster than the eye (and the sound) can follow: three frames at least.
  assert.ok(gaps[gaps.length - 1] >= 3 / 30, `last gap ${gaps[gaps.length - 1]}`);
});

test("the count steps up exactly at each booking's time (its sound and tick land on it)", () => {
  BOOKINGS.forEach((at, i) => {
    assert.equal(booked(at), i + 1);
    assert.equal(booked(at - 0.001), i);
  });
});

test("each booking builds something: the line starts drawing a part of the festa as each supplier is booked, done by the next", () => {
  assert.equal(FESTA_REVEAL.partAt!.length, SUPPLIERS);
  BOOKINGS.forEach((at, i) => {
    assert.equal(drawn(FESTA_REVEAL, i, at), 0, `part ${i} waits for its booking`);
    assert.ok(drawn(FESTA_REVEAL, i, at + 0.02) > 0, `part ${i} starts on its booking`);
    const next = BOOKINGS[i + 1] ?? at + FESTA_REVEAL.perPart;
    assert.equal(drawn(FESTA_REVEAL, i, next), 1, `part ${i} is drawn by the next booking`);
  });
  // Nothing shows before the first booking; then exactly the parts booked so far (ten segments a part here).
  const sizes = Array(SUPPLIERS).fill(10);
  assert.equal(drawnCount(FESTA_REVEAL, sizes, BOOKINGS[0]), 0);
  assert.equal(drawnCount(FESTA_REVEAL, sizes, BOOKINGS[3]), 30);
  // All drawn before the wipe turns the room real (B11.3 into the dive).
  assert.equal(drawn(FESTA_REVEAL, SUPPLIERS - 1, FESTA_REVEAL.wipeFrom + FESTA_REVEAL.wipeFor / 2), 1);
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

test("Marina's moments fall in shot 13 in order, her ring on B27.1, spreading past the frame into shot 14 and gone", () => {
  const shot13 = SHOTS.find((s) => s.n === 13)!;
  const times = [MARINA.alert, MARINA.reply, MARINA.crew, MARINA.solved, MARINA.ring];
  times.forEach((at, i) => {
    assert.ok(at > shot13.from && at < shot13.to);
    if (i > 0) assert.ok(at > times[i - 1]);
  });
  assert.equal(MARINA.ring, bar(27));
  assert.equal(ring(bar(27) - 0.01).o, 0);
  assert.ok(ring(bar(28)).r > 900 && ring(bar(28)).o > 0, "still spreading across the cut to the city");
  assert.ok(ring(bar(28)).r > ring(bar(27, 3)).r);
  assert.equal(ring(bar(29)).o, 0);
});

test("the city's dots start slow and close in faster each beat, one point on the pickup (B31.4)", () => {
  assert.equal(cityPacked(CITY_PACK_FROM), 0);
  assert.equal(cityPacked(CITY_PACK_AT), 1);
  const beat = (n: number) => cityPacked(bar(31, n + 1)) - cityPacked(bar(31, n));
  assert.ok(beat(2) > beat(1) && beat(3) > beat(2));
});

test("clip C4 starts on B36.1, its sparklers catch inside shot 20 after B36.3, and it never runs past its 4 s", () => {
  assert.equal(C4.at, bar(36));
  assert.ok(SPARKLERS_LIT > bar(36, 3) && SPARKLERS_LIT < GLOW_AT);
  assert.ok(c4Time(GLOW_AT + 0.05) <= 4);
});

test("the sound kit has a rising drop for every supplier booked (fill-1 to fill-14, scripts/make-kit.mjs)", () => {
  const peaks = JSON.parse(readFileSync(new URL("../../public/sfx/peaks.json", import.meta.url), "utf8"));
  for (let i = 1; i <= SUPPLIERS; i++) assert.ok(`fill-${i}` in peaks, `fill-${i}`);
});
