/*
 * A world set down beside others on one canvas (the city at night, the four worlds' night stage): moved to its
 * place, cut to its lot (anything of it outside the lot, its parkland or the ground it was built on, is clipped
 * away, as a model is cut to its base), on its own clock, and optionally without its own lights' shadows.
 *
 * Each world was built at its own origin, so a world moved by a group needs two fixes: a light aimed at a target
 * that is not in the scene aims at the old place (its target joins the group here, so it moves with the world),
 * and the clipping planes it is cut to are in the scene's metres (set here from the lot).
 */
import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { useWorld, WorldClock } from "../festa/World";

export type Lot = { x0: number; x1: number; z0: number; z1: number };

/** Four planes keeping what is inside the lot (and its shadows with it). */
export function lotPlanes(lot: Lot): THREE.Plane[] {
  return [
    new THREE.Plane(new THREE.Vector3(1, 0, 0), -lot.x0),
    new THREE.Plane(new THREE.Vector3(-1, 0, 0), lot.x1),
    new THREE.Plane(new THREE.Vector3(0, 0, 1), -lot.z0),
    new THREE.Plane(new THREE.Vector3(0, 0, -1), lot.z1),
  ];
}

const materialsOf = (o: THREE.Object3D): THREE.Material[] => {
  const m = (o as THREE.Mesh).material;
  return m ? (Array.isArray(m) ? m : [m]) : [];
};

/**
 * Cut everything under `root` to `planes`, add aimed lights' targets to it, and (if `shadows` is false) stop its
 * lights casting shadows. Safe to call again: a material is cut once.
 */
function settle(root: THREE.Object3D, planes: THREE.Plane[], shadows: boolean, done: WeakSet<THREE.Material>) {
  const targets: THREE.Object3D[] = [];
  root.traverse((o) => {
    for (const m of materialsOf(o)) {
      if (done.has(m)) continue;
      done.add(m);
      m.clippingPlanes = [...(m.clippingPlanes ?? []), ...planes];
      m.clipShadows = true;
      m.needsUpdate = true;
    }
    if (o instanceof THREE.SpotLight || o instanceof THREE.DirectionalLight) {
      if (!o.target.parent) targets.push(o.target);
      if (!shadows) o.castShadow = false;
    }
    if (o instanceof THREE.PointLight && !shadows) o.castShadow = false;
  });
  for (const t of targets) root.add(t);
}

/**
 * A world at `at` (three.js metres: its origin goes there), cut to `lot` (in the scene's metres), on its own
 * `clock` (canvas time to world time).
 */
export function Placed({ at, lot, clock, shadows = true, children }: { at: [number, number]; lot: Lot; clock: (t: number) => number; shadows?: boolean; children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const planes = useMemo(() => lotPlanes(lot), [lot]);
  const done = useMemo(() => new WeakSet<THREE.Material>(), []);
  useLayoutEffect(() => {
    if (group.current) settle(group.current, planes, shadows, done);
  }, [planes, shadows, done]);
  // Parts that mount later (or swap a material) are cut too: the check is cheap once everything is done.
  useWorld(() => {
    if (group.current) settle(group.current, planes, shadows, done);
  });
  return (
    <group ref={group} position={[at[0], 0, at[1]]}>
      <WorldClock clock={clock}>{children}</WorldClock>
    </group>
  );
}
