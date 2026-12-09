/*
 * The night stage's camera (storyboard shot 19), a pure function of `u`, 0 to 1 across the shot, in the stage's
 * metres (layout.ts's SPOTS: the festa at the origin, the convention behind it, the tennis open to its left and
 * the wedding to its right as the camera sees them). It starts exactly where shot 18 leaves the convention (its
 * fast pull back, still moving), carries on up and back until the four worlds lie below on their stage, Ana's
 * festa in the middle, then on B35.3 (halfway) pushes down into the festa as it turns real, and lands on shot
 * 20's first framing (behind the dance floor, over the guests' heads), so shot 20 runs on from it.
 */
import { shot18 } from "../convention/cameras.ts";
import type { CameraKey, Vec3 } from "../festa/cameras.ts";
import { shot20 } from "../festa/cameras.ts";
import { lerp, smooth } from "../motion.ts";
import { SPOTS } from "./layout.ts";

const [cx, cz] = SPOTS.convention.at;
const onStage = (p: Vec3): Vec3 => [p[0] + cx, p[1], p[2] + cz];

const path = (u: number, keys: [number, Vec3][]): Vec3 => [0, 1, 2].map((i) => smooth(u, keys.map(([k, v]) => [k, v[i]] as [number, number]))) as Vec3;

/** Where shot 18 leaves the camera, on the stage. */
export const FROM_CONVENTION = (() => {
  const k = shot18(1);
  return { position: onStage(k.position), target: onStage(k.target), fov: k.fov };
})();

/** The wide view of all four worlds, and when the push into the festa starts (B35.3: two beats of four). */
const WIDE: CameraKey = { position: [215, 255, 235], target: [-55, 0, -45], fov: 36 };
export const PUSH_FROM = 0.5;

/**
 * Shot 19, "All at once" (B35.1 to B36.1). Up and back from the convention (fast, carrying shot 18's speed, then
 * easing), the four worlds settling on their stage by about a third of the shot; a held breath; then from B35.3
 * the push down into the festa, accelerating, and braking onto shot 20's first framing.
 */
export function shot19(u: number): CameraKey {
  const end = shot20(0);
  if (u < PUSH_FROM) {
    // Leave at the speed shot 18 had (its last stretch is a straight-ish line), ease into the wide view.
    const v = u / PUSH_FROM;
    const e = smooth(v, [
      [0, 0],
      [0.15, 0.3],
      [0.7, 0.97],
      [1, 1],
    ]);
    return {
      position: path(e, [
        [0, FROM_CONVENTION.position],
        [0.5, [90, 260, 140]],
        [1, WIDE.position],
      ]),
      target: path(e, [
        [0, FROM_CONVENTION.target],
        [1, WIDE.target],
      ]),
      fov: lerp(FROM_CONVENTION.fov, WIDE.fov, e),
    };
  }
  const v = (u - PUSH_FROM) / (1 - PUSH_FROM);
  const e = smooth(v, [
    [0, 0],
    [0.55, 0.62],
    [1, 1],
  ]);
  return {
    position: path(e, [
      [0, WIDE.position],
      [0.55, [70, 60, 70]],
      [1, end.position],
    ]),
    target: path(e, [
      [0, WIDE.target],
      [0.5, [10, 0, 8]],
      [1, end.target],
    ]),
    fov: lerp(WIDE.fov, end.fov, e),
  };
}

/** How much tilt-shift the lens has: full over the stage, none once it is down in the festa (shot 20's own lens). */
export const tiltAt = (u: number) => 1 - smooth(u, [
  [0, 0],
  [PUSH_FROM + 0.1, 0],
  [0.95, 1],
  [1, 1],
]);
