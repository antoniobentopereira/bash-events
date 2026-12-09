/*
 * The wedding's people on screen: one instanced mesh per body part (festa/rig.ts), posed every sample from
 * people.ts, each figure in its own clothes' colour; the first figure (the bride) wears a long white dress.
 */
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { drum } from "../festa/geometry";
import { bodyMatrices, partGeometry, PER_FIGURE, type PartName } from "../festa/rig";
import { useWorld } from "../festa/World";
import type { Person } from "../tennis/people";
import { useGarden } from "./kit";

const NAMES = Object.keys(PER_FIGURE) as PartName[];
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

export function Figures({ people }: { people: Person[] }) {
  const { mats } = useGarden();
  const geometries = useMemo(() => Object.fromEntries(NAMES.map((n) => [n, partGeometry(n)])) as Record<PartName, THREE.BufferGeometry>, []);
  // The dress: a full skirt from the waist to the ground, softly folded, a little train behind.
  const dressGeo = useMemo(() => drum(0.15, 0.9, 40, 0.5, 13, 0.035).translate(-0.06, 0, 0), []);
  const meshes = useRef<Partial<Record<PartName, THREE.InstancedMesh>>>({});
  const dress = useRef<THREE.Mesh>(null);

  useLayoutEffect(() => {
    const colour = new THREE.Color();
    for (const n of NAMES) {
      const mesh = meshes.current[n]!;
      people.forEach((p, i) => {
        colour.set(p.tone);
        for (let k = 0; k < PER_FIGURE[n]; k++) mesh.setColorAt(i * PER_FIGURE[n] + k, colour);
      });
      mesh.instanceColor!.needsUpdate = true;
    }
  }, [people]);

  useWorld((t) => {
    people.forEach((person, i) => {
      const p = person.pose(t);
      const body = p.present ? bodyMatrices(p, person.height, person.floor(p)) : null;
      for (const n of NAMES)
        for (let k = 0; k < PER_FIGURE[n]; k++) meshes.current[n]!.setMatrixAt(i * PER_FIGURE[n] + k, body ? body[n][k] : ZERO);
      if (i === 0 && dress.current) {
        dress.current.position.set(p.x, person.floor(p), p.y);
        dress.current.rotation.y = -p.heading;
      }
    });
    for (const n of NAMES) meshes.current[n]!.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      {NAMES.map((n) => (
        <instancedMesh
          key={n}
          ref={(m) => {
            if (m) meshes.current[n] = m;
          }}
          args={[geometries[n], mats.figure, people.length * PER_FIGURE[n]]}
          castShadow
          receiveShadow
          frustumCulled={false}
        />
      ))}
      <mesh ref={dress} geometry={dressGeo} material={mats.dress} castShadow receiveShadow />
    </>
  );
}
