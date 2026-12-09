/*
 * The tennis open's camera moves (storyboard shots 7, 10 and 13), each a pure function of `u`, 0 to 1 across the
 * shot, in three.js metres (X along the club's back wall, Y up, Z toward its front; the Hero world's x and y).
 * The camera focuses on its target. C1, the real clip's start frame, is shot 10's first framing: behind the back
 * grandstand's top row, high, looking over the crowd onto the centre court.
 */
import { easeInOut, lerp } from "../motion.ts";
import type { CameraKey, Vec3 } from "../festa/cameras.ts";

const mix = (a: Vec3, b: Vec3, u: number): Vec3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

/**
 * Shot 7, "1,200 a day": the swarm draws the courts, then the grandstand, then the food stalls, one beat each,
 * seen from high over the club's front right corner (a slow drift; the beat cuts are the film's, in its edit).
 */
export function shot7(u: number): CameraKey {
  return { position: mix([92, 58, 112], [86, 54, 104], u), target: mix([33, 0, 44], [34, 0, 45], u), fov: 36 };
}

/**
 * Shot 10, "The open, live": held behind the back grandstand's top row over the crowd onto the centre court (C1's
 * framing), a slow push forward; then (bass out) the camera pulls up and away.
 */
export function shot10(u: number): CameraKey {
  const push = easeInOut(Math.min(1, u / 0.7));
  const pull = easeInOut(Math.max(0, (u - 0.7) / 0.3));
  const held = mix([40.5, 10.6, 15.2], [41, 9.9, 17.0], push);
  return {
    position: mix(held, [44, 38, -12], pull),
    target: mix([43.5, 1.4, 41], [43, 0, 44], pull),
    fov: 42 + 2 * pull,
  };
}

/**
 * Shot 13, "A person answers for it": the open at dusk under rain clouds, from high over the outer court toward
 * the clubhouse (where the trophy ceremony moves), a slow drift; Marina's cursor and ring are laid over it.
 */
export function shot13(u: number): CameraKey {
  return { position: mix([72, 26, 90], [66, 23, 84], easeInOut(u)), target: mix([26, 4, 34], [23, 4, 31], easeInOut(u)), fov: 40 };
}
