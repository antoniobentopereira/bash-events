/*
 * The garden wedding's built world, at real size, from the Hero world's plan (layout.ts): the lawn inside the
 * hedges and the parkland beyond, trees in the wind, the flower arch (white posts and a top thick with roses, both
 * posts climbed by flowers, as in clip C2), the blush runner lined with flowers, the white chairs in their rows,
 * the marquee (a pitched white roof, side poles, a parquet dance floor), the long tables laid for dinner (white
 * linen, gold runners, flowers, plates, glasses and candles, chairs down both sides) under their own strings of
 * lights, the bar, and strings of warm bulbs crossing over the aisle. Lit by a golden-hour sky and a low sun.
 * Static geometry is merged per material (one draw call each).
 */
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { clipTo, HUE } from "../festa/kit";
import { box, merge, metresUV, rod } from "../festa/geometry";
import { rng } from "../festa/crowd";
import { useWorld } from "../festa/World";
import { drift } from "../motion";
import { slab, treeGeometry } from "../tennis/Grounds";
import { useGarden, type GardenMaterials } from "./kit";
import {
  AISLE_BLOOMS, ARCH, ARCH_BLOOMS, BAR, CEREMONY, GARDEN, GROUND, HEDGE_TOP, HEDGES, LIGHT_POST, LIGHT_POSTS, MARQUEE, RUNNER, SEATS, STRINGS, TABLE_BLOOMS,
  TABLE_LIGHT_POSTS, TABLE_SEATS, TABLE_STRINGS, TABLES, TREES,
} from "./layout";
import { CHAIR } from "./plan";
import type { FlowerTone } from "../../../src/site/heroWorld/scene";

type Geo = THREE.BufferGeometry;
type MatName = keyof GardenMaterials;

/** Collects geometry per material, then merges each list into one mesh. */
class Builder {
  parts = new Map<MatName, Geo[]>();
  add(m: MatName, ...g: Geo[]) {
    const list = this.parts.get(m) ?? [];
    list.push(...g);
    this.parts.set(m, list);
  }
  build() {
    return [...this.parts.entries()].map(([m, list]) => [m, merge(list)] as const);
  }
}

/** A white Chiavari-style chair whose guest faces -x: legs, the seat, and a back of posts and rails on its +x side. */
function chairGeometry(): Geo {
  const h = CHAIR.side / 2;
  const back = h - 0.03;
  const parts: Geo[] = [slab(-h, h, -h, h, CHAIR.seat - 0.04, CHAIR.seat)];
  for (const [x, y] of [[-h + 0.03, -h + 0.03], [-h + 0.03, h - 0.03], [back, -h + 0.03], [back, h - 0.03]]) parts.push(rod([x, 0, y], [x, x === back ? 0.95 : CHAIR.seat, y], 0.016));
  for (const z of [0.62, 0.76, 0.9]) parts.push(rod([back, z, -h + 0.03], [back, z, h - 0.03], 0.012));
  return merge(parts);
}

const FLOWER: Record<FlowerTone | "blush", MatName> = { pink: "petalPink", white: "petalWhite", red: "petalRed", blush: "petalBlush" };

/**
 * A cluster of flowers `r` metres across centred at three.js (x, y, z): roses (small lumpy balls) over a mound,
 * most near its surface, and leaves between them. Seeded, so it is the same in every frame.
 */
function bloom(b: Builder, at: THREE.Vector3Tuple, r: number, tones: (FlowerTone | "blush")[], seed: number, squash = 0.75) {
  const rand = rng(seed);
  const flowers = Math.round(24 + 260 * r * r);
  for (let i = 0; i < flowers; i++) {
    const v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).normalize().multiplyScalar(r * (0.7 + 0.3 * rand()));
    const size = 0.035 + rand() * 0.035;
    const g = new THREE.IcosahedronGeometry(size, 1).scale(1, 0.8, 1).translate(at[0] + v.x, at[1] + v.y * squash, at[2] + v.z);
    b.add(FLOWER[tones[Math.floor(rand() * tones.length)]], metresUV(g));
  }
  for (let i = 0; i < flowers * 0.6; i++) {
    const v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).normalize().multiplyScalar(r * (0.75 + 0.35 * rand()));
    const g = new THREE.IcosahedronGeometry(1, 0).scale(0.07, 0.012, 0.035);
    g.rotateX(rand() * 3).rotateY(rand() * 6).rotateZ(rand() * 3).translate(at[0] + v.x, at[1] + v.y * squash, at[2] + v.z);
    b.add("leaf", metresUV(g));
  }
}

/** Every static part of the garden, merged per material. */
function buildGarden() {
  const b = new Builder();
  b.add("lawn", slab(GARDEN.x0, GARDEN.x1, GARDEN.y0, GARDEN.y1, 0, GROUND));
  b.add("lawnFar", metresUV(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2).translate(16, GROUND - 0.02, 20)));
  for (const h of HEDGES) b.add("hedge", slab(h.x0, h.x1, h.y0, h.y1, GROUND, HEDGE_TOP));

  // The arch: two white posts and a top beam, thick with roses over the top and climbing the posts.
  const post = 0.1;
  for (const y of [ARCH.y0, ARCH.y1]) b.add("paint", slab(ARCH.x - post, ARCH.x + post, y - post, y + post, GROUND, ARCH.top));
  b.add("paint", slab(ARCH.x - post, ARCH.x + post, ARCH.y0 - 0.3, ARCH.y1 + 0.3, ARCH.top - 0.12, ARCH.top));
  ARCH_BLOOMS.forEach((p, i) => bloom(b, [p.x, p.z, p.y], p.r, p.tones, 100 + i));
  for (let y = ARCH.y0 - 0.2, i = 0; y <= ARCH.y1 + 0.2; y += 0.38, i++) bloom(b, [ARCH.x, ARCH.top + 0.05, y], 0.42, ["blush", "white", "pink", "white"], 200 + i, 0.6);
  // Both posts climbed by flowers from the top to the ground (clip C2's arch), and flowers at both posts' feet.
  for (const [k, y] of [ARCH.y0, ARCH.y1].entries())
    for (let z = ARCH.top - 0.35, i = 0; z > 0.5; z -= 0.3, i++) bloom(b, [ARCH.x + 0.05, z, y + 0.06 * Math.sin(i * 1.7 + k)], 0.3 - (i % 3) * 0.03, ["white", "blush", "pink", "white"], 300 + k * 40 + i);
  for (const y of [ARCH.y0, ARCH.y1]) bloom(b, [ARCH.x + 0.1, GROUND + 0.35, y], 0.5, ["white", "blush", "pink", "red"], 400 + Math.round(y), 0.7);

  // The blush runner down the aisle, and low flowers at each row's end along it.
  b.add("runner", slab(RUNNER.x0, RUNNER.x1, RUNNER.y0, RUNNER.y1, GROUND, GROUND + 0.012));
  AISLE_BLOOMS.forEach((p, i) => bloom(b, [p.x, GROUND + 0.28, p.y], 0.24, ["white", "blush", "white", "pink"], 500 + i));

  marquee(b);
  tables(b);
  b.add("bar", slab(BAR.x0, BAR.x1, BAR.y0, BAR.y1, GROUND, BAR.z1));

  // The string lights' wooden posts (over the aisle, and over the long tables).
  for (const p of LIGHT_POSTS) b.add("wood", box(0.12, LIGHT_POST, 0.12).translate(p.x, GROUND, p.y));
  for (const p of TABLE_LIGHT_POSTS) b.add("wood", box(0.12, p.top, 0.12).translate(p.x, GROUND, p.y));
  return b.build();
}

/**
 * The marquee: poles at the corners and every few metres down its long sides, a pitched canvas roof (two slopes
 * from the eaves up to the ridge along its length, a gable at each end) with a valance round the eaves, and a
 * parquet dance floor inside.
 */
function marquee(b: Builder) {
  const m = MARQUEE;
  const o = m.overhang;
  const mid = (m.y0 + m.y1) / 2;
  const half = (m.y1 - m.y0) / 2 + o;
  const xs = Array.from({ length: m.sidePoles + 1 }, (_, i) => m.x0 + ((m.x1 - m.x0) * i) / m.sidePoles);
  for (const x of xs) for (const y of [m.y0, m.y1]) b.add("paint", rod([x, GROUND, y], [x, m.pole, y], 0.06, 10));
  // The ridge pole's two end poles.
  for (const x of [m.x0, m.x1]) b.add("paint", rod([x, GROUND, mid], [x, m.pole + m.ridge, mid], 0.07, 10));
  const slope = Math.hypot(half, m.ridge);
  const pitch = Math.atan2(m.ridge, half);
  for (const side of [-1, 1]) {
    const roof = new THREE.BoxGeometry(m.x1 - m.x0 + 2 * o, 0.04, slope);
    roof.rotateX(side * pitch).translate((m.x0 + m.x1) / 2, m.pole + m.ridge / 2, mid + (side * half) / 2);
    b.add("canvas", metresUV(roof));
  }
  // The gables: a triangle of canvas at each end.
  const gable = new THREE.Shape([new THREE.Vector2(-half, 0), new THREE.Vector2(half, 0), new THREE.Vector2(0, m.ridge)]);
  for (const x of [m.x0 - o, m.x1 + o]) b.add("canvas", metresUV(new THREE.ExtrudeGeometry(gable, { depth: 0.04, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x, m.pole, mid)));
  // The valance: a short skirt of canvas hanging round the eaves.
  const v = 0.35;
  b.add("canvas", slab(m.x0 - o, m.x1 + o, m.y0 - o, m.y0 - o + 0.03, m.pole - v, m.pole));
  b.add("canvas", slab(m.x0 - o, m.x1 + o, m.y1 + o - 0.03, m.y1 + o, m.pole - v, m.pole));
  b.add("canvas", slab(m.x0 - o, m.x0 - o + 0.03, m.y0 - o, m.y1 + o, m.pole - v, m.pole));
  b.add("canvas", slab(m.x1 + o - 0.03, m.x1 + o, m.y0 - o, m.y1 + o, m.pole - v, m.pole));
  b.add("parquet", slab(m.floor.x0, m.floor.x1, m.floor.y0, m.floor.y1, GROUND, GROUND + 0.04));
}

/**
 * The long tables laid for dinner: white linen to the ground, a gold runner, the Hero world's flowers down the
 * middle, and at every place a plate, a glass, and between the flowers candles.
 */
function tables(b: Builder) {
  for (const t of TABLES) {
    b.add("linen", slab(t.x0, t.x1, t.y0, t.y1, GROUND, t.z1));
    b.add("gold", slab(t.x0, t.x1, t.y0 + 0.35, t.y1 - 0.35, t.z1, t.z1 + 0.01));
    for (let x = t.x0 + 0.6; x < t.x1 - 0.4; x += 0.8) {
      const y = (t.y0 + t.y1) / 2 + (Math.round(x * 10) % 2 ? 0.08 : -0.08);
      b.add("china", metresUV(new THREE.CylinderGeometry(0.03, 0.035, 0.12, 10).translate(x, t.z1 + 0.07, y)));
      b.add("flame", new THREE.SphereGeometry(0.012, 6, 4).scale(1, 1.8, 1).translate(x, t.z1 + 0.15, y));
    }
  }
  TABLE_BLOOMS.forEach((p, i) => bloom(b, [p.x, p.z, p.y], p.r * 0.8, p.tones, 700 + i, 0.55));
  for (const s of TABLE_SEATS) {
    const table = TABLES.find((t) => s.x > t.x0 && s.x < t.x1 && Math.abs(s.y - (t.y0 + t.y1) / 2) < 1.2)!;
    const edge = s.turn > 0 ? table.y0 + 0.22 : table.y1 - 0.22;
    b.add("china", metresUV(new THREE.CylinderGeometry(0.13, 0.11, 0.015, 20).translate(s.x, table.z1 + 0.01, edge)));
    b.add("glass", metresUV(new THREE.CylinderGeometry(0.035, 0.03, 0.15, 10).translate(s.x + 0.2, table.z1 + 0.08, edge + Math.sign(s.turn) * 0.12)));
  }
}

/**
 * Trees: the Hero world's along the hedges, real size, and a wooded hillside beyond the garden (Santa Teresa),
 * so the arch stands against green.
 */
function treeSpots() {
  const rand = rng(11);
  const spots = TREES.map((t) => ({ x: t.x, y: t.y, h: 6.5 + rand() * 2, r: 2.2 + rand() * 0.6, far: false }));
  // Beyond the hedge behind the arch, thinning out toward the left (the sun's side, so it reaches the rows).
  for (let i = 0; i < 24; i++) {
    const x = -10 - rand() * 50;
    const y = -14 + rand() * 46;
    spots.push({ x, y, h: 6 + rand() * 5, r: 2.6 + rand() * 1.6, far: true });
  }
  for (let i = 0; i < 14; i++) spots.push({ x: 4 + rand() * 26, y: -4 - rand() * 14, h: 7 + rand() * 5, r: 2.6 + rand() * 1.4, far: true });
  return spots;
}

/** The crowns' two greens, in the garden and in the parkland beyond. */
const LEAVES = { near: ["leaves", "leavesLight"], far: ["leavesFar", "leavesLightFar"] } as const;

/** A tree swaying in the wind; `far` ones (the parkland beyond the hedge) are outside the reveal's wipe. */
function Tree({ x, y, h, r, seed, far }: { x: number; y: number; h: number; r: number; seed: number; far: boolean }) {
  const { mats } = useGarden();
  const crown = useRef<THREE.Group>(null);
  const geo = useMemo(() => treeGeometry(h, r, seed), [h, r, seed]);
  useWorld((t) => {
    const g = crown.current;
    if (!g) return;
    g.rotation.x = 0.012 * drift(t * 0.9, seed);
    g.rotation.z = 0.018 * drift(t * 0.7, seed + 2) + 0.01;
  });
  return (
    <group position={[x, GROUND, y]}>
      <mesh geometry={geo.trunk} material={far ? mats.trunkFar : mats.trunk} castShadow receiveShadow />
      <group ref={crown}>
        <mesh geometry={geo.crown} material={mats[LEAVES[far ? "far" : "near"][seed % 2 > 1 ? 1 : 0]]} position={[0, h * 0.62 + r * 0.35, 0]} castShadow receiveShadow />
      </group>
    </group>
  );
}

/** Strings of warm bulbs (over the aisle, over the long tables), on a dark wire, each bulb flickering very slightly. */
function StringLights({ glow, strings }: { glow: number; strings: typeof STRINGS }) {
  const { mats, real } = useGarden();
  const bulbs = useRef<THREE.InstancedMesh>(null);
  const g = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const wires: Geo[] = [];
    for (const s of strings) {
      const [a, b] = [new THREE.Vector3(...s.from), new THREE.Vector3(...s.to)];
      const p = (u: number) => a.clone().lerp(b, u).add(new THREE.Vector3(0, -s.sag * 4 * u * (1 - u), 0));
      for (let i = 0; i < s.bulbs; i++) points.push(p((i + 0.5) / s.bulbs).add(new THREE.Vector3(0, -0.07, 0)));
      wires.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 16 }, (_, i) => p(i / 15))), 32, 0.006, 4));
    }
    const rand = rng(5);
    return { points, wire: merge(wires), bulb: new THREE.SphereGeometry(0.04, 10, 8), material: clipTo(new THREE.MeshBasicMaterial({ color: "#ffffff" }), real), seeds: points.map(() => rand() * 10) };
  }, [strings, real]);
  useLayoutEffect(() => {
    const mesh = bulbs.current!;
    g.points.forEach((p, i) => mesh.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z)));
    mesh.instanceMatrix.needsUpdate = true;
  }, [g]);
  const warm = useMemo(() => new THREE.Color(HUE.bulb), []);
  useWorld((t) => {
    const mesh = bulbs.current!;
    g.seeds.forEach((s, i) => mesh.setColorAt(i, warm.clone().multiplyScalar(glow * (1 + 0.06 * Math.sin(t * 6.3 + s) * Math.sin(t * 2.1 + s * 3)))));
    mesh.instanceColor!.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={bulbs} args={[g.bulb, g.material, g.points.length]} frustumCulled={false} />
      <mesh geometry={g.wire} material={mats.wire} />
    </>
  );
}

/**
 * Golden hour: a sunset sky (Poly Haven's aarfontein_dusk, CC0) lights everything softly and shows above the trees,
 * and the sun comes in low and warm from the left of the arch, raking across the rows (long shadows toward the
 * camera's right).
 */
export const GOLDEN = { env: 0.3, background: 1, rotation: 4.8, sun: 9, sunColor: "#ffb466", sunFrom: [0.5, 0.26, 0.82] as THREE.Vector3Tuple, fog: "#e9c79c", fogNear: 50, fogFar: 220, bulbs: 4 };

/** Surfaces lying on the ground, which cast no shadow. */
const FLAT = new Set<MatName>(["lawn", "lawnFar", "runner", "parquet", "flame"]);

const MIDDLE = new THREE.Vector3((CEREMONY.firstRow + CEREMONY.lastRow) / 2, 0, CEREMONY.aisleY);
const REACH = 26;

function Light() {
  const { scene } = useThree();
  const { assets } = useGarden();
  useLayoutEffect(() => {
    const map = assets.hdris.dusk;
    scene.background = map;
    scene.environment = map;
    scene.backgroundIntensity = GOLDEN.background;
    scene.environmentIntensity = GOLDEN.env;
    scene.backgroundRotation.set(0, GOLDEN.rotation, 0);
    scene.environmentRotation.set(0, GOLDEN.rotation, 0);
    scene.fog = new THREE.Fog(GOLDEN.fog, GOLDEN.fogNear, GOLDEN.fogFar);
  }, [scene, assets]);
  const from = new THREE.Vector3(...GOLDEN.sunFrom).normalize().multiplyScalar(90).add(MIDDLE);
  return (
    <directionalLight
      position={from.toArray()}
      intensity={GOLDEN.sun}
      color={GOLDEN.sunColor}
      castShadow
      shadow-mapSize={[4096, 4096]}
      shadow-bias={-0.0003}
      shadow-normalBias={0.04}
      shadow-radius={3}
      shadow-camera-left={-REACH}
      shadow-camera-right={REACH}
      shadow-camera-top={REACH}
      shadow-camera-bottom={-REACH}
      shadow-camera-near={10}
      shadow-camera-far={200}
      ref={(l) => {
        if (!l) return;
        l.target.position.copy(MIDDLE);
        l.target.updateMatrixWorld();
      }}
    />
  );
}

/** The long tables' chairs: the ceremony's chair, turned to face its table. */
const TABLE_CHAIRS = TABLE_SEATS.map((s) => new THREE.Matrix4().compose(new THREE.Vector3(s.x, GROUND, s.y), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.turn), new THREE.Vector3(1, 1, 1)));

/** The bulbs at night (the four worlds' night stage), when they carry the garden's light. */
const NIGHT_BULBS = 16;

/** The garden; `night` leaves out the golden-hour sky and sun (the night stage lights it) and turns the bulbs up. */
export function Garden({ night = false }: { night?: boolean } = {}) {
  const { mats } = useGarden();
  const parts = useMemo(buildGarden, []);
  const chair = useMemo(chairGeometry, []);
  const trees = useMemo(treeSpots, []);
  return (
    <>
      {!night && <Light />}
      {parts.map(([m, g]) => (
        <mesh key={m} geometry={g} material={mats[m]} castShadow={!FLAT.has(m)} receiveShadow />
      ))}
      <instancedMesh
        args={[chair, mats.paint, SEATS.length]}
        ref={(mesh) => {
          if (!mesh) return;
          SEATS.forEach((s, i) => mesh.setMatrixAt(i, new THREE.Matrix4().makeTranslation(s.x, GROUND, s.y)));
          mesh.instanceMatrix.needsUpdate = true;
        }}
        castShadow
        receiveShadow
      />
      <instancedMesh
        args={[chair, mats.paint, TABLE_CHAIRS.length]}
        ref={(mesh) => {
          if (!mesh) return;
          TABLE_CHAIRS.forEach((m, i) => mesh.setMatrixAt(i, m));
          mesh.instanceMatrix.needsUpdate = true;
        }}
        castShadow
        receiveShadow
      />
      {trees.map((t, i) => (
        <Tree key={i} {...t} seed={i * 1.37} />
      ))}
      <StringLights glow={night ? NIGHT_BULBS : GOLDEN.bulbs} strings={STRINGS} />
      <StringLights glow={night ? NIGHT_BULBS : GOLDEN.bulbs} strings={TABLE_STRINGS} />
    </>
  );
}
