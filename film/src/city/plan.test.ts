import { test } from "node:test";
import assert from "node:assert/strict";
import { lineIndex, BANKS, bridge, drives, onWater, BLOCKS, BUILDINGS, PARKS, PARK_TREES, ROOF_PLANT, CARS, carAt, FESTA_LOT, LAMPS, PARK, streets, TENNIS_AT, VENUES, inStreet, tickOrder } from "./plan.ts";

const inside = (p: { x: number; z: number }, r: { x0: number; x1: number; z0: number; z1: number }) => p.x >= r.x0 && p.x <= r.x1 && p.z >= r.z0 && p.z <= r.z1;
const overlaps = (a: { x0: number; x1: number; z0: number; z1: number }, b: { x0: number; x1: number; z0: number; z1: number }) => a.x0 < b.x1 && b.x0 < a.x1 && a.z0 < b.z1 && b.z0 < a.z1;

test("the plan is the same every time (the film renders frame by frame)", async () => {
  const again: typeof import("./plan.ts") = await import("./plan.ts?again" as string);
  assert.deepEqual(again.BUILDINGS.slice(0, 50), BUILDINGS.slice(0, 50));
  assert.deepEqual(again.VENUES, VENUES);
});

test("no building stands in a street, on Ana's festa's lot or in the tennis open's park", () => {
  for (const b of BUILDINGS) {
    const box = { x0: b.x - b.w / 2, x1: b.x + b.w / 2, z0: b.z - b.d / 2, z1: b.z + b.d / 2 };
    assert.ok(!inStreet(b.x, b.z), `building at ${b.x},${b.z} is in a street`);
    assert.ok(!overlaps(box, FESTA_LOT), `building at ${b.x},${b.z} on the festa's lot`);
    assert.ok(!overlaps(box, PARK), `building at ${b.x},${b.z} in the park`);
  }
});

test("the river runs between the festa and downtown: nothing built on it, the avenues bridge it", () => {
  assert.ok(BANKS.length > 30);
  assert.ok(!onWater(16, 16));
  for (const b of BUILDINGS) assert.ok(!onWater(b.x, b.z) && !onWater(b.x - b.w / 2, b.z - b.d / 2) && !onWater(b.x + b.w / 2, b.z + b.d / 2));
  for (const v of VENUES) assert.ok(!onWater(v.x, v.z));
  for (const l of LAMPS) if (onWater(l.x, l.z)) assert.ok(bridge(lineIndex(l.x)), `lamp on the water at ${l.x},${l.z}`);
  let crossing = 0;
  for (const c of CARS.slice(0, 4000)) {
    const p = carAt(c, 10);
    if (onWater(p.x, p.z) && drives(c, p)) crossing++;
    if (onWater(p.x, p.z) && drives(c, p)) assert.ok(bridge(lineIndex(p.x)));
  }
  assert.ok(crossing > 0, "cars on the bridges");
});

test("a few blocks are parks, with trees; roofs carry their plant", () => {
  assert.ok(PARKS.length > 20 && PARKS.length < BLOCKS.length * 0.08, `${PARKS.length} parks`);
  for (const b of BUILDINGS) assert.ok(!PARKS.some((p) => b.x > p.x0 && b.x < p.x1 && b.z > p.z0 && b.z < p.z1));
  assert.ok(PARK_TREES.length > 1000);
  assert.ok(ROOF_PLANT.length > BUILDINGS.length * 0.8);
});

test("a real city's numbers: thousands of buildings, mostly low, towers only downtown", () => {
  assert.ok(BUILDINGS.length > 3000, `${BUILDINGS.length} buildings`);
  const tall = BUILDINGS.filter((b) => b.h > 60);
  assert.ok(tall.length > 30 && tall.length < BUILDINGS.length * 0.08, `${tall.length} towers`);
  const median = [...BUILDINGS].map((b) => b.h).sort((a, b) => a - b)[Math.floor(BUILDINGS.length / 2)];
  assert.ok(median > 8 && median < 30, `median height ${median}`);
});

test("Ana's festa is in the middle of the city, the tennis open in its park", () => {
  assert.ok(Math.hypot(FESTA_LOT.x0 + FESTA_LOT.x1, FESTA_LOT.z0 + FESTA_LOT.z1) / 2 < 60);
  assert.ok(inside({ x: TENNIS_AT.x + 32, z: TENNIS_AT.z + 43 }, PARK));
  assert.ok(BLOCKS.length > 500);
});

test("venues are lit places off the streets, apart from each other, the festa and the open among them", () => {
  assert.ok(VENUES.length >= 60, `${VENUES.length} venues`);
  for (const v of VENUES) assert.ok(!inStreet(v.x, v.z) || v.kind === "festa", `${v.kind} at ${v.x},${v.z} is in a street`);
  for (let i = 0; i < VENUES.length; i++)
    for (let j = i + 1; j < VENUES.length; j++) assert.ok(Math.hypot(VENUES[i].x - VENUES[j].x, VENUES[i].z - VENUES[j].z) > 40);
  assert.equal(VENUES.filter((v) => v.kind === "festa").length, 1);
  assert.equal(VENUES.filter((v) => v.kind === "tennis").length, 1);
});

test("the ticks land on the tennis open first (the camera starts there), the festa last", () => {
  const order = tickOrder();
  assert.equal(order.length, VENUES.length);
  assert.equal(VENUES[order[0]].kind, "tennis");
  assert.equal(VENUES[order[order.length - 1]].kind, "festa");
  assert.equal(new Set(order).size, order.length);
});

test("street lamps line the streets; cars drive along them and wrap round", () => {
  assert.ok(LAMPS.length > 4000);
  for (const l of LAMPS.slice(0, 400)) assert.ok(inStreet(l.x, l.z) || inStreet(l.x + 1, l.z) || inStreet(l.x, l.z + 1) || inStreet(l.x - 1, l.z) || inStreet(l.x, l.z - 1));
  assert.ok(CARS.length > 1500);
  const all = streets();
  for (const c of CARS.slice(0, 300)) {
    for (const t of [0, 3.7, 40]) {
      const p = carAt(c, t);
      assert.ok(inStreet(p.x, p.z), `car on ${c.street} at ${p.x},${p.z}`);
    }
  }
  assert.ok(all.length > 40);
});
