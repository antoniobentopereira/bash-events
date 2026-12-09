/*
 * The convention's audience on screen: one instanced mesh per body part (festa/rig.ts), posed every sample from
 * audience.ts, each figure in its own clothes' colour (the tennis open's muted everyday palette, darker on the
 * whole, as a concert crowd dresses).
 */
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { bodyMatrices, partGeometry, PER_FIGURE, type PartName } from "../festa/rig";
import { useWorld } from "../festa/World";
import { CLOTHES } from "../tennis/people";
import { audiencePose, placeAudience, type AudienceSpec } from "./audience";
import { useConvention } from "./kit";
import { FLOOR } from "./layout";

const NAMES = Object.keys(PER_FIGURE) as PartName[];
const TONES = [...CLOTHES, "#1d1e22", "#26324a", "#2b2b30", "#4a4f5c"];

export function Crowd({ specs }: { specs: AudienceSpec[] }) {
  const { mats } = useConvention();
  const people = useMemo(() => specs.flatMap(placeAudience), [specs]);
  const geometries = useMemo(() => Object.fromEntries(NAMES.map((n) => [n, partGeometry(n)])) as Record<PartName, THREE.BufferGeometry>, []);
  const meshes = useRef<Partial<Record<PartName, THREE.InstancedMesh>>>({});

  useLayoutEffect(() => {
    const colour = new THREE.Color();
    for (const n of NAMES) {
      const mesh = meshes.current[n]!;
      people.forEach((p, i) => {
        colour.set(TONES[p.tone % TONES.length]);
        for (let k = 0; k < PER_FIGURE[n]; k++) mesh.setColorAt(i * PER_FIGURE[n] + k, colour);
      });
      mesh.instanceColor!.needsUpdate = true;
    }
  }, [people]);

  useWorld((t) => {
    people.forEach((person, i) => {
      const body = bodyMatrices(audiencePose(person, t), person.height, FLOOR);
      for (const n of NAMES) for (let k = 0; k < PER_FIGURE[n]; k++) meshes.current[n]!.setMatrixAt(i * PER_FIGURE[n] + k, body[n][k]);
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
    </>
  );
}
