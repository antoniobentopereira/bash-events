/*
 * The tennis open's people on screen: one instanced mesh per body part (festa/rig.ts), posed every sample from
 * people.ts, each figure in its own clothes' colour. The players carry rackets, drawn on their right forearms;
 * the rallies' balls fly their arcs (rally.ts).
 */
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { bodyMatrices, partGeometry, PER_FIGURE, type PartName } from "../festa/rig";
import { useWorld } from "../festa/World";
import { useOpen } from "./kit";
import { CLAY_TOP } from "./layout";
import type { Person } from "./people";
import { ball, type RallySpec } from "./rally";

const NAMES = Object.keys(PER_FIGURE) as PartName[];
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

export function Figures({ people, rackets = [] }: { people: Person[]; rackets?: number[] }) {
  const { mats } = useOpen();
  const geometries = useMemo(() => Object.fromEntries(NAMES.map((n) => [n, partGeometry(n)])) as Record<PartName, THREE.BufferGeometry>, []);
  const racketGeo = useMemo(() => {
    // A racket in the hand: the handle along the forearm's end, the head beyond it.
    const handle = new THREE.CylinderGeometry(0.016, 0.016, 0.3, 6).translate(0, -0.37, 0);
    const head = new THREE.TorusGeometry(0.13, 0.012, 6, 20).scale(1, 1.3, 1).rotateY(Math.PI / 2).translate(0, -0.68, 0);
    const strings = new THREE.CircleGeometry(0.125, 16).scale(1, 1.3, 1).rotateY(Math.PI / 2).translate(0, -0.68, 0);
    return { frame: mergeTwo(handle, head), strings };
  }, []);
  const meshes = useRef<Partial<Record<PartName, THREE.InstancedMesh>>>({});
  const racketMesh = useRef<THREE.InstancedMesh>(null);
  const stringMesh = useRef<THREE.InstancedMesh>(null);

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
      const r = rackets.indexOf(i);
      if (r >= 0 && body) {
        // The right forearm is the second forearm the rig writes.
        racketMesh.current!.setMatrixAt(r, body.forearm[1]);
        stringMesh.current!.setMatrixAt(r, body.forearm[1]);
      }
    });
    for (const n of NAMES) meshes.current[n]!.instanceMatrix.needsUpdate = true;
    if (rackets.length) {
      racketMesh.current!.instanceMatrix.needsUpdate = true;
      stringMesh.current!.instanceMatrix.needsUpdate = true;
    }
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
      {rackets.length > 0 && (
        <>
          <instancedMesh ref={racketMesh} args={[racketGeo.frame, mats.racket, rackets.length]} castShadow frustumCulled={false} />
          <instancedMesh ref={stringMesh} args={[racketGeo.strings, mats.net, rackets.length]} frustumCulled={false} />
        </>
      )}
    </>
  );
}

function mergeTwo(a: THREE.BufferGeometry, b: THREE.BufferGeometry) {
  const g = new THREE.BufferGeometry();
  const [na, nb] = [a.toNonIndexed(), b.toNonIndexed()];
  for (const name of ["position", "normal"]) {
    const x = na.getAttribute(name).array as Float32Array;
    const y = nb.getAttribute(name).array as Float32Array;
    const out = new Float32Array(x.length + y.length);
    out.set(x);
    out.set(y, x.length);
    g.setAttribute(name, new THREE.BufferAttribute(out, 3));
  }
  return g;
}

/** A rally's ball, flying its arcs (hidden before the rally's start). */
export function Ball({ rally }: { rally: RallySpec }) {
  const { mats } = useOpen();
  const ref = useRef<THREE.Mesh>(null);
  useWorld((t) => {
    const m = ref.current;
    if (!m) return;
    const b = ball(rally, t);
    m.visible = t >= rally.from;
    m.position.set(b.x, CLAY_TOP + 0.033 + b.h, b.y);
  });
  return (
    <mesh ref={ref} material={mats.ball} castShadow>
      <sphereGeometry args={[0.034, 14, 10]} />
    </mesh>
  );
}
