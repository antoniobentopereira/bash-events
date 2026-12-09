/*
 * Ana's guests on screen: one instanced mesh per body part (rig.ts), posed every sample from crowd.ts. Matte,
 * faceless, mostly in an architect's model's clay white, some in muted tones of the Hero world's crowd colours.
 */
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { placeCrowd, pose, type CrowdSpec } from "./crowd";
import { useFesta } from "./kit";
import { DANCE, FLOOR } from "./layout";
import { bodyMatrices, partGeometry, PER_FIGURE, type PartName } from "./rig";
import { useWorld } from "./World";

/** The figures' tones: clay and stone whites most, then the crowd's teal, yellow, pink, peach and blue, muted. */
const TONES = ["#e9e4dc", "#e9e4dc", "#dcd6cc", "#e2ddd5", "#cfc8bd", "#8fb8b1", "#d9c88f", "#d8a9b8", "#ddb795", "#93aacb", "#5b6275"].map((c) => new THREE.Color(c));

const NAMES = Object.keys(PER_FIGURE) as PartName[];
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

export function Guests({ spec }: { spec: CrowdSpec }) {
  const { mats } = useFesta();
  const figures = useMemo(() => placeCrowd(spec), [spec]);
  const geometries = useMemo(() => Object.fromEntries(NAMES.map((n) => [n, partGeometry(n)])) as Record<PartName, THREE.BufferGeometry>, []);
  const meshes = useRef<Partial<Record<PartName, THREE.InstancedMesh>>>({});

  useLayoutEffect(() => {
    for (const n of NAMES) {
      const mesh = meshes.current[n]!;
      figures.forEach((f, i) => {
        for (let k = 0; k < PER_FIGURE[n]; k++) mesh.setColorAt(i * PER_FIGURE[n] + k, TONES[f.tone % TONES.length]);
      });
      mesh.instanceColor!.needsUpdate = true;
    }
  }, [figures]);

  useWorld((t) => {
    figures.forEach((f, i) => {
      const p = pose(f, spec, t);
      const onDance = p.x > DANCE.x0 && p.x < DANCE.x1 && p.y > DANCE.y0 && p.y < DANCE.y1;
      const body = p.present ? bodyMatrices(p, f.height, onDance ? DANCE.top : FLOOR) : null;
      for (const n of NAMES)
        for (let k = 0; k < PER_FIGURE[n]; k++) meshes.current[n]!.setMatrixAt(i * PER_FIGURE[n] + k, body ? body[n][k] : ZERO);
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
          args={[geometries[n], mats.figure, figures.length * PER_FIGURE[n]]}
          castShadow
          receiveShadow
          frustumCulled={false}
        />
      ))}
    </>
  );
}
