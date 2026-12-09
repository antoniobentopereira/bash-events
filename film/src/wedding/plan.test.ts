import assert from "node:assert/strict";
import { test } from "node:test";
import { arrival, arrivalAt, CHAIR, rise, seatPath, seats, walkAt, walkEnds, type Ceremony, type Walk } from "./plan.ts";

/** The Hero world's ceremony (scene.ts, WEDDING): rows from x 8 to 16, the aisle on y 21, the runner 1.2 m wide. */
const PLAN: Ceremony = { firstRow: 8, lastRow: 16, aisleY: 21, runnerHalf: 0.6, perSide: 6 };
const WALK: Walk = { from: [17.6, 21], to: [6.4, 21], speed: 0.8, start: 0 };

test("the chairs seat about a hundred of the 150 guests, in rows facing the arch", () => {
  const all = seats(PLAN);
  assert.ok(all.length >= 100, `${all.length} seats`);
  for (const s of all) {
    assert.ok(s.x >= PLAN.firstRow && s.x <= PLAN.lastRow + CHAIR.side, `a row at x ${s.x}`);
    assert.equal(s.facing, Math.PI);
  }
});

test("no chair stands on the runner, and no two chairs overlap", () => {
  const all = seats(PLAN);
  for (const s of all) assert.ok(Math.abs(s.y - PLAN.aisleY) - CHAIR.side / 2 > PLAN.runnerHalf, `a chair on the runner at y ${s.y}`);
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++) {
      const [a, b] = [all[i], all[j]];
      assert.ok(Math.abs(a.x - b.x) >= CHAIR.side || Math.abs(a.y - b.y) >= CHAIR.side, `chairs ${i} and ${j} overlap`);
    }
});

test("the couple walk down the aisle to the arch and stop there", () => {
  const at0 = walkAt(WALK, 0);
  assert.deepEqual([at0.x, at0.y], WALK.from);
  let last = at0.x;
  for (let t = 0.5; t < 30; t += 0.5) {
    const p = walkAt(WALK, t);
    assert.equal(p.y, PLAN.aisleY);
    assert.ok(p.x <= last, "never walks back");
    assert.ok(p.x >= WALK.to[0], "never walks past the arch");
    last = p.x;
  }
  const end = walkAt(WALK, 30);
  assert.equal(end.x, WALK.to[0]);
  assert.ok(end.arrived);
  assert.ok(!walkAt(WALK, 5).arrived);
});

test("the guests stand up one by one, each within a second and a half", () => {
  assert.equal(rise(0, 10, 0.3), 0);
  assert.equal(rise(20, 10, 0.3), 1);
  const halfway = [0.1, 0.4, 0.7, 0.95].map((seed) => rise(10.6, 10, seed));
  assert.ok(new Set(halfway).size > 1, "everyone rises at the same moment");
  for (const seed of [0, 0.5, 0.99]) assert.equal(rise(11.6, 10, seed), 1);
});

test("a late guest walks round the rows and along the legroom to their chair, never through a chair", () => {
  const all = seats(PLAN);
  const outermost = all.filter((s) => Math.abs(s.y - PLAN.aisleY) > 3);
  assert.ok(outermost.length >= 16, `${outermost.length} outermost seats`);
  for (const seat of outermost) {
    const path = seatPath(PLAN, seat);
    assert.ok(path[0][0] > PLAN.lastRow + CHAIR.side, "starts behind the last row");
    const [lx, ly] = path[path.length - 1];
    assert.equal(ly, seat.y);
    assert.ok(lx < seat.x - CHAIR.side / 2, "ends in the legroom in front of the chair");
    for (let i = 0; i < path.length - 1; i++)
      for (let u = 0; u <= 1; u += 0.02) {
        const x = path[i][0] + (path[i + 1][0] - path[i][0]) * u;
        const y = path[i][1] + (path[i + 1][1] - path[i][1]) * u;
        for (const c of all) assert.ok(Math.abs(x - c.x) > CHAIR.side / 2 + 0.03 || Math.abs(y - c.y) > CHAIR.side / 2 + 0.03, `walks through the chair at ${c.x}, ${c.y}`);
      }
  }
});

test("a late guest is away, then walks, then sits down facing the arch, by the time asked", () => {
  const seat = seats(PLAN).find((s) => s.y > PLAN.aisleY + 3)!;
  const a = arrival(PLAN, seat, 5, 1.1);
  assert.ok(!arrivalAt(a, a.start - 0.1).present, "there before setting off");
  const mid = arrivalAt(a, (a.start + a.seated) / 2);
  assert.ok(mid.present && mid.sit < 1);
  const done = arrivalAt(a, 5);
  assert.equal(done.sit, 1);
  assert.deepEqual([done.x, done.y], [seat.x, seat.y]);
  assert.equal(done.heading, seat.facing);
  assert.ok(a.seated <= 5 + 1e-9);
  assert.ok(arrivalAt(a, a.seated - 0.5).sit < 1, "sitting takes a moment");
});

test("the walk ends when the couple reach the arch", () => {
  const end = walkEnds(WALK);
  assert.ok(!walkAt(WALK, end - 0.05).arrived);
  assert.ok(walkAt(WALK, end).arrived);
});
