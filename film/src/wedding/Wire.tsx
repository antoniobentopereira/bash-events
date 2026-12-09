/*
 * The garden wedding's reveal (storyboard shot 11): the swarm's red line draws the garden in mist wireframe for
 * Clara and Rafael's brief, a part at a time (the garden, its hedges, the arch and the aisle; the ceremony's
 * chairs; the marquee, the long tables and the bar), then the wipe turns it into the realistic garden at golden
 * hour (festa/Wireframe.tsx's Reveal). While the line draws the sky is night blue; it clears as the wipe crosses.
 */
import { useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { Shape } from "../../../src/site/heroWorld/scene";
import { HUE } from "../festa/kit";
import { edges, Reveal, type RevealArea, type Seg } from "../festa/Wireframe";
import { wipe, type RevealTiming } from "../festa/reveal";
import { useWorld } from "../festa/World";
import { clamp } from "../motion";
import { GOLDEN } from "./Garden";
import { FAR, useGarden } from "./kit";
import { ARCH, BAR, CEREMONY, GARDEN, GROUND, HEDGE_TOP, HEDGES, MARQUEE, RUNNER, SEATS, TABLES } from "./layout";
import { CHAIR } from "./plan";

const cube = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => edges({ kind: "box", x0, x1, y0, y1, z0, z1 } as Shape);

/** A ceremony chair's outline: its seat, its legs, and its back on the +x side. */
function chairEdges(x: number, y: number): Seg[] {
  const h = CHAIR.side / 2;
  const s = GROUND + CHAIR.seat;
  const back = x + h - 0.03;
  return [
    ...cube(x - h, x + h, y - h, y + h, s - 0.04, s),
    [[x - h, GROUND, y - h], [x - h, s - 0.04, y - h]],
    [[x - h, GROUND, y + h], [x - h, s - 0.04, y + h]],
    [[back, GROUND, y - h], [back, GROUND + 0.95, y - h]],
    [[back, GROUND, y + h], [back, GROUND + 0.95, y + h]],
    [[back, GROUND + 0.95, y - h], [back, GROUND + 0.95, y + h]],
  ];
}

/** The marquee's outline: its poles, eaves, ridge and the roof's lines down to the eaves at both ends. */
function marqueeEdges(): Seg[] {
  const m = MARQUEE;
  const mid = (m.y0 + m.y1) / 2;
  const top = m.pole;
  const ridge = top + m.ridge;
  const out: Seg[] = [...cube(m.x0, m.x1, m.y0, m.y1, top, top)];
  for (const x of [m.x0, m.x1]) for (const y of [m.y0, m.y1]) out.push([[x, GROUND, y], [x, top, y]], [[x, top, y], [x, ridge, mid]]);
  out.push([[m.x0, ridge, mid], [m.x1, ridge, mid]]);
  out.push(...cube(m.floor.x0, m.floor.x1, m.floor.y0, m.floor.y1, GROUND, GROUND + 0.04).slice(0, 4));
  return out;
}

/** The parts the line draws, in order: the garden and the arch, the chairs, then the marquee and the tables. */
export function gardenParts(): Seg[][] {
  const garden = [
    ...cube(GARDEN.x0, GARDEN.x1, GARDEN.y0, GARDEN.y1, GROUND, GROUND).slice(0, 4),
    ...HEDGES.flatMap((h) => cube(h.x0, h.x1, h.y0, h.y1, GROUND, HEDGE_TOP)),
    ...[ARCH.y0, ARCH.y1].flatMap((y) => cube(ARCH.x - 0.1, ARCH.x + 0.1, y - 0.1, y + 0.1, GROUND, ARCH.top)),
    ...cube(ARCH.x - 0.1, ARCH.x + 0.1, ARCH.y0 - 0.3, ARCH.y1 + 0.3, ARCH.top - 0.12, ARCH.top),
    ...cube(RUNNER.x0, RUNNER.x1, RUNNER.y0, RUNNER.y1, GROUND, GROUND).slice(0, 4),
  ];
  const chairs = SEATS.flatMap((s) => chairEdges(s.x, s.y));
  const party = [...marqueeEdges(), ...TABLES.flatMap((t) => cube(t.x0, t.x1, t.y0, t.y1, GROUND, t.z1)), ...cube(BAR.x0, BAR.x1, BAR.y0, BAR.y1, GROUND, BAR.z1)];
  return [garden, chairs, party];
}

export const GARDEN_AREA: RevealArea = {
  x0: GARDEN.x0 - 0.7,
  x1: GARDEN.x1,
  y0: GARDEN.y0 - 0.7,
  y1: GARDEN.y1,
  height: 5.5,
  floor: GROUND + 0.02,
  grid: { x: 17.5, y: 18.5, size: 70 },
  from: GARDEN.x0 + GARDEN.y0 - 3,
  to: GARDEN.x1 + GARDEN.y1 + 6,
};

/** Where the wipe (measured along X + Z) passes the arch. */
const AT_ARCH = ARCH.x + CEREMONY.aisleY;

/** The night-blue sky dome, fading out as the wipe crosses (the golden-hour sky shows through). */
function NightSky({ timing }: { timing: RevealTiming }) {
  const { mats } = useGarden();
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: HUE.night, side: THREE.BackSide, transparent: true, fog: false, depthWrite: false }), []);
  const ref = useRef<THREE.Mesh>(null);
  const { scene } = useThree();
  useWorld((t) => {
    const s = wipe(timing, t, GARDEN_AREA.from, GARDEN_AREA.to);
    const u = clamp((s - GARDEN_AREA.from) / (GARDEN_AREA.to - GARDEN_AREA.from));
    mat.opacity = 1 - u;
    if (ref.current) ref.current.visible = u < 1;
    // The parkland comes in as the wipe passes the arch, so it rises behind the arch with the garden.
    const parkland = s >= AT_ARCH;
    for (const name of FAR) mats[name].visible = parkland;
    mats.lawnFar.visible = parkland;
    // No haze over the blueprint: the golden haze comes in with the parkland, which it softens.
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.near = parkland ? GOLDEN.fogNear : 1e5;
      scene.fog.far = parkland ? GOLDEN.fogFar : 2e5;
    }
  });
  return (
    <mesh ref={ref} material={mat} renderOrder={-1} frustumCulled={false}>
      <sphereGeometry args={[450, 32, 16]} />
    </mesh>
  );
}

export function Wire({ timing }: { timing: RevealTiming }) {
  const garden = useGarden();
  const parts = useMemo(gardenParts, []);
  return (
    <>
      <NightSky timing={timing} />
      <Reveal timing={timing} parts={parts} planes={garden} area={GARDEN_AREA} />
    </>
  );
}
