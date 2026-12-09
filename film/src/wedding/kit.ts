/*
 * What every part of the garden wedding shares: the loaded assets, its materials (Poly Haven's CC0 textures
 * tinted to the Hero world's wedding palette, read from the Site's CSS, as the festa's and the tennis open's) and
 * the reveal's two clipping planes (festa/kit.ts's setWipe moves them): everything in the garden is clipped by
 * the wipe; the parkland beyond (FAR) is not, and shows once the garden has turned real.
 */
import { createContext, useContext } from "react";
import * as THREE from "three";
import { clipTo, css, HUE } from "../festa/kit";
import { surface, type Assets } from "../festa/materials";

export function gardenMaterials(assets: Assets) {
  const s = (o: Parameters<typeof surface>[1]) => surface(assets, o);
  return {
    lawn: s({ texture: "lawn", tint: css("--hw-grass-mown"), bump: 0.9 }),
    lawnFar: s({ texture: "lawn", tint: css("--hw-grass"), bump: 0.9 }),
    hedge: s({ texture: "lawn", tint: css("--hw-hedge"), bump: 1, roughness: 0.9 }),
    trunk: s({ texture: "planks", tint: css("--hw-trunk"), bump: 1 }),
    leaves: s({ texture: "lawn", tint: css("--hw-tree"), bump: 1, roughness: 0.85 }),
    leavesLight: s({ texture: "lawn", tint: css("--hw-tree-light"), bump: 1, roughness: 0.85 }),
    trunkFar: s({ texture: "planks", tint: css("--hw-trunk"), bump: 1 }),
    leavesFar: s({ texture: "lawn", tint: css("--hw-tree"), bump: 1, roughness: 0.85 }),
    leavesLightFar: s({ texture: "lawn", tint: css("--hw-tree-light"), bump: 1, roughness: 0.85 }),
    /** White painted wood: the chairs, the arch's frame. */
    paint: s({ texture: "plaster", tint: "#f3f0ea", roughness: 0.45, bump: 0.15 }),
    wood: s({ texture: "planks", tint: css("--hw-wood"), bump: 0.8 }),
    runner: s({ texture: "linen", tint: HUE.blush, bump: 0.7 }),
    linen: s({ texture: "linen", tint: "#f3efe8", bump: 0.7 }),
    canvas: s({ texture: "linen", tint: "#f1eee7", bump: 0.6 }),
    gold: s({ texture: "linen", tint: HUE.gold, bump: 0.5, roughness: 0.6 }),
    bar: s({ texture: "walnut", clearcoat: 0.4 }),
    petalPink: s({ color: "#f2b9c3", roughness: 0.6 }),
    petalBlush: s({ color: HUE.blush, roughness: 0.6 }),
    petalWhite: s({ color: "#f7f3ec", roughness: 0.6 }),
    petalRed: s({ color: HUE.flowerRed, roughness: 0.6 }),
    leaf: s({ color: "#2f4a2c", roughness: 0.6 }),
    wire: s({ color: "#141414", roughness: 0.8 }),
    /** The marquee's dance floor. */
    parquet: s({ texture: "parquet", bump: 0.6, clearcoat: 0.3 }),
    /** The tables' plates and the glasses (a pale, glossy stand-in: true glass costs a transmission pass). */
    china: s({ color: "#f7f5f0", roughness: 0.25 }),
    glass: s({ color: "#dfe7ea", roughness: 0.08, metalness: 0.1 }),
    /** The candles' flames (lit, so the bloom catches them). */
    flame: new THREE.MeshBasicMaterial({ color: new THREE.Color(HUE.bulb).multiplyScalar(6) }),
    dress: s({ texture: "velvet", tint: "#f6f1e8", roughness: 0.7, bump: 0.4 }),
    figure: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.86, metalness: 0 }),
  };
}

export type GardenMaterials = ReturnType<typeof gardenMaterials>;

/**
 * The parkland's trees: outside the wipe (they stand beyond the garden, where the wipe would show them before it
 * starts), switched on as it passes the arch. The lawn beyond (lawnFar) is clipped by the wipe like the garden, so
 * it spreads with it; it too waits for the arch, so nothing shows behind the garden's back corner while the line draws.
 */
export const FAR = ["trunkFar", "leavesFar", "leavesLightFar"] as const;

export type Garden = { assets: Assets; mats: GardenMaterials; real: THREE.Plane; wire: THREE.Plane };

/** The garden, with no wipe yet: the planes start where everything is real (a wedding with no reveal shows whole). */
export function makeGarden(assets: Assets): Garden {
  const real = new THREE.Plane(new THREE.Vector3(-1, 0, -1).normalize(), 1e4);
  const wire = new THREE.Plane(new THREE.Vector3(1, 0, 1).normalize(), -1e4);
  const mats = gardenMaterials(assets);
  for (const [name, m] of Object.entries(mats)) if (!(FAR as readonly string[]).includes(name)) clipTo(m, real);
  return { assets, mats, real, wire };
}

export const GardenContext = createContext<Garden | null>(null);
export const useGarden = () => {
  const g = useContext(GardenContext);
  if (!g) throw new Error("useGarden outside the wedding");
  return g;
};
