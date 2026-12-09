/*
 * The garden wedding's camera moves, each a pure function of `u` (0 to 1 across the shot), in three.js metres (X
 * along the aisle toward the long tables, Y up, Z across it; the Hero world's x and y). Clip C2's framing
 * (storyboard shot 12, B23): standing behind the last row of guests on the aisle's line, just above their heads,
 * looking down the blush aisle to the flower arch; a slight push forward and up (over the guests as they stand)
 * links the start frame (u = 0) to the end frame (u = 1). Shot 11 comes down into it; shot 12 holds it.
 */
import { clamp, easeInOut, lerp, smooth } from "../motion.ts";
import type { CameraKey, Vec3 } from "../festa/cameras.ts";

const mix = (a: Vec3, b: Vec3, u: number): Vec3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

/** C2: behind the last row (its chairs' backs at x 16.5), 2.1 m up, on the aisle; aimed at the arch's middle. */
export function c2(u: number): CameraKey {
  const e = easeInOut(u);
  return { position: mix([19.4, 2.1, 21], [18.8, 2.35, 21], e), target: mix([4.8, 1.45, 21], [4.8, 1.5, 21], e), fov: 38 };
}

/** Where shot 11 comes down to and shot 12 starts: behind the last row, a little higher and further back than C2. */
const BEHIND: { position: Vec3; target: Vec3 } = { position: [20.6, 2.7, 21], target: [4.8, 1.3, 21] };

/** A path through keys [u, point], smooth through every mark (motion.ts's monotone cubic on each axis). */
const path = (u: number, keys: [number, Vec3][]): Vec3 => [0, 1, 2].map((i) => smooth(u, keys.map(([k, v]) => [k, v[i]] as [number, number]))) as Vec3;

/**
 * Shot 11, "Verified in person": high over the garden's front corner while the line draws it and the Marketplace
 * cards drop in (a slow drift, the first bar), then the camera comes down behind the last row as the garden turns
 * real (the second bar): it swings onto the aisle's line while still high, then glides down along it, between the
 * strings of lights over the long tables (they run beside the aisle's line, never across it).
 */
export function shot11(u: number): CameraKey {
  return {
    position: path(u, [
      [0, [44, 26, 47]],
      [0.45, [41, 24, 44]],
      [0.75, [31, 7.5, 21.3]],
      [1, BEHIND.position],
    ]),
    target: path(u, [
      [0, [15, 0.5, 19]],
      [0.45, [15, 0.5, 19.5]],
      [0.75, [9, 1, 20.6]],
      [1, BEHIND.target],
    ]),
    fov: lerp(36, 38, easeInOut(clamp((u - 0.45) / 0.55))),
  };
}

/**
 * Shot 12, "The aisle": behind the last row as the last guests sit and the couple come down the aisle, settling
 * onto C2's start frame at the shot's middle (B23.1, where the clip cuts in), then C2's own push (the world's
 * version of the clip's bar).
 */
export const SHOT12_CUT = 0.5;
export function shot12(u: number): CameraKey {
  if (u >= SHOT12_CUT) return c2((u - SHOT12_CUT) / (1 - SHOT12_CUT));
  const e = easeInOut(u / SHOT12_CUT);
  const start = c2(0);
  return { position: mix(BEHIND.position, start.position, e), target: mix(BEHIND.target, start.target, e), fov: start.fov };
}
