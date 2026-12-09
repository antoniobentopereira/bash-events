import { test } from "node:test";
import assert from "node:assert/strict";
import { bar, BEAT } from "../beats.ts";
import { JULIANA_AT, landings, placeTicks } from "./ticks.ts";
import { VENUES } from "./plan.ts";

test("ticks land on the beats from B28.1, more each bar: one a beat, then two, then four (B30.1 left to Juliana's)", () => {
  const times = landings();
  const inBar = (n: number) => times.filter((t) => t >= bar(n) - 1e-6 && t < bar(n + 1) - 1e-6).length;
  assert.deepEqual([inBar(28), inBar(29), inBar(30)], [4, 8, 15]);
  assert.ok(!times.some((t) => Math.abs(t - JULIANA_AT) < 1e-6));
  for (const t of times) {
    const beats = (t - bar(28)) / (BEAT / 4);
    assert.ok(Math.abs(beats - Math.round(beats)) < 1e-6, "on a beat or a subdivision of one");
  }
  assert.ok(JULIANA_AT >= bar(30) && JULIANA_AT < bar(31));
});

test("each tick goes to a different venue on screen when it lands; Juliana's to the festa", () => {
  // A fake camera: venues west of x = 300 are on screen, at their x and z.
  const project = (v: { x: number; z: number }) => ({ x: v.x, y: v.z, front: true, inside: v.x < 300 });
  const ticks = placeTicks((v) => project(v));
  const venues = ticks.map((k) => k.venue);
  assert.equal(new Set(venues).size, venues.length);
  for (const k of ticks) {
    const v = VENUES[k.venue];
    if (v.kind === "festa") continue;
    assert.ok(v.x < 300, `${v.kind} at ${v.x} is off screen when its tick lands`);
  }
  const festa = ticks.find((k) => VENUES[k.venue].kind === "festa");
  assert.ok(festa && festa.at === JULIANA_AT);
});
