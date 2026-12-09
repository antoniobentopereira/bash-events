/*
 * What every part of the garden wedding shares: the loaded assets and its materials (Poly Haven's CC0 textures
 * tinted to the Hero world's wedding palette, read from the Site's CSS, as the festa's and the tennis open's).
 * A blockout for clip C2's frames, so no reveal: nothing is clipped.
 */
import { createContext, useContext } from "react";
import * as THREE from "three";
import { css, HUE } from "../festa/kit";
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
    dress: s({ texture: "velvet", tint: "#f6f1e8", roughness: 0.7, bump: 0.4 }),
    figure: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.86, metalness: 0 }),
  };
}

export type GardenMaterials = ReturnType<typeof gardenMaterials>;
export type Garden = { assets: Assets; mats: GardenMaterials };
export const makeGarden = (assets: Assets): Garden => ({ assets, mats: gardenMaterials(assets) });

export const GardenContext = createContext<Garden | null>(null);
export const useGarden = () => {
  const g = useContext(GardenContext);
  if (!g) throw new Error("useGarden outside the wedding");
  return g;
};
