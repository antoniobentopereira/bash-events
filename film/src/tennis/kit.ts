/*
 * What every part of the tennis open shares: the loaded assets, its materials (Poly Haven's CC0 textures tinted
 * to the Hero world's tennis palette, read from the Site's CSS), and the reveal's two clipping planes (the same
 * wipe as the festa's: the realistic club shows where X + Z is below the wipe, the wireframe beyond it).
 */
import { createContext, useContext } from "react";
import * as THREE from "three";
import { clipTo, css, HUE } from "../festa/kit";
import { surface, type Assets } from "../festa/materials";

export function openMaterials(assets: Assets) {
  const s = (o: Parameters<typeof surface>[1]) => surface(assets, o);
  return {
    lawn: s({ texture: "lawn", tint: css("--hw-grass-mown"), bump: 0.9 }),
    lawnFar: s({ texture: "lawn", tint: css("--hw-grass"), bump: 0.9 }),
    clay: s({ texture: "clay", tint: css("--hw-clay"), bump: 0.7 }),
    line: s({ texture: "plaster", tint: "#ece8df", roughness: 0.95, bump: 0.2 }),
    paving: s({ texture: "concrete", tint: css("--hw-stone"), bump: 0.6 }),
    concrete: s({ texture: "concrete", tint: "#b3ada3", bump: 0.7 }),
    seat: s({ color: css("--hw-seat"), roughness: 0.42 }),
    plaster: s({ texture: "plaster", tint: "#eee4d2", bump: 0.5 }),
    trim: s({ texture: "plaster", tint: "#f6f3ee", bump: 0.3 }),
    roof: s({ texture: "roof", tint: "#7b8085", metalness: 0.55, roughness: 0.5, bump: 0.8 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#2a3a44", roughness: 0.06, metalness: 0.1, clearcoat: 1 }),
    windscreen: s({ texture: "linen", tint: css("--hw-hedge"), bump: 0.9, roughness: 0.95 }),
    post: s({ texture: "metal", tint: "#2b3a32", metalness: 0.6, roughness: 0.45, bump: 0.2 }),
    steel: s({ texture: "metal", tint: "#c4c8d0", metalness: 1, roughness: 0.38, bump: 0.3 }),
    wood: s({ texture: "planks", tint: css("--hw-wood"), bump: 0.8 }),
    canvasWhite: s({ texture: "linen", tint: "#f1eee7", bump: 0.6 }),
    canvasRed: s({ texture: "linen", tint: HUE.red, bump: 0.6 }),
    canvasYellow: s({ texture: "linen", tint: HUE.yellow, bump: 0.6 }),
    canvasTeal: s({ texture: "linen", tint: "#3f9c92", bump: 0.6 }),
    canvasBlue: s({ texture: "linen", tint: HUE.worldBlue, bump: 0.6 }),
    board: s({ color: "#1b1f2a", roughness: 0.5 }),
    menu: s({ color: "#f4efe4", roughness: 0.7, emissive: "#f4efe4", emissiveIntensity: 0.05 }),
    trunk: s({ texture: "planks", tint: css("--hw-trunk"), bump: 1 }),
    leaves: s({ texture: "lawn", tint: css("--hw-tree"), bump: 1, roughness: 0.85 }),
    leavesLight: s({ texture: "lawn", tint: css("--hw-tree-light"), bump: 1, roughness: 0.85 }),
    // The parkland outside the club (FAR): the same, but not cut by the wipe; hidden until the club is real.
    trunkFar: s({ texture: "planks", tint: css("--hw-trunk"), bump: 1 }),
    leavesFar: s({ texture: "lawn", tint: css("--hw-tree"), bump: 1, roughness: 0.85 }),
    leavesLightFar: s({ texture: "lawn", tint: css("--hw-tree-light"), bump: 1, roughness: 0.85 }),
    net: new THREE.MeshStandardMaterial({ color: "#1a1c20", roughness: 0.9, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }),
    tape: s({ texture: "linen", tint: "#f5f4f0", bump: 0.4 }),
    ball: s({ color: "#d6ef3a", roughness: 0.7, emissive: "#c8e02a", emissiveIntensity: 0.25 }),
    racket: s({ color: "#20232a", roughness: 0.4, metalness: 0.3 }),
    lamp: s({ color: "#f4f1ea", roughness: 0.3, emissive: "#fff2d6", emissiveIntensity: 0 }),
    figure: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.86, metalness: 0 }),
  };
}

export type OpenMaterials = ReturnType<typeof openMaterials>;

/** The parkland's materials: outside the wipe, shown once the club has turned real. */
export const FAR = ["lawnFar", "trunkFar", "leavesFar", "leavesLightFar"] as const;
export type Open = { assets: Assets; mats: OpenMaterials; real: THREE.Plane; wire: THREE.Plane };

/** The net's mesh: 4.5 cm squares of black cord, drawn in code (alpha-tested), tiled per metre. */
function netTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, 64, 64);
  g.strokeStyle = "#fff";
  g.lineWidth = 5;
  g.strokeRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / 0.045, 1 / 0.045);
  t.anisotropy = 8;
  return t;
}

/**
 * Real clay is never one tone: brushing and watering leave broad lighter, dustier sweeps and darker damp patches
 * (checked against photos of clay courts, craft rule 13). A slow noise over the floor (world metres) shifts the
 * clay's colour between the two.
 */
function brushed(m: THREE.MeshStandardMaterial) {
  const before = m.onBeforeCompile;
  m.onBeforeCompile = (shader, renderer) => {
    before.call(m, shader, renderer);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vFloor;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvFloor = (modelMatrix * vec4(transformed, 1.0)).xz;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>
        varying vec2 vFloor;
        float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5); float b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5);
          float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5); float d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5);
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }`)
      .replace("#include <map_fragment>", `#include <map_fragment>
        float sweep = n2(vFloor * vec2(0.09, 0.35)) * 0.6 + n2(vFloor * 0.5) * 0.4;
        diffuseColor.rgb *= mix(vec3(0.86, 0.84, 0.84), vec3(1.12, 1.1, 1.08), sweep);`);
  };
  m.customProgramCacheKey = () => "brushed-clay";
}

export function makeOpen(assets: Assets): Open {
  const real = new THREE.Plane(new THREE.Vector3(-1, 0, -1).normalize(), 1e4);
  const wire = new THREE.Plane(new THREE.Vector3(1, 0, 1).normalize(), -1e4);
  const mats = openMaterials(assets);
  mats.net.alphaMap = netTexture();
  brushed(mats.clay);
  for (const [name, m] of Object.entries(mats)) if (!(FAR as readonly string[]).includes(name)) clipTo(m, real);
  return { assets, mats, real, wire };
}

export const OpenContext = createContext<Open | null>(null);
export const useOpen = () => {
  const o = useContext(OpenContext);
  if (!o) throw new Error("useOpen outside the tennis open");
  return o;
};
