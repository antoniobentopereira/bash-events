/*
 * The festa's camera moves (storyboard shots 4, 5 and 20), each a pure function of `u`, 0 to 1 across the shot,
 * so the build tickets can stretch them to the shot's real length. Positions are in three.js metres: X along the
 * hall's back wall (the Hero world's x), Y up, Z along the bar's wall (the Hero world's y). The camera always
 * focuses on its target (the depth of field's focus).
 */
import * as THREE from "three";
import { easeInOut, smooth } from "../motion.ts";

export type Vec3 = [number, number, number];
export type CameraKey = { position: Vec3; target: Vec3; fov: number };

/** Where a world point lands on screen (pixels) under a camera key: for the UI laid over a world. */
export function toScreen(key: CameraKey, point: THREE.Vector3Tuple, width: number, height: number) {
  // Far enough for the city seen from a kilometre and more (shot 14): `front` is only "not behind the camera".
  const cam = new THREE.PerspectiveCamera(key.fov, width / height, 0.3, 1e5);
  cam.position.set(...key.position);
  cam.lookAt(...key.target);
  cam.updateMatrixWorld();
  const p = new THREE.Vector3(...point).project(cam);
  return { x: ((p.x + 1) / 2) * width, y: ((1 - p.y) / 2) * height, front: p.z < 1 };
}

/** A path through keys [u, value] on each axis, smooth through every mark. */
const path = (u: number, keys: [number, Vec3][]): Vec3 =>
  [0, 1, 2].map((i) => smooth(u, keys.map(([k, v]) => [k, v[i]] as [number, number]))) as Vec3;

/** The hall's middle, a little above the floor: where the wide views look. */
export const HALL_CENTRE: Vec3 = [16, 0.8, 14];

/**
 * Shot 4, "Bash plans it": the camera travels along the front of the hall and rises while the swarm draws it in
 * wireframe, then dives in toward the dance floor (the wireframe becomes the 3D Studio's view).
 */
export function shot4(u: number): CameraKey {
  return {
    position: path(u, [
      [0, [40, 5, 22]],
      [0.55, [36, 13, 34]],
      [1, [27, 9.5, 27]],
    ]),
    target: path(u, [
      [0, [14, 1.2, 10]],
      [0.55, [15, 0.6, 13]],
      [1, [15.5, 1, 11.5]],
    ]),
    fov: 34 - 4 * easeInOut(u),
  };
}

/**
 * Shot 5, "See it before you pay": guest eye height among the crowd by the bar, drifting along its line, then the
 * camera rises out to the high three-quarter view of the whole hall.
 */
export function shot5(u: number): CameraKey {
  return {
    position: path(u, [
      [0, [10.6, 1.62, 23.2]],
      [0.4, [10.0, 1.65, 21.1]],
      [1, [37, 21, 37]],
    ]),
    target: path(u, [
      [0, [4.6, 1.45, 17.2]],
      [0.4, [4.4, 1.45, 15.4]],
      [1, HALL_CENTRE],
    ]),
    fov: 40 - 8 * easeInOut(u),
  };
}

/**
 * Shot 20, "Sofia's party": from behind the dance floor, over the guests' heads, a slow push toward the cake
 * table as the beams swing onto it and the sparklers light.
 */
export function shot20(u: number): CameraKey {
  return {
    position: path(u, [
      [0, [17, 3.9, 15]],
      [1, [13.5, 3.4, 12.2]],
    ]),
    target: path(u, [
      [0, [7.3, 1.8, 5.1]],
      [1, [7.1, 1.9, 4.9]],
    ]),
    fov: 36 - 3 * u,
  };
}

/**
 * Clip C5, "the dance floor" (the real clip's spare for shots 19 and 20): high in the hall's front corner, across
 * the dance floor toward the DJ stage and the two walls, the truss and its beams over the dancers; across the
 * clip the camera drifts sideways a little along the hall's edge, so the video model has only a small move to fill.
 */
export function c5(u: number): CameraKey {
  const e = easeInOut(u);
  return {
    position: path(e, [
      [0, [25.4, 5.6, 20.6]],
      [1, [26.1, 5.5, 19.9]],
    ]),
    target: path(e, [
      [0, [15.4, 0.6, 10.9]],
      [1, [15.8, 0.6, 10.5]],
    ]),
    fov: 42 - 1.5 * e,
  };
}
