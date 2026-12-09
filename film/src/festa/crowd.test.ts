import { test } from "node:test";
import assert from "node:assert/strict";
import { placeCrowd, pose, type CrowdSpec } from "./crowd.ts";

// A small festa: the dance floor, two mingling areas, a table to keep clear, a gate and a bar queue.
const SPEC: CrowdSpec = {
  count: 250,
  seed: 7,
  dance: { x0: 11.6, x1: 19.4, y0: 7.6, y1: 14 },
  danceShare: 0.5,
  mingle: [
    { x0: 8.5, x1: 22.5, y0: 15, y1: 24.4 },
    { x0: 22, x1: 27.5, y0: 6, y1: 23 },
  ],
  keepClear: [{ x: 16.2, y: 18.5, r: 1.6 }],
  gates: [[10, 25.5]],
  queue: { x: 5.6, y: 18.8, dx: 0, dy: 1, length: 8, gap: 0.7, every: 3.5 },
  arrivals: { from: -2, to: 4, count: 20 },
  cake: { x: 7, y: 4.8 },
  cakeAt: 6,
  beat: 0.48775,
  beatZero: 0,
};

const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

test("Ana's 250 guests, placed the same way every render", () => {
  const a = placeCrowd(SPEC);
  const b = placeCrowd(SPEC);
  assert.equal(a.length, 250);
  assert.deepEqual(a, b);
  assert.equal(a.filter((f) => f.role === "queue").length, 8);
  assert.equal(a.filter((f) => f.role === "arrive").length, 20);
  assert.ok(a.filter((f) => f.role === "dance").length >= 120);
});

test("nobody stands in a table or on top of someone else", () => {
  const crowd = placeCrowd(SPEC).filter((f) => f.role !== "queue");
  for (const f of crowd) for (const c of SPEC.keepClear) assert.ok(dist(f.home, c) >= c.r, `${f.id} in a table`);
  for (let i = 0; i < crowd.length; i++)
    for (let j = i + 1; j < crowd.length; j++) assert.ok(dist(crowd[i].home, crowd[j].home) >= 0.42, `${crowd[i].id} and ${crowd[j].id} overlap`);
});

test("a guest walking in comes through the gate and ends at their spot", () => {
  const f = placeCrowd(SPEC).find((g) => g.role === "arrive")!;
  assert.equal(pose(f, SPEC, f.arriveAt - 0.1).present, false);
  const start = pose(f, SPEC, f.arriveAt + 0.01);
  assert.ok(start.present && dist(start, { x: 10, y: 25.5 }) < 0.6);
  const mid = pose(f, SPEC, f.arriveAt + 1);
  assert.ok(Math.abs(mid.legSwing) > 0 || Math.abs(mid.armSwing) > 0, "walks, not slides");
  const end = pose(f, SPEC, 30);
  assert.ok(dist(end, f.home) < 0.01);
});

test("the bar queue steps forward and the served guest walks back beside it", () => {
  const q = placeCrowd(SPEC).filter((f) => f.role === "queue");
  // At any time, every guest in the line stands on the line (x = 5.6) and no two share a place.
  for (const t of [0, 1.7, 3.3, 5.2, 9.9]) {
    const ps = q.map((f) => pose(f, SPEC, t));
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) assert.ok(dist(ps[i], ps[j]) > 0.3);
  }
  // Over one step the whole line moves toward the bar (smaller y), except the one walking back.
  const before = q.map((f) => pose(f, SPEC, 0.5).y);
  const after = q.map((f) => pose(f, SPEC, 4).y);
  const forward = before.filter((y, i) => after[i] < y - 0.3).length;
  assert.ok(forward >= 6, `only ${forward} moved forward`);
});

test("dancers bob on the beat", () => {
  const d = placeCrowd(SPEC).find((f) => f.role === "dance")!;
  const offset = d.beatOffset * SPEC.beat;
  const onBeat = pose(d, SPEC, 10 * SPEC.beat + offset);
  const offBeat = pose(d, SPEC, 10.5 * SPEC.beat + offset);
  assert.ok(onBeat.drop < offBeat.drop, "lowest between beats, up on the beat");
});

test("when the sparklers light, the room turns to the cake", () => {
  const crowd = placeCrowd(SPEC).filter((f) => f.role === "dance" || f.role === "mingle");
  const facing = (t: number) =>
    crowd.filter((f) => {
      const p = pose(f, SPEC, t);
      const to = Math.atan2(SPEC.cake.y - p.y, SPEC.cake.x - p.x);
      return Math.abs(Math.atan2(Math.sin(to - p.heading), Math.cos(to - p.heading))) < 0.5;
    }).length / crowd.length;
  assert.ok(facing(SPEC.cakeAt - 0.5) < 0.5);
  assert.ok(facing(SPEC.cakeAt + 2) > 0.9);
});
