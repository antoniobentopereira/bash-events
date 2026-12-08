import type { ReactNode } from "react";
import { STAGE } from "../HeroStage";
import { floorUnit, HEIGHT_SCALE, type Material } from "./scene";

/*
 * Hero 2.0's materials: SVG patterns drawn in code, no image textures (spec "Polish and publish (stage 8)").
 * Each is drawn in metres on the floor plan and laid onto the isometric floor by its pattern transform, at the
 * height of the face it covers and starting at that face's corner, so stripes and seat rows line up with the
 * shape's edges. Colours are the `--hw-*` variables in hero-world.css.
 */

type Tile = { w: number; h: number; draw: ReactNode };

const fill = (name: string) => ({ fill: `var(--hw-${name})` });

const TILES: Record<Material, Tile> = {
  // Mown grass: 4 m bands, light and dark, across the lawn.
  grass: {
    w: 8,
    h: 8,
    draw: (
      <>
        <rect width={8} height={8} style={fill("grass")} />
        <rect width={4} height={8} style={fill("grass-mown")} />
      </>
    ),
  },
  // Clay brushed along the court.
  clay: {
    w: 4,
    h: 1,
    draw: (
      <>
        <rect width={4} height={1} style={fill("clay")} />
        <rect y={0.45} width={4} height={0.08} style={fill("clay-brush")} />
      </>
    ),
  },
  // Square stone slabs with fine joints.
  paving: {
    w: 1.5,
    h: 1.5,
    draw: (
      <>
        <rect width={1.5} height={1.5} style={fill("stone")} />
        <rect width={1.5} height={0.07} style={fill("stone-joint")} />
        <rect width={0.07} height={1.5} style={fill("stone-joint")} />
      </>
    ),
  },
  // A row of seats every 1.5 m, facing +y (the seat backs on the far side), a seat every 0.6 m.
  "seats-x": {
    w: 0.6,
    h: 1.5,
    draw: (
      <>
        <rect width={0.6} height={1.5} style={fill("concrete")} />
        <rect x={0.07} y={0.2} width={0.46} height={0.22} style={fill("seat-back")} />
        <rect x={0.07} y={0.42} width={0.46} height={0.5} style={fill("seat")} />
      </>
    ),
  },
  // The same rows facing +x.
  "seats-y": {
    w: 1.5,
    h: 0.6,
    draw: (
      <>
        <rect width={1.5} height={0.6} style={fill("concrete")} />
        <rect x={0.2} y={0.07} width={0.22} height={0.46} style={fill("seat-back")} />
        <rect x={0.42} y={0.07} width={0.5} height={0.46} style={fill("seat")} />
      </>
    ),
  },
  // Boards along x, 0.25 m wide and 2 m long, every other row's joints halfway along.
  parquet: {
    w: 2,
    h: 0.5,
    draw: (
      <>
        <rect width={2} height={0.5} style={fill("wood")} />
        <rect y={0.25} width={2} height={0.25} style={fill("wood-light")} />
        <rect y={0.23} width={2} height={0.03} style={fill("wood-joint")} />
        <rect y={0.48} width={2} height={0.03} style={fill("wood-joint")} />
        <rect x={1.98} width={0.04} height={0.25} style={fill("wood-joint")} />
        <rect x={0.98} y={0.25} width={0.04} height={0.25} style={fill("wood-joint")} />
      </>
    ),
  },
  // A plum carpet with a small lighter diamond every metre.
  carpet: {
    w: 1,
    h: 1,
    draw: (
      <>
        <rect width={1} height={1} style={fill("carpet")} />
        <polygon points="0.5,0.38 0.62,0.5 0.5,0.62 0.38,0.5" style={fill("carpet-motif")} />
      </>
    ),
  },
  // An expo hall's floor: 6 m tiles with fine joints, a lighter sheen on every other one.
  tiles: {
    w: 12,
    h: 12,
    draw: (
      <>
        <rect width={12} height={12} style={fill("expo")} />
        <rect width={6} height={6} style={fill("expo-sheen")} />
        <rect x={6} y={6} width={6} height={6} style={fill("expo-sheen")} />
        <rect width={12} height={0.15} style={fill("expo-joint")} />
        <rect y={6} width={12} height={0.15} style={fill("expo-joint")} />
        <rect width={0.15} height={12} style={fill("expo-joint")} />
        <rect x={6} width={0.15} height={12} style={fill("expo-joint")} />
      </>
    ),
  },
};

/** One use of a material: on a face at height `z`, its tiles starting at the floor point `x`, `y`. */
export type MaterialUse = { material: Material; x: number; y: number; z: number };

/** The pattern id for a use of a material in the scene at `sceneIndex`: one pattern per material, height and corner. */
export function materialId(sceneIndex: number, use: MaterialUse) {
  const n = (v: number) => Math.round(v * 100);
  return `hw-m${sceneIndex}-${use.material}-${n(use.x)}-${n(use.y)}-${n(use.z)}`;
}

/** The patterns a scene uses, for its `<defs>`. */
export function MaterialDefs({ sceneIndex, floor, uses }: { sceneIndex: number; floor: number; uses: MaterialUse[] }) {
  const unit = floorUnit(floor);
  const seen = new Set<string>();
  return (
    <defs>
      {uses.map((use) => {
        const id = materialId(sceneIndex, use);
        if (seen.has(id)) return null;
        seen.add(id);
        const tile = TILES[use.material];
        // Floor metres to stage units, as `project` in scene.ts: x runs down-right, y down-left, z lifts the face.
        const transform = `matrix(${unit} ${unit / 2} ${-unit} ${unit / 2} ${STAGE.width / 2} ${-use.z * unit * HEIGHT_SCALE})`;
        return (
          <pattern key={id} id={id} patternUnits="userSpaceOnUse" patternTransform={transform} x={use.x} y={use.y} width={tile.w} height={tile.h}>
            {tile.draw}
          </pattern>
        );
      })}
    </defs>
  );
}
