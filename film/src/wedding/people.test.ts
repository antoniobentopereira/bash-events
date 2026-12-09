import assert from "node:assert/strict";
import { test } from "node:test";
import { partner } from "./people.ts";
import { walkEnds, type Walk } from "./plan.ts";

const WALK: Walk = { from: [17.6, 21], to: [6.2, 21], speed: 0.8, start: 0 };
const angle = (a: number, b: number) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

test("the couple walk side by side toward the arch, then turn to face each other there (as in clip C2)", () => {
  const [bride, groom] = [partner(WALK, 0.7, 1), partner(WALK, 0.7, -1)];
  const walking = bride(5);
  assert.ok(angle(walking.heading, Math.PI) < 0.2, "walks toward the arch");
  const t = walkEnds(WALK) + 1.5;
  const [b, g] = [bride(t), groom(t)];
  assert.ok(angle(b.heading, Math.atan2(g.y - b.y, g.x - b.x)) < 0.05, "the bride faces the groom");
  assert.ok(angle(g.heading, Math.atan2(b.y - g.y, b.x - g.x)) < 0.05, "the groom faces the bride");
  assert.ok(Math.hypot(b.x - g.x, b.y - g.y) < 0.75, "close enough to hold hands");
});
