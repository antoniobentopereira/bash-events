/*
 * Where each world stands on the night stage (shot 19), in the stage's metres: its origin, and its plot there.
 * Ana's festa is at the origin (its reveal's wipe is in the scene's metres, so it works unchanged); the convention
 * stands behind it, the tennis open to its left and the garden wedding to its right, as the camera sees them.
 */
import type { Vec3 } from "../festa/cameras.ts";
import type { Lot } from "./Placed.tsx";

type Spot = { at: [number, number]; lot: Lot };
const spot = (at: [number, number], local: Lot): Spot => ({ at, lot: { x0: local.x0 + at[0], x1: local.x1 + at[0], z0: local.z0 + at[1], z1: local.z1 + at[1] } });
export const SPOTS = {
  festa: spot([0, 0], { x0: -4, x1: 36, z0: -4, z1: 36 }),
  convention: spot([-225, -250], { x0: 0, x1: 150, z0: 0, z1: 196 }),
  tennis: spot([-103, 56], { x0: 0, x1: 66, z0: 0, z1: 88 }),
  wedding: spot([82, -78], { x0: 0, x1: 36, z0: 0, z1: 36 }),
};

/** The festa hall's middle (the festa world's own metres, so the stage's too). */
export const FESTA_MIDDLE: Vec3 = [16, 0, 14];
