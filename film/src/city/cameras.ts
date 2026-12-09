/*
 * The city's camera (storyboard shot 14), a pure function of `u`, 0 to 1 across the shot, in the city's metres
 * (plan.ts: the festa at the origin, the tennis open at TENNIS_AT). It starts exactly where shot 13 ends (the
 * tennis open at dusk, from high over its outer court), and pulls back and up over the city at night until Ana's
 * festa sits in the middle of the frame, a little above centre, the downtown towers beyond it.
 */
import type { CameraKey, Vec3 } from "../festa/cameras.ts";
import { lerp, smooth } from "../motion.ts";
import { shot13 } from "../tennis/cameras.ts";
import { TENNIS_AT } from "./plan.ts";

const path = (u: number, keys: [number, Vec3][]): Vec3 => [0, 1, 2].map((i) => smooth(u, keys.map(([k, v]) => [k, v[i]] as [number, number]))) as Vec3;
const moved = (p: Vec3): Vec3 => [p[0] + TENNIS_AT.x, p[1], p[2] + TENNIS_AT.z];

/** Where shot 13 leaves the camera, in the city's metres. */
export const FROM_DUSK = (() => {
  const k = shot13(1);
  return { position: moved(k.position), target: moved(k.target), fov: k.fov };
})();

/** Ana's festa, where the pull back ends up looking. */
export const FESTA_MIDDLE: Vec3 = [16, 0, 16];

/**
 * Shot 14, "Every one" (B28.1 to B31.1): slow off the mark (shot 13 drifts to a stop), then up and back, the
 * open shrinking into its block, the streets and the venues filling the frame, easing as the festa settles in
 * the middle. The camera turns a little as it climbs, so the pull back is a move, not a zoom.
 */
export function shot14(u: number): CameraKey {
  const e = smooth(u, [
    [0, 0],
    [0.12, 0.05],
    [0.6, 0.72],
    [1, 1],
  ]);
  return {
    position: path(e, [
      [0, FROM_DUSK.position],
      [0.3, [340, 130, 520]],
      [0.7, [470, 520, 820]],
      [1, [500, 760, 940]],
    ]),
    target: path(e, [
      [0, FROM_DUSK.target],
      [0.3, [180, 0, 280]],
      [0.7, [40, 0, 70]],
      [1, FESTA_MIDDLE],
    ]),
    fov: lerp(FROM_DUSK.fov, 38, e),
  };
}
