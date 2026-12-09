/*
 * The convention's camera moves, each a pure function of `u`, 0 to 1 across the shot, in three.js metres (X along
 * the hall's back wall, Y up, Z toward the gates: the Hero world's x, z and y). The camera focuses on its target.
 */
import { easeInOut, lerp } from "../motion.ts";
import type { CameraKey, Vec3 } from "../festa/cameras.ts";

const mix = (a: Vec3, b: Vec3, u: number): Vec3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

/**
 * Clip C3, "Run." (shot 18): high at the back of the main hall, over the audience onto the stage and its LED
 * screen; across the clip a slow push forward and a touch down, so the video model has only a small move to fill.
 */
export function c3(u: number): CameraKey {
  const e = easeInOut(u);
  return { position: mix([75, 21, 88], [75, 20.2, 84], e), target: mix([75, 3, 26], [75, 2.8, 26], e), fov: 37 };
}
