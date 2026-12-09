/*
 * The convention's camera moves, each a pure function of `u`, 0 to 1 across the shot, in three.js metres (X along
 * the hall's back wall, Y up, Z toward the front gates: the Hero world's x, z and y). The camera focuses on its
 * target. The hall is 124 m by 171 m (x 10 to 134, z 10 to 181), 27 m high; the stage is at its back (small z).
 */
import { clamp, easeInOut, easeOut, lerp, smooth } from "../motion.ts";
import { BAR } from "../beats.ts";
import type { CameraKey, Vec3 } from "../festa/cameras.ts";

const mix = (a: Vec3, b: Vec3, u: number): Vec3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
/** A path through keys [u, point], smooth through every mark (motion.ts's monotone cubic on each axis). */
const path = (u: number, keys: [number, Vec3][]): Vec3 => [0, 1, 2].map((i) => smooth(u, keys.map(([k, v]) => [k, v[i]] as [number, number]))) as Vec3;

/**
 * Clip C3, "Run." (shot 18): high at the back of the main hall, over the audience onto the stage and its LED
 * screen; across the clip a slow push forward and a touch down, so the video model has only a small move to fill.
 */
export function c3(u: number): CameraKey {
  const e = easeInOut(u);
  return { position: mix([75, 21, 88], [75, 20.2, 84], e), target: mix([75, 3, 26], [75, 2.8, 26], e), fov: 37 };
}

/** Shot 16 (B32.2 to B33.1), "10,000 a day": the whole convention from high over its front right corner, drifting, while the line draws the halls. */
export function shot16(u: number): CameraKey {
  const e = easeInOut(u);
  return { position: mix([205, 150, 265], [190, 138, 258], e), target: mix([72, 0, 98], [74, 0, 96], e), fov: 36 };
}

/** Shot 17's "Plan." (B33.1): lower over the exhibitor hall, the line drawing the booths and artist alley. */
export function shot17plan(u: number): CameraKey {
  const e = easeInOut(u);
  return { position: mix([150, 46, 160], [143, 42, 152], e), target: mix([82, 0, 98], [80, 0, 96], e), fov: 38 };
}

/** Shot 17's "See." (B33.2): the main stage seen as the 3D Studio would show it, from over the audience's left side, the beams sweeping. */
export function shot17see(u: number): CameraKey {
  const e = easeInOut(u);
  return { position: mix([50, 10, 74], [53, 9.2, 68], e), target: mix([76, 6, 18], [76, 5.6, 18], e), fov: 38 };
}

/** How much of shot 18 clip C3 covers (two beats of four, from B34.1), and the clip's 4 s against the bar. */
export const SHOT18_CUT = 0.5;
const CLIP_SECONDS = 4;
/** C3's framing at the moment the film cuts out of the clip: the world picks it up there. */
const AT_CUT = (SHOT18_CUT * BAR) / CLIP_SECONDS;

/**
 * Shot 18, "Run." (B34.1 to B35.1): C3's push under the clip, then from where the clip is cut the camera pulls back
 * fast, up and away over the audience and out through the roof, until the whole convention lies below it, alive:
 * the beams on the audience, the streams between the halls, the queue in artist alley. It is still moving at the
 * shot's end (the storyboard's pull back runs on into shot 19).
 */
export function shot18(u: number): CameraKey {
  if (u < SHOT18_CUT) return c3((u / SHOT18_CUT) * AT_CUT);
  const v = clamp((u - SHOT18_CUT) / (1 - SHOT18_CUT));
  const start = c3(AT_CUT);
  // Quick off the mark, still going at the end.
  const e = lerp(easeOut(v), v, 0.35);
  return {
    position: path(e, [
      [0, start.position],
      [0.35, [80, 44, 120]],
      [1, [150, 175, 290]],
    ]),
    target: path(e, [
      [0, start.target],
      [0.4, [74, 0, 60]],
      [1, [74, 0, 104]],
    ]),
    fov: lerp(start.fov, 36, e),
  };
}
