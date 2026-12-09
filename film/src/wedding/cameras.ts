/*
 * The garden wedding's camera, as a pure function of `u` (0 to 1), in three.js metres (X along the aisle toward
 * the long tables, Y up, Z across it; the Hero world's x and y). Clip C2's framing (storyboard shot 12, B23):
 * standing behind the last row of guests on the aisle's line, just above their heads, looking down the blush
 * aisle to the flower arch; a slight push forward and up (over the guests as they stand) links the start frame
 * (u = 0) to the end frame (u = 1).
 */
import { easeInOut, lerp } from "../motion.ts";
import type { CameraKey, Vec3 } from "../festa/cameras.ts";

const mix = (a: Vec3, b: Vec3, u: number): Vec3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

/** C2: behind the last row (its chairs' backs at x 16.5), 2.1 m up, on the aisle; aimed at the arch's middle. */
export function c2(u: number): CameraKey {
  const e = easeInOut(u);
  return { position: mix([19.4, 2.1, 21], [18.8, 2.35, 21], e), target: mix([4.8, 1.45, 21], [4.8, 1.5, 21], e), fov: 38 };
}
