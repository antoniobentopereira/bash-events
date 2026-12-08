// What every 3D Studio model is made of: the scene's colours, one matte material and a box resting on the floor.

import { useThree } from "@react-three/fiber";
import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from "react";
import { CanvasTexture, Matrix4, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, type InstancedMesh } from "three";

/**
 * The scene's colours: Bash's palette for the model (copied from src/styles/tokens.css, which WebGL cannot read;
 * keep them in step), Sofia's moodboard (blush, ivory, gold; DESIGN.md) for the decoration, and Hero 2.0's festa
 * materials (copied from src/styles/hero-world.css, the --hw-* colours; ticket 71, critique F2): a plum carpet
 * under a parquet dance floor, white tablecloths, wood, mown grass and deep green trees, never teal, which is the
 * suppliers Agent's colour.
 */
export const COLOURS = {
  night: "#0e1632",
  paper: "#f6f8fc",
  white: "#ffffff",
  mist: "#c3d3ec",
  worldBlue: "#4c97de",
  deepBlue: "#255191",
  red: "#e0193f",
  pink: "#f4a6c8",
  peach: "#f5c28e",
  violet: "#8b3aa1",
  /** A lighter violet for the guests' dots only: Bash's violet all but vanishes on the night carpet. */
  lilac: "#b86fcb",
  teal: "#2ec4b6",
  concrete: "#8794b4",
  slate: "#3c4566",
  grass: "#2b6a4f",
  grassMown: "#32795a",
  tree: "#22573f",
  treeLight: "#3a7f59",
  trunk: "#6b4a33",
  stone: "#d9d0c0",
  carpet: "#4f2d4e",
  carpetMotif: "#6e4566",
  wood: "#a8714a",
  woodLight: "#b57d55",
  woodJoint: "#8a5a39",
  bulb: "#ffe3a3",
  window: "#ffd88a",
  flowerRed: "#d2344f",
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
export const PARTY_COLOURS = [COLOURS.pink, COLOURS.violet, COLOURS.worldBlue, COLOURS.teal, COLOURS.yellow];

/**
 * The guests' colours, as the Hero world's crowd dots (pink, peach, world blue, a lighter violet, mist; deep blue
 * and magenta vanish at night). As many as studioPeople's CROWD_TONES.
 */
export const CROWD_COLOURS = [COLOURS.pink, COLOURS.peach, COLOURS.worldBlue, COLOURS.lilac, COLOURS.mist];

/**
 * The patterns drawn in code (no image is downloaded), each one tile of `size` metres: the festa's plum carpet
 * with a small diamond every metre, and the parquet's 2 m boards in two tones with darker joints (Hero 2.0's
 * `materials.tsx`).
 */
type PatternKind = "carpet" | "parquet";
const PATTERN_TILE: Record<PatternKind, [number, number]> = { carpet: [1, 1], parquet: [2, 0.5] };

function drawPattern(kind: PatternKind): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  if (kind === "carpet") {
    canvas.width = canvas.height = 64;
    ctx.fillStyle = COLOURS.carpet;
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = COLOURS.carpetMotif;
    ctx.beginPath();
    ctx.moveTo(32, 24);
    ctx.lineTo(40, 32);
    ctx.lineTo(32, 40);
    ctx.lineTo(24, 32);
    ctx.fill();
  } else {
    // 2 m by 0.5 m: two rows of boards, the second offset by half a board.
    canvas.width = 256;
    canvas.height = 64;
    ctx.fillStyle = COLOURS.wood;
    ctx.fillRect(0, 0, 256, 32);
    ctx.fillStyle = COLOURS.woodLight;
    ctx.fillRect(0, 32, 256, 32);
    ctx.fillStyle = COLOURS.woodJoint;
    ctx.fillRect(0, 30, 256, 3);
    ctx.fillRect(0, 62, 256, 2);
    ctx.fillRect(252, 0, 4, 32);
    ctx.fillRect(126, 32, 4, 32);
  }
  return canvas;
}

const patterns = new Map<string, CanvasTexture>();

/** A pattern laid over a surface `w` by `d` metres, tile by tile (one texture per pattern and size, shared). */
export function pattern(kind: PatternKind, w: number, d: number): CanvasTexture {
  const key = `${kind}|${w}|${d}`;
  let texture = patterns.get(key);
  if (!texture) {
    const base = [...patterns.entries()].find(([k]) => k.startsWith(kind + "|"))?.[1];
    texture = base ? (base.clone() as CanvasTexture) : new CanvasTexture(drawPattern(kind));
    texture.wrapS = texture.wrapT = RepeatWrapping;
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    const [tw, td] = PATTERN_TILE[kind];
    texture.repeat.set(w / tw, d / td);
    texture.needsUpdate = true;
    patterns.set(key, texture);
  }
  return texture;
}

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
