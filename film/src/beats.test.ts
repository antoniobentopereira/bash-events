import { test } from "node:test";
import assert from "node:assert/strict";
import { bar, beatFrame, toFrame } from "./beats.ts";

test("the storyboard's bar lines land on its frames", () => {
  assert.equal(beatFrame(1), 34); // the screen lights, 1.13 s
  assert.equal(beatFrame(8), 444); // the hats, 14.79 s
  assert.equal(beatFrame(16), 912); // the riff drop, 30.40 s
  assert.equal(beatFrame(32), 1848); // the final drop, 61.61 s (the storyboard rounds to 61.62)
});

test("beats inside a bar", () => {
  assert.equal(toFrame(bar(7, 3)), 414); // the send click, 13.81 s
  assert.ok(Math.abs(bar(15, 4) - 29.91) < 0.01); // the pickup before the drop
});
