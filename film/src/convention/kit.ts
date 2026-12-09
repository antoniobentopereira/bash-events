/*
 * What every part of the convention shares: the loaded assets and its materials (Poly Haven's CC0 textures tinted
 * dark, as a hall is under show light), read through a context as the festa's and the tennis open's are.
 */
import { createContext, useContext } from "react";
import * as THREE from "three";
import { HUE } from "../festa/kit";
import { surface, type Assets } from "../festa/materials";

/**
 * The LED screen's picture: an abstract wash of the Hero world's colours (soft glows on deep blue, no shapes,
 * nothing a model could read as text or a logo), drawn once in code.
 */
function screenTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 288;
  const g = c.getContext("2d")!;
  const base = g.createLinearGradient(0, 0, 1024, 288);
  base.addColorStop(0, "#1a1f6e");
  base.addColorStop(0.5, "#3a1a78");
  base.addColorStop(1, "#16246a");
  g.fillStyle = base;
  g.fillRect(0, 0, 1024, 288);
  const glow = (x: number, y: number, r: number, colour: string) => {
    const s = g.createRadialGradient(x, y, 0, x, y, r);
    s.addColorStop(0, colour);
    s.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = s;
    g.fillRect(0, 0, 1024, 288);
  };
  g.globalCompositeOperation = "lighter";
  glow(250, 170, 330, "rgba(255, 70, 140, 0.75)");
  glow(770, 120, 360, "rgba(60, 140, 255, 0.8)");
  glow(520, 260, 260, "rgba(255, 190, 80, 0.45)");
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function conventionMaterials(assets: Assets) {
  const s = (o: Parameters<typeof surface>[1]) => surface(assets, o);
  return {
    floor: s({ texture: "concrete", tint: "#3e3c3b", bump: 0.6, roughness: 0.75 }),
    slate: s({ texture: "concrete", tint: "#2a2c33", bump: 0.6, roughness: 1 }),
    wall: s({ texture: "plaster", tint: "#3a3b42", bump: 0.5 }),
    roof: s({ texture: "roof", tint: "#24262c", metalness: 0.4, roughness: 0.6, bump: 0.6 }),
    deck: s({ texture: "carpet", tint: "#17181f", bump: 0.8 }),
    black: s({ texture: "metal", tint: "#141519", metalness: 0.3, roughness: 0.55, bump: 0.3 }),
    steel: s({ texture: "metal", tint: "#9a9ea6", metalness: 1, roughness: 0.38, bump: 0.3 }),
    lip: s({ texture: "linen", tint: HUE.red, bump: 0.6 }),
    fabricRed: s({ texture: "linen", tint: HUE.red, bump: 0.6 }),
    fabricBlue: s({ texture: "linen", tint: HUE.worldBlue, bump: 0.6 }),
    fabricYellow: s({ texture: "linen", tint: HUE.yellow, bump: 0.6 }),
    screen: new THREE.MeshBasicMaterial({ map: screenTexture(), color: new THREE.Color(2.2, 2.2, 2.2) }),
    figure: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.86, metalness: 0 }),
  };
}

export type ConventionMaterials = ReturnType<typeof conventionMaterials>;
export type Convention = { assets: Assets; mats: ConventionMaterials };

export const makeConvention = (assets: Assets): Convention => ({ assets, mats: conventionMaterials(assets) });

export const ConventionContext = createContext<Convention | null>(null);
export const useConvention = () => {
  const c = useContext(ConventionContext);
  if (!c) throw new Error("useConvention outside the convention");
  return c;
};
