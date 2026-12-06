// What every 3D Studio model is made of: the scene's colours, one matte material and a box resting on the floor.

import { createContext, useContext } from "react";

/**
 * The scene's colours: Bash's palette for the model (copied from src/styles/tokens.css, which WebGL cannot read;
 * keep them in step), Sofia's moodboard (blush, ivory, gold; DESIGN.md) for the decoration. The floor is a step
 * greyer than paper so the white volumes stand out. The venue twins' few materials take palette colours too:
 * lawns tint teal, trees teal, pool world blue, sea deep blue, sand tint yellow, brick peach.
 */
export const COLOURS = {
  night: "#0e1632",
  paper: "#f6f8fc",
  white: "#ffffff",
  floor: "#dfe6f1",
  mist: "#c3d3ec",
  worldBlue: "#4c97de",
  deepBlue: "#255191",
  lawn: "#d5f3f0",
  canopy: "#2ec4b6",
  pool: "#4c97de",
  sea: "#255191",
  sand: "#fcf4ca",
  brick: "#f5c28e",
  blush: "#e3aeb0",
  ivory: "#f3ead8",
  gold: "#c9a45c",
  yellow: "#f2d94e",
};

/** Bash's party colours, the ones the light rigs cycle through at night (copied from tokens.css like COLOURS: --pink, --violet, --world-blue, --teal, --yellow). */
export const PARTY_COLOURS = ["#f4a6c8", "#8b3aa1", COLOURS.worldBlue, COLOURS.canopy, COLOURS.yellow];

/**
 * The selected feature's colour (ticket 45): Bash's yellow, lit from within a little so it still reads at night.
 * Every Matte part of the selected feature's objects takes it.
 */
export const SELECTED_COLOUR = COLOURS.yellow;

/** True inside the objects of the feature the visitor selected (StudioCanvas's Selectable provides it). */
export const Highlighted = createContext(false);

export function Matte({ color = COLOURS.white }: { color?: string }) {
  const highlighted = useContext(Highlighted);
  return (
    <meshStandardMaterial
      color={highlighted ? SELECTED_COLOUR : color}
      emissive={highlighted ? SELECTED_COLOUR : "#000000"}
      emissiveIntensity={highlighted ? 0.35 : 0}
      roughness={0.95}
      metalness={0}
    />
  );
}

/** A box resting at height y (the floor by default) at (x, z). */
export function Block({ x, z, w, h, d, y = 0, color }: { x: number; z: number; w: number; h: number; d: number; y?: number; color?: string }) {
  return (
    <mesh position={[x, y + h / 2, z]}>
      <boxGeometry args={[w, h, d]} />
      <Matte color={color} />
    </mesh>
  );
}
