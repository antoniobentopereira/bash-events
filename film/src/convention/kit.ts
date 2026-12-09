/*
 * What every part of the convention shares: the loaded assets, its materials (Poly Haven's CC0 textures tinted to
 * the Hero world's palette, darker where a hall is under show light), and the reveal's two clipping planes (the
 * realistic convention shows where X + Z is below the wipe, the wireframe above it), read through a context as
 * the festa's and the tennis open's are.
 */
import { createContext, useContext } from "react";
import * as THREE from "three";
import type { Tone } from "../../../src/site/heroWorld/scene";
import { clipTo, css, HUE } from "../festa/kit";
import { surface, type Assets } from "../festa/materials";

/** A Hero world tone as a colour (the exhibitors' carpets, headers, standees, awnings). */
export function toneColour(t: Tone): string {
  const map: Partial<Record<Tone, () => string>> = {
    red: () => HUE.red,
    blue: () => HUE.worldBlue,
    yellow: () => HUE.yellow,
    pink: () => HUE.pink,
    gold: () => HUE.gold,
    teal: () => css("--teal"),
    white: () => "#f2efe9",
  };
  return (map[t] ?? (() => "#8d8f94"))();
}

/**
 * The LED screen's picture, after clip C3's (Antonio's real frame): a deep blue to violet wash with a warm glow
 * low in the middle, a network of nodes either side and soft interface panels, and in the middle two lines of
 * title as plain light bars (nothing readable, no name or logo), drawn once in code.
 */
function screenTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 576;
  const g = c.getContext("2d")!;
  const base = g.createLinearGradient(0, 0, 2048, 0);
  base.addColorStop(0, "#1b2a8a");
  base.addColorStop(0.35, "#4a2c9a");
  base.addColorStop(0.65, "#3a3aa8");
  base.addColorStop(1, "#1a4fb0");
  g.fillStyle = base;
  g.fillRect(0, 0, 2048, 576);
  const glow = (x: number, y: number, r: number, colour: string) => {
    const s = g.createRadialGradient(x, y, 0, x, y, r);
    s.addColorStop(0, colour);
    s.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = s;
    g.fillRect(0, 0, 2048, 576);
  };
  g.globalCompositeOperation = "lighter";
  glow(1024, 560, 640, "rgba(255, 150, 90, 0.55)");
  glow(560, 140, 520, "rgba(200, 80, 200, 0.35)");
  glow(1560, 120, 560, "rgba(60, 150, 255, 0.4)");
  g.globalCompositeOperation = "source-over";
  // A network either side: four columns of nodes, each joined to the next column's.
  const network = (cx: number, flip: number) => {
    const cols = [0, 1, 2, 3].map((k) => cx + flip * (k - 1.5) * 70);
    const rows = [3, 5, 5, 3];
    const nodes = cols.map((x, k) => Array.from({ length: rows[k] }, (_, j) => [x, 288 + (j - (rows[k] - 1) / 2) * 62] as const));
    g.strokeStyle = "rgba(170, 200, 255, 0.45)";
    g.lineWidth = 2;
    for (let k = 0; k < 3; k++) for (const [x0, y0] of nodes[k]) for (const [x1, y1] of nodes[k + 1]) (g.beginPath(), g.moveTo(x0, y0), g.lineTo(x1, y1), g.stroke());
    for (const col of nodes)
      for (const [x, y] of col) {
        g.fillStyle = "#121a5a";
        g.beginPath();
        g.arc(x, y, 13, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = "rgba(230, 240, 255, 0.95)";
        g.lineWidth = 4;
        g.stroke();
      }
  };
  network(330, 1);
  network(1718, -1);
  // Soft interface panels, outlined, with a few light lines inside.
  const panel = (x: number, y: number, w: number, h: number) => {
    g.fillStyle = "rgba(40, 60, 160, 0.45)";
    g.fillRect(x, y, w, h);
    g.strokeStyle = "rgba(190, 210, 255, 0.6)";
    g.lineWidth = 2;
    g.strokeRect(x, y, w, h);
    g.fillStyle = "rgba(210, 225, 255, 0.5)";
    for (let k = 0; k < 4; k++) g.fillRect(x + 16, y + 22 + k * 18, w * (0.5 - k * 0.08), 5);
  };
  panel(560, 70, 230, 130);
  panel(1290, 400, 200, 110);
  panel(560, 400, 160, 90);
  panel(1440, 80, 170, 80);
  // The title: two lines of white light, the first short and bold, the second long and thinner.
  g.fillStyle = "rgba(255, 255, 255, 0.92)";
  g.fillRect(1024 - 230, 236, 460, 26);
  g.fillStyle = "rgba(255, 255, 255, 0.85)";
  g.fillRect(1024 - 380, 300, 760, 20);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** A lit sign's face: its colour, glowing a little (the bloom only takes the brightest). */
const lit = (colour: string, strength: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(strength) });

export function conventionMaterials(assets: Assets) {
  const s = (o: Parameters<typeof surface>[1]) => surface(assets, o);
  const fabric = (t: Tone) => s({ texture: "linen", tint: toneColour(t), bump: 0.6 });
  const carpet = (t: Tone) => s({ texture: "carpet", tint: new THREE.Color(toneColour(t)).multiplyScalar(0.55).getStyle(), bump: 0.7 });
  const tones: Tone[] = ["red", "blue", "yellow", "pink", "gold", "teal", "white"];
  return {
    floor: s({ texture: "concrete", tint: "#686a6e", bump: 0.4, roughness: 0.5 }),
    // The audience's floor: a dark glossy finish that takes the screen's light (checked against Web Summit's centre stage).
    slate: s({ texture: "concrete", tint: "#23252c", bump: 0.4, roughness: 0.45, clearcoat: 0.6 }),
    outside: s({ texture: "concrete", tint: "#2a2b2e", bump: 0.6 }),
    wall: s({ texture: "plaster", tint: "#3a3b42", bump: 0.5 }),
    roof: s({ texture: "roof", tint: "#24262c", metalness: 0.4, roughness: 0.6, bump: 0.6 }),
    deck: s({ texture: "carpet", tint: "#2a2b31", bump: 0.8 }),
    black: s({ texture: "metal", tint: "#141519", metalness: 0.3, roughness: 0.55, bump: 0.3 }),
    steel: s({ texture: "metal", tint: "#9a9ea6", metalness: 1, roughness: 0.38, bump: 0.3 }),
    darkSteel: s({ texture: "metal", tint: "#2a2c31", metalness: 0.8, roughness: 0.5, bump: 0.3 }),
    lip: s({ texture: "linen", tint: HUE.red, bump: 0.6 }),
    boothWall: s({ texture: "plaster", tint: "#e9e5de", bump: 0.25, roughness: 0.8 }),
    counter: s({ texture: "plaster", tint: "#f2efe9", roughness: 0.35, bump: 0.15, clearcoat: 0.4 }),
    tableTop: s({ texture: "linen", tint: "#f2efe9", bump: 0.6 }),
    pinkCloth: s({ texture: "linen", tint: "#e7a9b6", bump: 0.6 }),
    wood: s({ texture: "walnut", clearcoat: 0.3 }),
    chair: s({ texture: "metal", tint: "#25272c", metalness: 0.5, roughness: 0.5, bump: 0.2 }),
    armchair: s({ texture: "linen", tint: "#c9c6c0", bump: 0.8 }),
    acrylic: new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.05, transparent: true, opacity: 0.25, clearcoat: 1 }),
    kiosk: s({ texture: "metal", tint: "#d8d6d1", metalness: 0.6, roughness: 0.4, bump: 0.2 }),
    fabric: Object.fromEntries(tones.map((t) => [t, fabric(t)])) as Record<Tone, THREE.MeshStandardMaterial>,
    carpet: Object.fromEntries(tones.map((t) => [t, carpet(t)])) as Record<Tone, THREE.MeshStandardMaterial>,
    sign: Object.fromEntries(tones.map((t) => [t, lit(toneColour(t), 1.05)])) as Record<Tone, THREE.MeshBasicMaterial>,
    menu: lit("#2b2f3a", 1),
    menuText: lit("#f4ecd8", 1.2),
    boothScreen: lit("#3d6bd8", 1.0),
    lamp: lit("#fff1dc", 6),
    screen: new THREE.MeshBasicMaterial({ map: screenTexture(), color: new THREE.Color(1.6, 1.6, 1.6) }),
    figure: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.86, metalness: 0 }),
  };
}

export type ConventionMaterials = ReturnType<typeof conventionMaterials>;
export type Convention = { assets: Assets; mats: ConventionMaterials; real: THREE.Plane; wire: THREE.Plane };

/** Every material the convention has, the tone families' included. */
export function allMaterials(mats: ConventionMaterials): THREE.Material[] {
  return Object.values(mats).flatMap((m) => (m instanceof THREE.Material ? [m] : Object.values(m as Record<string, THREE.Material>)));
}

export function makeConvention(assets: Assets): Convention {
  // Before any reveal the realistic convention shows everywhere (a shot without a reveal is simply real).
  const real = new THREE.Plane(new THREE.Vector3(-1, 0, -1).normalize(), 1e4);
  const wire = new THREE.Plane(new THREE.Vector3(1, 0, 1).normalize(), -1e4);
  const mats = conventionMaterials(assets);
  for (const m of allMaterials(mats)) clipTo(m, real);
  return { assets, mats, real, wire };
}

export const ConventionContext = createContext<Convention | null>(null);
export const useConvention = () => {
  const c = useContext(ConventionContext);
  if (!c) throw new Error("useConvention outside the convention");
  return c;
};
