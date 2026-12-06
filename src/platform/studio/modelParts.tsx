// What every 3D Studio model is made of: the scene's colours, one matte material and a box resting on the floor.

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
};

/** Bash's party colours, the ones the light rigs cycle through at night (copied from tokens.css like COLOURS: --pink, --violet, --world-blue, --teal, --yellow). */
export const PARTY_COLOURS = ["#f4a6c8", "#8b3aa1", COLOURS.worldBlue, COLOURS.canopy, "#f2d94e"];

export function Matte({ color = COLOURS.white }: { color?: string }) {
  return <meshStandardMaterial color={color} roughness={0.95} metalness={0} />;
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
