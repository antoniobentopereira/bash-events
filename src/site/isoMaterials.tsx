import type { ReactNode } from "react";

/*
 * Hero 2.0's materials at lower detail, for the Site's other isometric drawings (ticket 74, critique F7): the Run
 * map's convention halls, the For agents twin and Our story's venue. The Hero world draws its own, finer set
 * (heroWorld/materials.tsx); these are simpler tiles in the same `--hw-*` colours (hero-world.css, on :root), so
 * the drawings read as the same world as the Home hero without loading it.
 *
 * Tiles are drawn in metres on the floor plan and laid onto the isometric floor by the pattern's transform:
 * x runs down-right, y down-left, at `unit` drawing units a metre. A face above the floor shows the same
 * pattern shifted, which a repeating material hides.
 */

export type IsoMaterial = "grass" | "parquet" | "carpet" | "paving" | "roof";

type Tile = { w: number; h: number; draw: ReactNode };

const fill = (name: string) => ({ fill: `var(--hw-${name})` });

const TILES: Record<IsoMaterial, Tile> = {
  // Mown grass in 4 m bands, softer than the Hero's: these drawings are small.
  grass: {
    w: 8,
    h: 8,
    draw: (
      <>
        <rect width={8} height={8} style={fill("grass")} />
        <rect width={4} height={8} style={fill("grass-mown")} opacity={0.45} />
      </>
    ),
  },
  // Boards along x, two tones, a joint between rows.
  parquet: {
    w: 2,
    h: 0.6,
    draw: (
      <>
        <rect width={2} height={0.6} style={fill("wood")} />
        <rect y={0.3} width={2} height={0.3} style={fill("wood-light")} />
        <rect y={0.27} width={2} height={0.04} style={fill("wood-joint")} />
        <rect x={0.97} y={0.3} width={0.06} height={0.3} style={fill("wood-joint")} />
      </>
    ),
  },
  // The festa's plum carpet, a small diamond every metre.
  carpet: {
    w: 1,
    h: 1,
    draw: (
      <>
        <rect width={1} height={1} style={fill("carpet")} />
        <polygon points="0.5,0.36 0.64,0.5 0.5,0.64 0.36,0.5" style={fill("carpet-motif")} />
      </>
    ),
  },
  // Stone slabs with fine joints.
  paving: {
    w: 2,
    h: 2,
    draw: (
      <>
        <rect width={2} height={2} style={fill("stone")} />
        <rect width={2} height={0.08} style={fill("stone-joint")} />
        <rect width={0.08} height={2} style={fill("stone-joint")} />
      </>
    ),
  },
  // An expo hall's metal roof: ribs every 1.5 m along y.
  roof: {
    w: 1.5,
    h: 4,
    draw: (
      <>
        <rect width={1.5} height={4} style={fill("expo-sheen")} />
        <rect width={0.12} height={4} style={fill("expo-joint")} />
      </>
    ),
  },
};

const COS = Math.cos(Math.PI / 6);

/** The pattern id of a material in one drawing's defs. */
export const isoFill = (prefix: string, material: IsoMaterial) => `url(#${prefix}-${material})`;

/**
 * The materials a drawing uses, for its `<defs>`: `unit` drawing units a metre, the floor's origin at `origin`.
 * `prefix` keeps each drawing's patterns apart (two drawings on one page may use different units).
 */
export function IsoMaterials({ prefix, unit, origin = [0, 0], use }: { prefix: string; unit: number; origin?: [number, number]; use: IsoMaterial[] }) {
  const a = COS * unit;
  const b = 0.5 * unit;
  return (
    <defs>
      {use.map((material) => {
        const tile = TILES[material];
        return (
          <pattern
            key={material}
            id={`${prefix}-${material}`}
            patternUnits="userSpaceOnUse"
            patternTransform={`matrix(${a} ${b} ${-a} ${b} ${origin[0]} ${origin[1]})`}
            width={tile.w}
            height={tile.h}
          >
            {tile.draw}
          </pattern>
        );
      })}
    </defs>
  );
}
