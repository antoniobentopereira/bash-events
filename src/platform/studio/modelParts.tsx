// What every 3D Studio model is made of: the scene's colours, one matte material and a box resting on the floor.

import { useThree } from "@react-three/fiber";
import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from "react";
import { Matrix4, MeshStandardMaterial, type InstancedMesh } from "three";

/**
 * The scene's colours: Bash's palette for the model (copied from src/styles/tokens.css, which WebGL cannot read;
 * keep them in step), Sofia's moodboard (blush, ivory, gold; DESIGN.md) for the decoration. The floor is a step
 * greyer than paper so the white volumes stand out. The venue twins' few materials take palette colours too:
 * lawns tint teal, trees teal, pool and sea world blue, sand tint yellow, brick peach.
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
  sea: "#4c97de",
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

/**
 * One matte material per colour, highlight and opacity, shared by every part that wears it (audit N2: hundreds of
 * parts, a handful of materials). They live as long as the page: a few small objects, made the first time asked for.
 */
const materials = new Map<string, MeshStandardMaterial>();

function matte(color: string, highlighted = false, opacity = 1): MeshStandardMaterial {
  const key = `${color}|${highlighted}|${opacity}`;
  let material = materials.get(key);
  if (!material) {
    material = new MeshStandardMaterial({
      color: highlighted ? SELECTED_COLOUR : color,
      emissive: highlighted ? SELECTED_COLOUR : "#000000",
      emissiveIntensity: highlighted ? 0.35 : 0,
      roughness: 0.95,
      metalness: 0,
      transparent: opacity < 1,
      opacity,
      depthWrite: opacity === 1,
    });
    materials.set(key, material);
  }
  return material;
}

/** The shared matte material for a part, in the selection colour while its feature is selected. */
export function Matte({ color = COLOURS.white, opacity = 1 }: { color?: string; opacity?: number }) {
  const highlighted = useContext(Highlighted);
  // A primitive is never disposed by react-three-fiber, so the shared material outlives any one part.
  return <primitive object={matte(color, highlighted, opacity)} attach="material" />;
}

/** A box resting at height y (the floor by default) at (x, z). */
export function Block({
  x,
  z,
  w,
  h,
  d,
  y = 0,
  color,
  opacity,
}: {
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  y?: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <mesh position={[x, y + h / 2, z]}>
      <boxGeometry args={[w, h, d]} />
      <Matte color={color} opacity={opacity} />
    </mesh>
  );
}

/** Where one copy of a repeated part stands, and its turn about the vertical. */
export interface Placement {
  x: number;
  y: number;
  z: number;
  turn?: number;
}

/**
 * Many copies of one part (the chairs, the table tops, the centrepieces) drawn in one go, in one material: the
 * scene's biggest saving (audit N2). Clicking any copy is a click on the part.
 */
export function Repeated({ at, color = COLOURS.white, children }: { at: Placement[]; color?: string; children: ReactNode }) {
  const mesh = useRef<InstancedMesh>(null);
  const invalidate = useThree((state) => state.invalidate);
  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const place = new Matrix4();
    const turn = new Matrix4();
    at.forEach((p, i) => m.setMatrixAt(i, place.makeTranslation(p.x, p.y, p.z).multiply(turn.makeRotationY(p.turn ?? 0))));
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
    invalidate();
  }, [at, invalidate]);
  if (at.length === 0) return null;
  return (
    // A new mesh when the count changes, since an instanced mesh's size is fixed.
    <instancedMesh key={at.length} ref={mesh} args={[undefined, undefined, at.length]}>
      {children}
      <Matte color={color} />
    </instancedMesh>
  );
}
