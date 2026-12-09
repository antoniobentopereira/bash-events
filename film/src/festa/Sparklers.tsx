/*
 * The cake's sparklers: from `cakeAt`, each throws sparks that fly out, fall and fade, drawn as short streaks
 * (as a camera sees them), with a white-hot head. Every spark's path is a function of time and its own seed.
 */
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { clamp } from "../motion";
import { rng } from "./crowd";
import { SPARKLERS } from "./Hall";
import { clipTo, useFesta } from "./kit";
import { CAKE, at } from "./layout";

import { useWorld } from "./World";

const PER = 240;
const GRAVITY = -5.5;
const STREAK = 0.03;
/** A spark's colour at its birth (linear, bright enough to bloom), cooling to orange as it dies. */
const HOT = new THREE.Color(9, 7.5, 4.5);
const COOL = new THREE.Color(5, 1.8, 0.4);

const hash = (a: number, b: number) => rng(a * 9973 + b * 131 + 7)();

export function Sparklers({ cakeAt }: { cakeAt: number }) {
  const { real } = useFesta();
  const lines = useRef<THREE.LineSegments>(null);
  const heads = useRef<THREE.Group>(null);
  const [x, , z] = at(CAKE.x, CAKE.y);
  const tipY = CAKE.z + 0.24;
  const g = useMemo(() => {
    const n = SPARKLERS.length * PER;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 6), 3));
    geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(n * 6), 3));
    const mat = clipTo(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), real);
    const life = Array.from({ length: n }, (_, j) => 0.3 + hash(j, 0) * 0.35);
    const phase = Array.from({ length: n }, (_, j) => hash(j, 1) * 0.6);
    return { geo, mat, life, phase, head: new THREE.SphereGeometry(0.02, 10, 8), glow: clipTo(new THREE.MeshBasicMaterial({ color: new THREE.Color(30, 24, 14) }), real) };
  }, [real]);

  useWorld((t) => {
    const pos = g.geo.getAttribute("position") as THREE.BufferAttribute;
    const col = g.geo.getAttribute("color") as THREE.BufferAttribute;
    const since = t - cakeAt;
    for (let s = 0; s < SPARKLERS.length; s++) {
      const [ox, oz] = [x + SPARKLERS[s][0], z + SPARKLERS[s][1]];
      for (let k = 0; k < PER; k++) {
        const j = s * PER + k;
        const L = g.life[j];
        const period = L + 0.08;
        const run = since - g.phase[j] * period;
        const cycle = Math.floor(run / period);
        const age = run - cycle * period;
        const alive = run >= 0 && age <= L;
        // A fresh direction and speed for every flight: up and out, a few falling straight off.
        const a = hash(j, cycle + 11) * Math.PI * 2;
        const up = 0.15 + hash(j, cycle + 12) * 0.85;
        const speed = 1.1 + hash(j, cycle + 13) * 1.8;
        const v = [Math.cos(a) * Math.sqrt(1 - up * up) * speed, up * speed, Math.sin(a) * Math.sqrt(1 - up * up) * speed];
        const at2 = (u: number) => [ox + v[0] * u, tipY + v[1] * u + 0.5 * GRAVITY * u * u, oz + v[2] * u];
        const p1 = alive ? at2(age) : [ox, tipY, oz];
        const p0 = alive ? at2(Math.max(0, age - STREAK)) : p1;
        pos.setXYZ(j * 2, p0[0], p0[1], p0[2]);
        pos.setXYZ(j * 2 + 1, p1[0], p1[1], p1[2]);
        const fade = alive ? Math.pow(1 - age / L, 1.4) : 0;
        const c = HOT.clone().lerp(COOL, age / L).multiplyScalar(fade);
        col.setXYZ(j * 2, c.r * 0.4, c.g * 0.4, c.b * 0.4);
        col.setXYZ(j * 2 + 1, c.r, c.g, c.b);
      }
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    heads.current!.visible = since >= 0;
    heads.current!.children.forEach((h, i) => h.scale.setScalar(clamp(since / 0.2) * (1 + 0.25 * Math.sin(t * 41 + i * 2))));
  });

  return (
    <>
      <lineSegments ref={lines} geometry={g.geo} material={g.mat} frustumCulled={false} />
      <group ref={heads}>
        {SPARKLERS.map(([dx, dz], i) => (
          <mesh key={i} geometry={g.head} material={g.glow} position={[x + dx, tipY, z + dz]} />
        ))}
      </group>
    </>
  );
}
