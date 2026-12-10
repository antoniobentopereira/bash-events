/*
 * The reveal (reveal.ts): the swarm's red line draws the festa in mist wireframe, part by part, on a faint
 * blueprint grid; its newest stretch glows Bash red, with a bright pen point at its tip. Then a wipe crosses the
 * hall, a red line on the floor and a red glow in the air, and behind it the wireframe is the realistic room.
 */
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import type { Shape } from "../../../src/site/heroWorld/scene";
import { clipTo, HUE, setWipe, useFesta } from "./kit";
import { HALL, piece } from "./layout";
import { drawnCount, wipe, wireOpacity, WIPE_FROM, WIPE_TO, type RevealTiming } from "./reveal";
import { useWorld } from "./World";

export type Seg = [THREE.Vector3Tuple, THREE.Vector3Tuple];

/** A shape's edges in three.js metres (a wall of the Hero world's diorama gets the hall's real height). */
export function edges(s: Shape, isHall = false): Seg[] {
  const top = (z1: number) => (isHall && z1 > 3 ? HALL.height : z1);
  if (s.kind === "box") {
    const z0 = s.z0 ?? 0;
    const z1 = top(s.z1);
    const c = (x: number, y: number, z: number): THREE.Vector3Tuple => [x, z, y];
    const ring = (z: number): Seg[] => [
      [c(s.x0, s.y0, z), c(s.x1, s.y0, z)],
      [c(s.x1, s.y0, z), c(s.x1, s.y1, z)],
      [c(s.x1, s.y1, z), c(s.x0, s.y1, z)],
      [c(s.x0, s.y1, z), c(s.x0, s.y0, z)],
    ];
    return [...ring(z0), ...[s.x0, s.x1].flatMap((x) => [s.y0, s.y1].map((y): Seg => [c(x, y, z0), c(x, y, z1)])), ...ring(z1)];
  }
  const z0 = s.z0 ?? 0;
  const z1 = z0 + s.h;
  const n = 28;
  const p = (a: number, z: number): THREE.Vector3Tuple => [s.x + Math.cos(a) * s.r, z, s.y + Math.sin(a) * s.r];
  const out: Seg[] = [];
  for (let i = 0; i < n; i++) {
    const [a, b] = [(i / n) * Math.PI * 2, ((i + 1) / n) * Math.PI * 2];
    out.push([p(a, z0), p(b, z0)], [p(a, z1), p(b, z1)]);
    if (i % 7 === 0) out.push([p(a, z0), p(a, z1)]);
  }
  return out;
}

/** The edges of a festa piece's shapes `from` to `to` (all of them by default). */
const shapesOf = (name: string, from = 0, to?: number) => piece(name).shapes.slice(from, to).flatMap((s) => edges(s, name === "hall"));
/** The round tables, nearest the hall's back corner first, in pairs and then one by one. */
const tables = (from: number, to: number) => shapesOf("round tables", from, to);

/**
 * The parts the line draws, one for each of the 14 suppliers Bash books in shot 4 (timeline.ts's FESTA_REVEAL starts
 * each on its booking): the venue's hall, the dance floor, the DJ stage, the truss, the bar, the cake table, the
 * moving heads, then the tables, quicker and quicker.
 */
export const PARTS: Seg[][] = [
  shapesOf("hall"),
  shapesOf("dance floor"),
  shapesOf("DJ stage"),
  shapesOf("light rig", 0, 3),
  shapesOf("bar"),
  shapesOf("cake table"),
  shapesOf("light rig", 3),
  tables(0, 2),
  tables(2, 4),
  tables(4, 6),
  tables(6, 8),
  tables(8, 10),
  tables(10, 11),
  tables(11, 12),
];

/** The festa's reveal: its parts over the hall. */
export function Wireframe({ timing }: { timing: RevealTiming }) {
  const festa = useFesta();
  return <Reveal timing={timing} parts={PARTS} planes={festa} area={FESTA_AREA} />;
}

/** The faint grid under every wireframe. */
const GRID_OPACITY = 0.1;

/** Where a world's reveal happens: the floor it covers (the wipe's front spans it), its height, the grid. */
export type RevealArea = { x0: number; x1: number; y0: number; y1: number; height: number; floor: number; grid: { x: number; y: number; size: number }; from: number; to: number };
const FESTA_AREA: RevealArea = { x0: HALL.x0, x1: HALL.x1, y0: HALL.y0, y1: HALL.y1, height: HALL.height, floor: 0.27, grid: { x: 16, y: 14, size: 60 }, from: WIPE_FROM, to: WIPE_TO };

/**
 * Any world's reveal: the red line draws `parts` (segments, in three.js metres) one after another, then the wipe
 * crosses `area` and moves `planes` (the realistic world's and the wireframe's clipping planes).
 */
export function Reveal({ timing, parts, planes, area }: { timing: RevealTiming; parts: Seg[][]; planes: { real: THREE.Plane; wire: THREE.Plane }; area: RevealArea }) {
  const { size } = useThree();
  const pen = useRef<THREE.Mesh>(null);
  const front = useRef<THREE.Group>(null);
  const w = useMemo(() => {
    const segs = parts.flat();
    const geo = new LineSegmentsGeometry();
    geo.setPositions(segs.flatMap(([a, b]) => [...a, ...b]));
    const mat = clipTo(new LineMaterial({ linewidth: 1.6, vertexColors: true, transparent: true, depthWrite: false }), planes.wire) as LineMaterial;
    const line = new LineSegments2(geo, mat);
    line.frustumCulled = false;
    const grid = new THREE.GridHelper(area.grid.size, area.grid.size, HUE.mist, HUE.mist);
    const gm = grid.material as THREE.LineBasicMaterial;
    gm.transparent = true;
    gm.opacity = GRID_OPACITY;
    clipTo(gm, planes.wire);
    grid.position.set(area.grid.x, area.floor - 0.266, area.grid.y);
    return {
      parts,
      segs,
      sizes: parts.map((p) => p.length),
      geo,
      mat,
      line,
      grid,
      colors: new Float32Array(segs.length * 6),
      penMat: new THREE.MeshBasicMaterial({ color: new THREE.Color(HUE.red).multiplyScalar(14) }),
      sheet: new THREE.MeshBasicMaterial({ color: new THREE.Color(HUE.red).multiplyScalar(0.5), transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
      floorLine: new THREE.MeshBasicMaterial({ color: new THREE.Color(HUE.red).multiplyScalar(5) }),
    };
  }, [planes.wire, parts, area]);

  useLayoutEffect(() => void w.mat.resolution.set(size.width, size.height), [w, size]);

  const mist = new THREE.Color(HUE.mist).multiplyScalar(1.1);
  const red = new THREE.Color(HUE.red).multiplyScalar(4);
  useWorld((t) => {
    // How many segments are drawn, and where the pen is.
    const count = drawnCount(timing, w.sizes, t);
    w.geo.instanceCount = count;
    const glow = Math.max(24, count * 0.06);
    for (let i = 0; i < w.segs.length; i++) {
      const u = THREE.MathUtils.clamp((count - i) / glow, 0, 1); // 0 at the pen, 1 well behind it
      const c = red.clone().lerp(mist, u);
      w.colors.set([c.r, c.g, c.b, c.r, c.g, c.b], i * 6);
    }
    w.geo.setColors(w.colors);
    const fade = wireOpacity(timing, t);
    w.mat.opacity = fade;
    w.line.visible = fade > 0;
    (w.grid.material as THREE.LineBasicMaterial).opacity = GRID_OPACITY * fade;
    const drawing = count > 0 && count < w.segs.length && fade > 0;
    pen.current!.visible = drawing;
    if (drawing) pen.current!.position.set(...w.segs[count - 1][1]);

    const s = wipe(timing, t, area.from, area.to);
    setWipe(planes, s);
    const crossing = s > area.from && s < area.to;
    // The front spans only the area: where the line X + Z = s crosses its floor.
    const xa = Math.max(area.x0, s - area.y1);
    const xb = Math.min(area.x1, s - area.y0);
    front.current!.visible = crossing && xb > xa;
    const xc = (xa + xb) / 2;
    front.current!.position.set(xc, 0, s - xc);
    front.current!.scale.set(Math.max(0.01, (xb - xa) * Math.SQRT2), 1, 1);
  });

  return (
    <>
      <primitive object={w.line} />
      <primitive object={w.grid} />
      <mesh ref={pen} material={w.penMat}>
        <sphereGeometry args={[0.07, 12, 10]} />
      </mesh>
      {/* The wipe's front: a vertical plane through X + Z = s (normal along X + Z), and its line on the floor. */}
      <group ref={front} rotation={[0, Math.PI / 4, 0]}>
        <mesh material={w.sheet} position={[0, area.height / 2 + area.floor - 0.02, 0]}>
          <planeGeometry args={[1, area.height]} />
        </mesh>
        <mesh material={w.floorLine} position={[0, area.floor, 0]}>
          <boxGeometry args={[1, 0.025, 0.04]} />
        </mesh>
      </group>
    </>
  );
}
