import { test } from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import { bodyMatrices, partGeometry, type PartName } from "./rig.ts";
import type { Pose } from "./crowd.ts";

const standing: Pose = {
  x: 10, y: 5, heading: 0, present: true, drop: 0, legSwing: 0, kneeL: 0, kneeR: 0, armSwing: 0,
  armRaiseL: 0, armRaiseR: 0, elbowL: 0, elbowR: 0, sway: 0, lean: 0,
};

/** The lowest and highest point of a part, placed by its matrix. */
const extent = (name: PartName, matrix: THREE.Matrix4) => {
  const box = new THREE.Box3().setFromBufferAttribute(partGeometry(name).getAttribute("position") as THREE.BufferAttribute);
  return box.applyMatrix4(matrix);
};

test("a standing figure is as tall as it should be, its feet on the floor", () => {
  const body = bodyMatrices(standing, 1.7, 0.25);
  const top = extent("head", body.head[0]).max.y;
  const feet = Math.min(...body.shin.map((s) => extent("shin", s).min.y));
  assert.ok(Math.abs(top - (0.25 + 1.7)) < 0.04, `head top at ${top}`);
  assert.ok(Math.abs(feet - 0.25) < 0.03, `feet at ${feet}`);
});

test("a figure raising both arms has its hands above its head", () => {
  const body = bodyMatrices({ ...standing, armRaiseL: 2.6, armRaiseR: 2.6 }, 1.75, 0);
  const head = extent("head", body.head[0]).max.y;
  for (const f of body.forearm) assert.ok(extent("forearm", f).max.y > head);
});

test("a figure faces its heading", () => {
  // Heading π/2 faces +y on the floor (three.js +Z): a leg swung forward moves its foot that way.
  const body = bodyMatrices({ ...standing, heading: Math.PI / 2, legSwing: 0.5 }, 1.75, 0);
  const foot = new THREE.Vector3(0, -0.4, 0).applyMatrix4(body.thigh[0]);
  assert.ok(foot.z > 5.1, `foot at z ${foot.z}`);
});
