/*
 * The tennis open's reveal (shot 7): the swarm's red line draws the club in mist wireframe, a part a beat in the
 * storyboard (B16.2 the courts, B16.3 the grandstand, B16.4 the food stalls, with the clubhouse and the gates),
 * then the wipe turns it into the realistic open (festa/Wireframe.tsx's Reveal). While the line draws, the sky is
 * night blue (the film's graphic passages); it clears to the afternoon as the wipe crosses.
 */
import { useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { HUE } from "../festa/kit";
import { edges, Reveal, type RevealArea, type Seg } from "../festa/Wireframe";
import { wipe, type RevealTiming } from "../festa/reveal";
import { clamp } from "../motion";
import { useWorld } from "../festa/World";
import { FAR, useOpen } from "./kit";
import { SKY } from "./Sky";
import { GROUND, GROUNDS, piece, ROW, rowAt, STANDS } from "./layout";

/** A grandstand at its real size: each row's front edge, and the stepped profile at both ends. */
function standEdges(): Seg[] {
  const out: Seg[] = [];
  for (const s of STANDS) {
    const at = (along: number, across: number, z: number): THREE.Vector3Tuple => (s.axis === "x" ? [along, z, across] : [across, z, along]);
    for (let i = 0; i < ROW.rows; i++) {
      const r = rowAt(s, i);
      // The tread's front edge (toward the court) and its back.
      const [front, back] = s.dir < 0 ? [r.b, r.a] : [r.a, r.b];
      out.push([at(s.from, front, r.top), at(s.to, front, r.top)]);
      for (const end of [s.from, s.to]) {
        out.push([at(end, front, r.top - ROW.rise), at(end, front, r.top)], [at(end, front, r.top), at(end, back, r.top)]);
      }
    }
    const last = rowAt(s, ROW.rows - 1);
    const back = s.edge + s.dir * ROW.rows * ROW.depth;
    out.push([at(s.from, back, last.top), at(s.to, back, last.top)], [at(s.from, back, GROUND), at(s.to, back, GROUND)], [at(s.from, s.edge, GROUND), at(s.to, s.edge, GROUND)]);
    for (const end of [s.from, s.to]) out.push([at(end, back, GROUND), at(end, back, last.top)]);
  }
  return out;
}

const of = (...names: string[]) => names.flatMap((n) => piece(n).shapes.flatMap((s) => edges(s)));

/** The parts the line draws, in order. */
export function openParts(): Seg[][] {
  return [of("club grounds", "court lines", "net"), standEdges(), of("food court", "clubhouse", "gates")];
}

export const OPEN_AREA: RevealArea = {
  x0: GROUNDS.x0,
  x1: GROUNDS.x1 + 6,
  y0: GROUNDS.y0,
  y1: GROUNDS.y1 + 6,
  height: 9,
  floor: GROUND + 0.02,
  grid: { x: 33, y: 44, size: 120 },
  from: GROUNDS.x0 + GROUNDS.y0 - 4,
  to: GROUNDS.x1 + GROUNDS.y1 + 14,
};

/** The night-blue sky dome, fading out as the wipe crosses (the afternoon sky shows through). */
function NightSky({ timing }: { timing: RevealTiming }) {
  const { mats } = useOpen();
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: HUE.night, side: THREE.BackSide, transparent: true, fog: false, depthWrite: false }), []);
  const ref = useRef<THREE.Mesh>(null);
  const { scene } = useThree();
  useWorld((t) => {
    const s = wipe(timing, t, OPEN_AREA.from, OPEN_AREA.to);
    const u = clamp((s - OPEN_AREA.from) / (OPEN_AREA.to - OPEN_AREA.from));
    mat.opacity = 1 - u;
    if (ref.current) ref.current.visible = u < 1;
    for (const name of FAR) mats[name].visible = u >= 1;
    // No haze over the blueprint: the fog comes in with the sky.
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.near = u < 1 ? 1e5 : SKY.day.fogNear;
      scene.fog.far = u < 1 ? 2e5 : SKY.day.fogFar;
    }
  });
  return (
    <mesh ref={ref} material={mat} renderOrder={-1} frustumCulled={false}>
      <sphereGeometry args={[700, 32, 16]} />
    </mesh>
  );
}

export function Wire({ timing }: { timing: RevealTiming }) {
  const open = useOpen();
  const parts = useMemo(openParts, []);
  return (
    <>
      <NightSky timing={timing} />
      <Reveal timing={timing} parts={parts} planes={open} area={OPEN_AREA} />
    </>
  );
}
