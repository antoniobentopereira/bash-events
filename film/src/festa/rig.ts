/*
 * The figures' body (option A): an architect's-model mannequin, matte and faceless, in ten parts. `bodyMatrices`
 * turns a Pose (crowd.ts) into one matrix per part, so a crowd is drawn as one instanced mesh per part. Proportions
 * are for a 1.75 m figure, scaled to each one's height. In a figure's own frame +X is forward, +Y up, +Z its left.
 */
import * as THREE from "three";
import type { Pose } from "./crowd";

export type PartName = "torso" | "head" | "upperArm" | "forearm" | "thigh" | "shin";

/** Each part's shape: a capsule hanging down from its joint (radius, length between the caps), or the head. */
export const PARTS: Record<PartName, { r: number; len: number; scale?: [number, number, number] }> = {
  torso: { r: 0.155, len: 0.36, scale: [0.68, 1, 1.12] },
  head: { r: 0.105, len: 0.05, scale: [1, 1.05, 0.92] },
  upperArm: { r: 0.046, len: 0.22 },
  forearm: { r: 0.04, len: 0.22 },
  thigh: { r: 0.072, len: 0.34 },
  shin: { r: 0.056, len: 0.43 },
};

/** How many of each part one figure has, in the order bodyMatrices writes them. */
export const PER_FIGURE: Record<PartName, number> = { torso: 1, head: 1, upperArm: 2, forearm: 2, thigh: 2, shin: 2 };

/** A part's geometry: its joint at the origin, the capsule hanging below it (the torso and head stand above it). */
export function partGeometry(name: PartName): THREE.BufferGeometry {
  const p = PARTS[name];
  const g = new THREE.CapsuleGeometry(p.r, p.len, 6, 14);
  const up = name === "torso" || name === "head";
  g.translate(0, up ? p.len / 2 + p.r * 0.6 : -p.len / 2, 0);
  if (p.scale) g.scale(...p.scale);
  return g;
}

const HIP = 0.93;
const HIP_W = 0.095;
const SHOULDER = { y: 0.47, z: 0.2 };
const NECK = 0.6;
const THIGH = 0.43;
const UPPER_ARM = 0.28;

const m = () => new THREE.Matrix4();
const rx = (a: number) => m().makeRotationX(a);
const ry = (a: number) => m().makeRotationY(a);
const rz = (a: number) => m().makeRotationZ(a);
const tr = (x: number, y: number, z: number) => m().makeTranslation(x, y, z);
const mul = (...ms: THREE.Matrix4[]) => ms.reduce((a, b) => a.multiply(b), m());

export type Body = Record<PartName, THREE.Matrix4[]>;

/**
 * The parts' matrices for one figure: `height` metres tall, standing on a floor at `floorY`, in the pose `p`
 * (floor coordinates: three.js X = p.x, Z = p.y; heading in radians on the floor).
 */
export function bodyMatrices(p: Pose, height: number, floorY: number): Body {
  const s = height / 1.75;
  const root = mul(tr(p.x, floorY, p.y), ry(-p.heading), m().makeScale(s, s, s));
  const pelvis = mul(root, tr(0, HIP - p.drop, 0));
  // The torso rolls with the sway and leans forward from the hips.
  const torso = mul(pelvis, rx(p.sway), rz(-p.lean));
  const head = mul(torso, tr(0, NECK, 0), ry(p.look ?? 0), rz(p.lean * 0.5));

  const arm = (side: 1 | -1, raise: number, swing: number, elbow: number) => {
    const upper = mul(torso, tr(0, SHOULDER.y, SHOULDER.z * side), rx(-side * raise), rz(swing + (p.reach ?? 0)));
    const fore = mul(upper, tr(0, -UPPER_ARM, 0), rz(elbow));
    return [upper, fore];
  };
  const leg = (side: 1 | -1, swing: number, knee: number) => {
    const thigh = mul(pelvis, tr(0, 0, HIP_W * side), rz(swing));
    const shin = mul(thigh, tr(0, -THIGH, 0), rz(-knee));
    return [thigh, shin];
  };
  const [ul, fl] = arm(1, p.armRaiseL, p.armSwing, p.elbowL);
  const [ur, fr] = arm(-1, p.armRaiseR, -p.armSwing, p.elbowR);
  // Seated: both thighs swing forward to the horizontal (and the knees bend to put the shins down).
  const sit = (p.sit ?? 0) * (Math.PI / 2);
  const [tl, sl] = leg(1, p.legSwing + sit, p.kneeL);
  const [tR, sR] = leg(-1, -p.legSwing + sit, p.kneeR);
  return { torso: [torso], head: [head], upperArm: [ul, ur], forearm: [fl, fr], thigh: [tl, tR], shin: [sl, sR] };
}
