/*
 * What every part of the festa shares: the loaded assets, its materials (the Hero world's palette on real
 * textures), and the reveal's two clipping planes: the realistic room shows on one side of the wipe and the
 * wireframe on the other (reveal.ts moves them).
 */
import { createContext, useContext } from "react";
import * as THREE from "three";
import { surface, type Assets } from "./materials";
import "../theme"; // the Site's tokens and the Hero world's palette, as CSS variables

/** A CSS colour variable's value (three.js needs the colour itself, not var(--...)). */
export const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/**
 * The Site's and the Hero world's colours (src/styles/tokens.css and hero-world.css), read from the CSS rather
 * than copied, so a token changed on the Site changes the film too.
 */
export const HUE = {
  get night() { return css("--night-blue"); },
  get red() { return css("--bash-red"); },
  get mist() { return css("--mist"); },
  get pink() { return css("--pink"); },
  get yellow() { return css("--yellow"); },
  get worldBlue() { return css("--world-blue"); },
  get violet() { return css("--violet"); },
  get magenta() { return css("--magenta"); },
  get carpet() { return css("--hw-carpet"); },
  get blush() { return css("--hw-blush"); },
  get gold() { return css("--hw-gold"); },
  get bulb() { return css("--hw-bulb"); },
  get flowerRed() { return css("--hw-flower-red"); },
};

export function festaMaterials(assets: Assets) {
  const s = (o: Parameters<typeof surface>[1]) => surface(assets, o);
  return {
    // The dark ground the hall stands on: unlit, so the beams and lamps never light the blueprint around it.
    void: new THREE.MeshBasicMaterial({ color: "#0a1028" }),
    carpet: s({ texture: "carpet", tint: HUE.carpet, bump: 0.8 }),
    parquet: s({ texture: "parquet", clearcoat: 0.7 }),
    plaster: s({ texture: "plaster", tint: "#a99a8c", bump: 0.5 }),
    drape: s({ texture: "velvet", tint: HUE.blush, roughness: 0.75, bump: 0.6 }),
    linen: s({ texture: "linen", tint: "#f3efe8", bump: 0.7 }),
    blushLinen: s({ texture: "linen", tint: "#efc4c8", bump: 0.7 }),
    walnut: s({ texture: "walnut", clearcoat: 0.45 }),
    brass: s({ texture: "metal", tint: HUE.gold, metalness: 1, roughness: 0.3, bump: 0.25 }),
    steel: s({ texture: "metal", tint: "#c4c8d0", metalness: 1, roughness: 0.38, bump: 0.3 }),
    black: s({ texture: "metal", tint: "#141519", metalness: 0.3, roughness: 0.55, bump: 0.3 }),
    stage: s({ texture: "carpet", tint: "#17181f", bump: 0.8 }),
    stone: s({ texture: "plaster", tint: "#f1ede6", roughness: 0.25, bump: 0.15, clearcoat: 0.6 }),
    fondantPink: s({ texture: "plaster", tint: "#f0b6c4", roughness: 0.55, bump: 0.12 }),
    fondantWhite: s({ texture: "plaster", tint: "#f7f2ec", roughness: 0.55, bump: 0.12 }),
    rubber: s({ color: "#0c0c0e", roughness: 0.8 }),
    china: s({ color: "#f7f5f1", roughness: 0.18 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.05, transparent: true, opacity: 0.28, metalness: 0, clearcoat: 1 }),
    bottle: new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.12, transparent: true, opacity: 0.85, clearcoat: 1 }),
    petal: s({ color: "#ffffff", roughness: 0.65 }),
    leaf: s({ color: "#2f4a2c", roughness: 0.6 }),
    figure: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.86, metalness: 0 }),
  };
}

export type FestaMaterials = ReturnType<typeof festaMaterials>;

export type Festa = {
  assets: Assets;
  mats: FestaMaterials;
  /** Clips away what is past the wipe (for the realistic room), and what is before it (for the wireframe). */
  real: THREE.Plane;
  wire: THREE.Plane;
};

/** Clip a material by the reveal (and its shadows with it). */
export function clipTo(m: THREE.Material, plane: THREE.Plane) {
  m.clippingPlanes = [plane];
  m.clipShadows = true;
  return m;
}

export function makeFesta(assets: Assets): Festa {
  const real = new THREE.Plane(new THREE.Vector3(-1, 0, -1).normalize(), 0);
  const wire = new THREE.Plane(new THREE.Vector3(1, 0, 1).normalize(), 0);
  const mats = festaMaterials(assets);
  for (const m of Object.values(mats)) clipTo(m, real);
  // The dark ground around the hall stays: the wireframe is drawn on it.
  mats.void.clippingPlanes = [];
  return { assets, mats, real, wire };
}

export const FestaContext = createContext<Festa | null>(null);
export const useFesta = () => {
  const f = useContext(FestaContext);
  if (!f) throw new Error("useFesta outside the festa");
  return f;
};

/** Move the reveal's planes so the realistic room shows where X + Z < s. */
export function setWipe(f: Pick<Festa, "real" | "wire">, s: number) {
  f.real.constant = s / Math.SQRT2;
  f.wire.constant = -s / Math.SQRT2;
}
