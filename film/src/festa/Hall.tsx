/*
 * Casa Amendoeira's hall, set for Ana's festa: the architecture and everything on the floor, at real sizes, on
 * the Hero world's plan (layout.ts). The parts that move (the speakers' cones, the LED wall) register with the
 * world clock; lights, people and the cake's sparklers are in their own files.
 */
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { BAR, CAKE, DANCE, DRAPES, FLOOR, HALL, TABLES, TRUSS, at } from "./layout";
import { box, drum, merge, metresUV, rod, truss } from "./geometry";
import { clipTo, HUE, useFesta } from "./kit";
import { rng } from "./crowd";
import { BEAT, BAR_1 } from "../beats";
import { useWorld } from "./World";
import { clamp, easeInOut } from "../motion";

const m4 = () => new THREE.Matrix4();
const T = (x: number, y: number, z: number) => m4().makeTranslation(x, y, z);

/** A mesh that casts and takes shadows. */
const Solid = ({ geometry, material, position }: { geometry: THREE.BufferGeometry; material: THREE.Material; position?: THREE.Vector3Tuple }) => (
  <mesh geometry={geometry} material={material} position={position} castShadow receiveShadow />
);

/** The same geometry at many places (chairs, plates, bottles): one instanced mesh. */
function Many({ geometry, material, matrices, colors, shadows = true }: { geometry: THREE.BufferGeometry; material: THREE.Material; matrices: THREE.Matrix4[]; colors?: THREE.Color[]; shadows?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    colors?.forEach((c, i) => mesh.setColorAt(i, c));
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [matrices, colors]);
  return <instancedMesh ref={ref} args={[geometry, material, matrices.length]} castShadow={shadows} receiveShadow />;
}

/** A drape: velvet hanging in folds, `w` wide and `h` tall, facing +Z in its own frame. */
function drapeGeometry(w: number, h: number) {
  const g = new THREE.PlaneGeometry(w, h, Math.round(w * 30), 8);
  const pos = g.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const fall = 0.6 + 0.4 * (0.5 - y / h); // deeper folds toward the floor
    pos.setZ(i, 0.07 * fall * (Math.sin(x * 9.5) + 0.35 * Math.sin(x * 23 + 1)));
  }
  g.computeVertexNormals();
  return metresUV(g.translate(0, h / 2, 0));
}

function Architecture() {
  const { mats } = useFesta();
  const g = useMemo(() => {
    const w = HALL.x1 - HALL.x0;
    const d = HALL.y1 - HALL.y0;
    const pilasters = [
      ...[5.5, 9.5, 20.2].map((x) => [box(0.5, HALL.height, 0.16), T(x, 0, HALL.y0 + 0.08)] as [THREE.BufferGeometry, THREE.Matrix4]),
      ...[9.2, 19.2, 24.6].map((y) => [box(0.16, HALL.height, 0.5), T(HALL.x0 + 0.08, 0, y)] as [THREE.BufferGeometry, THREE.Matrix4]),
    ];
    return {
      dance: box(DANCE.x1 - DANCE.x0, DANCE.top - FLOOR, DANCE.y1 - DANCE.y0),
      drapes: DRAPES.map((dr) => drapeGeometry(dr.to - dr.from + 1.2, HALL.height - 0.9 - FLOOR)),
      voidFloor: box(160, 0.02, 160),
      carpet: box(w, FLOOR, d),
      backWall: box(w + HALL.wall, HALL.height, HALL.wall),
      barWall: box(HALL.wall, HALL.height, d + HALL.wall),
      pilasters: merge(pilasters),
      cornice: merge([
        [box(w, 0.22, 0.24), T(HALL.x0 + w / 2, HALL.height - 0.5, HALL.y0 + 0.12)],
        [box(0.24, 0.22, d), T(HALL.x0 + 0.12, HALL.height - 0.5, HALL.y0 + d / 2)],
      ]),
      skirting: merge([
        [box(w, 0.14, 0.03), T(HALL.x0 + w / 2, FLOOR, HALL.y0 + 0.015)],
        [box(0.03, 0.14, d), T(HALL.x0 + 0.015, FLOOR, HALL.y0 + d / 2)],
      ]),
    };
  }, []);
  return (
    <>
      <mesh geometry={g.voidFloor} material={mats.void} position={[16, -0.02, 14]} receiveShadow />
      <Solid geometry={g.carpet} material={mats.carpet} position={[(HALL.x0 + HALL.x1) / 2, 0, (HALL.y0 + HALL.y1) / 2]} />
      <Solid geometry={g.backWall} material={mats.plaster} position={[(HALL.x0 + HALL.x1) / 2 - HALL.wall / 2, 0, HALL.y0 - HALL.wall / 2]} />
      <Solid geometry={g.barWall} material={mats.plaster} position={[HALL.x0 - HALL.wall / 2, 0, (HALL.y0 + HALL.y1) / 2 - HALL.wall / 2]} />
      <Solid geometry={g.pilasters} material={mats.plaster} />
      <Solid geometry={g.cornice} material={mats.plaster} />
      <Solid geometry={g.skirting} material={mats.walnut} />
      {DRAPES.map((d, i) => {
        const geometry = g.drapes[i];
        const mid = (d.from + d.to) / 2;
        // The back wall's drapes face +Z; the bar wall's turn to face +X.
        return d.plane === "y" ? (
          <mesh key={i} geometry={geometry} material={mats.drape} position={[mid, FLOOR, HALL.y0 + 0.12]} castShadow receiveShadow />
        ) : (
          <mesh key={i} geometry={geometry} material={mats.drape} position={[HALL.x0 + 0.12, FLOOR, mid]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow />
        );
      })}
      <Solid geometry={g.dance} material={mats.parquet} position={[(DANCE.x0 + DANCE.x1) / 2, FLOOR, (DANCE.y0 + DANCE.y1) / 2]} />
    </>
  );
}

/** How far the speakers turn (15°, toward the dance floor's middle, away from the neighbours) and how fast. */
const SPEAKER_TURN = THREE.MathUtils.degToRad(15);
export const SPEAKER_TURN_FOR = 0.45;

/**
 * The DJ stage: the deck, the booth with its red LED front and decks, two speakers whose cones pump on the beat, the
 * LED wall. From `speakersTurnAt` (world seconds) the speakers turn 15° (the 3D Studio's sound check, shot 5).
 */
function DjStage({ speakersTurnAt }: { speakersTurnAt?: number }) {
  const { mats, real } = useFesta();
  const deckTop = 1.1;
  const speakers = useRef<(THREE.Group | null)[]>([]);
  const led = useMemo(() => {
    // The LED wall: bands of pink, violet and Bash red that scroll; a pixel grid over them.
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 64;
    const g = c.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, 256, 0);
    [HUE.pink, HUE.violet, HUE.red, HUE.magenta, HUE.pink].forEach((col, i, a) => grad.addColorStop(i / (a.length - 1), col));
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 64);
    g.fillStyle = "rgba(0,0,0,0.55)";
    for (let x = 0; x < 256; x += 4) g.fillRect(x, 0, 1, 64);
    for (let y = 0; y < 64; y += 4) g.fillRect(0, y, 256, 1);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    const mat = clipTo(new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.6, 1.6, 1.6) }), real) as THREE.MeshBasicMaterial;
    return { tex, mat };
  }, [real]);
  const redFront = useMemo(() => clipTo(new THREE.MeshBasicMaterial({ color: new THREE.Color(HUE.red).multiplyScalar(2.2) }), real), [real]);
  const g = useMemo(
    () => ({
      deck: box(8, deckTop - FLOOR, 2.6),
      booth: box(3, 1, 1.2),
      decks: merge([
        [box(2.2, 0.1, 0.7), T(0, 0, 0)],
        [drum(0.16, 0.03, 32), T(-0.65, 0.1, 0)],
        [drum(0.16, 0.03, 32), T(0.65, 0.1, 0)],
        [box(0.5, 0.06, 0.45), T(0, 0.1, 0)],
      ]),
      speaker: box(1.1, 1.8, 1.1),
      cone: drum(0.3, 0.06, 40).rotateX(Math.PI / 2),
      led: new THREE.PlaneGeometry(5, 2.2),
      redFront: new THREE.PlaneGeometry(2.6, 0.6),
    }),
    [],
  );
  useWorld((t) => {
    led.tex.offset.x = t * 0.08;
    const beat = ((t - BAR_1) / BEAT) % 1;
    const pump = 1 + 0.9 * Math.exp(-beat * 9);
    speakers.current.forEach((g) => g?.children.forEach((c) => c.name === "cone" && c.scale.set(1, 1, pump)));
    const turn = speakersTurnAt === undefined ? 0 : SPEAKER_TURN * easeInOut(clamp((t - speakersTurnAt) / SPEAKER_TURN_FOR));
    // The left speaker turns right and the right one left: both toward the floor's middle.
    speakers.current.forEach((g, i) => g && (g.rotation.y = i === 0 ? turn : -turn));
  });
  return (
    <>
      <Solid geometry={g.deck} material={mats.stage} position={[15.5, FLOOR, 4.3]} />
      <Solid geometry={g.booth} material={mats.black} position={[15.5, deckTop, 4.2]} />
      <mesh geometry={g.redFront} material={redFront} position={[15.5, deckTop + 0.5, 4.81]} />
      <Solid geometry={g.decks} material={mats.black} position={[15.5, deckTop + 1, 4.15]} />
      {/* Each speaker turns about its own middle, its cones with it. */}
      {[12.55, 18.75].map((x, i) => (
        <group key={x} ref={(el) => void (speakers.current[i] = el)} position={[x, deckTop, 3.95]}>
          <Solid geometry={g.speaker} material={mats.black} />
          {[0.5, 1.25].map((y) => (
            <mesh key={y} name="cone" geometry={g.cone} material={mats.rubber} position={[0, y, 0.55]} />
          ))}
        </group>
      ))}
      <mesh geometry={g.led} material={led.mat} position={[15.5, 3.55, HALL.y0 + 0.02]} />
    </>
  );
}

/** The 13 round tables: floor-length white cloths, eight gold chairs each, plates, glasses, flowers in a gold vase. */
function Tables() {
  const { mats } = useFesta();
  /** The tablecloth's top. */
  const top = FLOOR + 0.77;
  const g = useMemo(() => {
    const leg = (x: number, z: number) => rod([x, 0, z], [x, 0.45, z], 0.014);
    const chair = merge([
      leg(-0.19, -0.19),
      leg(0.19, -0.19),
      leg(-0.19, 0.19),
      leg(0.19, 0.19),
      [box(0.42, 0.03, 0.42), T(0, 0.43, 0)],
      rod([-0.19, 0.45, 0.19], [-0.19, 0.95, 0.2], 0.014),
      rod([0.19, 0.45, 0.19], [0.19, 0.95, 0.2], 0.014),
      ...[0.62, 0.78, 0.93].map((y) => rod([-0.19, y, 0.195], [0.19, y, 0.195], 0.011)),
      ...[-0.1, 0, 0.1].map((x) => rod([x, 0.62, 0.195], [x, 0.93, 0.195], 0.008)),
    ]);
    const chairs: THREE.Matrix4[] = [];
    const cushions: THREE.Matrix4[] = [];
    const plates: THREE.Matrix4[] = [];
    const glasses: THREE.Matrix4[] = [];
    const petals: THREE.Matrix4[] = [];
    const petalColors: THREE.Color[] = [];
    const leaves: THREE.Matrix4[] = [];
    const rand = rng(63);
    const tones = [HUE.pink, HUE.flowerRed, "#fbf6f0", "#f7c6d4"].map((c) => new THREE.Color(c));
    for (const t of TABLES) {
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + 0.2;
        const [cx, cz] = [t.x + Math.cos(a) * 1.58, t.y + Math.sin(a) * 1.58];
        const face = m4().makeRotationY(-a - Math.PI / 2);
        chairs.push(T(cx, FLOOR, cz).multiply(face));
        cushions.push(T(cx, FLOOR + 0.46, cz).multiply(face));
        const [px, pz] = [t.x + Math.cos(a) * 0.88, t.y + Math.sin(a) * 0.88];
        plates.push(T(px, top, pz));
        glasses.push(T(t.x + Math.cos(a + 0.28) * 0.72, top, t.y + Math.sin(a + 0.28) * 0.72));
      }
      for (let k = 0; k < 34; k++) {
        const u = rand() * Math.PI * 2;
        const v = Math.acos(1 - rand() * 1.3);
        const r = 0.24 + rand() * 0.08;
        const p = new THREE.Vector3(Math.sin(v) * Math.cos(u) * r, Math.cos(v) * r * 0.8, Math.sin(v) * Math.sin(u) * r);
        const s = 0.055 + rand() * 0.035;
        const m = T(t.x + p.x, top + 0.44 + p.y, t.y + p.z).multiply(m4().makeScale(s, s * 0.8, s));
        if (k % 6 === 5) leaves.push(m.multiply(m4().makeScale(1.3, 0.4, 0.8)));
        else {
          petals.push(m);
          petalColors.push(tones[Math.floor(rand() * tones.length)]);
        }
      }
    }
    return {
      cloth: drum(1.24, top - FLOOR, 72, 1.3, 28, 0.03),
      chair,
      chairs,
      cushion: box(0.4, 0.05, 0.4),
      cushions,
      plate: drum(0.14, 0.014, 32),
      plates,
      glass: drum(0.035, 0.15, 16, 0.03),
      glasses,
      vase: drum(0.1, 0.36, 24, 0.07),
      bloom: new THREE.IcosahedronGeometry(1, 2),
      petals,
      petalColors,
      leaves,
    };
  }, [top]);
  return (
    <>
      {TABLES.map((t) => (
        <group key={`${t.x},${t.y}`}>
          <Solid geometry={g.cloth} material={mats.linen} position={[t.x, FLOOR, t.y]} />
          <Solid geometry={g.vase} material={mats.brass} position={[t.x, top, t.y]} />
        </group>
      ))}
      <Many geometry={g.chair} material={mats.brass} matrices={g.chairs} />
      <Many geometry={g.cushion} material={mats.linen} matrices={g.cushions} />
      <Many geometry={g.plate} material={mats.china} matrices={g.plates} shadows={false} />
      <Many geometry={g.glass} material={mats.glass} matrices={g.glasses} shadows={false} />
      <Many geometry={g.bloom} material={mats.petal} matrices={g.petals} colors={g.petalColors} />
      <Many geometry={g.bloom} material={mats.leaf} matrices={g.leaves} />
    </>
  );
}

/** The bar: a walnut counter with a stone top and a brass foot rail, the back bar's lit shelves of bottles, five stools. */
function Bar() {
  const { mats, real } = useFesta();
  const [c0, c1] = BAR.counter;
  const len = BAR.y1 - BAR.y0;
  const mid = (BAR.y0 + BAR.y1) / 2;
  const backlight = useMemo(() => clipTo(new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffb260").multiplyScalar(0.55) }), real), [real]);
  const g = useMemo(() => {
    const bottles: THREE.Matrix4[] = [];
    const colors: THREE.Color[] = [];
    const rand = rng(21);
    const tones = ["#7a4a17", "#2f5a2a", "#d9d2c0", "#3a1f12", "#9a6a2a", "#1f3a4a"].map((c) => new THREE.Color(c));
    for (const shelf of [1.75, 2.25, 2.75])
      for (let z = BAR.y0 + 0.35; z < BAR.y1 - 0.3; z += 0.16 + rand() * 0.06) {
        const s = 0.85 + rand() * 0.35;
        bottles.push(T(3.22 + rand() * 0.06, shelf + 0.02, z).multiply(m4().makeScale(s, s, s)));
        colors.push(tones[Math.floor(rand() * tones.length)]);
      }
    const bottle = merge([drum(0.038, 0.22, 16), [drum(0.014, 0.1, 10, 0.03), T(0, 0.22, 0)]]);
    const stool = merge([
      [drum(0.22, 0.02, 32), T(0, 0, 0)],
      rod([0, 0, 0], [0, 0.72, 0], 0.025, 12),
      [new THREE.TorusGeometry(0.17, 0.012, 8, 32).rotateX(Math.PI / 2), T(0, 0.32, 0)],
    ]);
    return {
      counter: box(c1 - c0, BAR.top - FLOOR, len),
      kick: box(0.04, 0.1, len),
      top: box(c1 - c0 + 0.35, 0.06, len + 0.2),
      rail: rod([c1 + 0.18, FLOOR + 0.22, BAR.y0], [c1 + 0.18, FLOOR + 0.22, BAR.y1], 0.022, 12),
      back: box(0.6, 0.85, len),
      shelves: merge([1.75, 2.25, 2.75].map((y) => [box(0.32, 0.02, len - 0.4), T(0, y, 0)] as [THREE.BufferGeometry, THREE.Matrix4])),
      backlight: new THREE.PlaneGeometry(len - 0.4, 1.4).rotateY(Math.PI / 2),
      bottle,
      bottles,
      colors,
      stool,
      stools: BAR.stools.map((y) => T(BAR.stoolX, FLOOR, y)),
      seat: drum(0.2, 0.07, 32),
      seats: BAR.stools.map((y) => T(BAR.stoolX, FLOOR + 0.72, y)),
    };
  }, [c0, c1, len]);
  return (
    <>
      <Solid geometry={g.counter} material={mats.walnut} position={[(c0 + c1) / 2, FLOOR, mid]} />
      <Solid geometry={g.kick} material={mats.brass} position={[c1 + 0.02, FLOOR, mid]} />
      <Solid geometry={g.top} material={mats.stone} position={[(c0 + c1) / 2 + 0.1, BAR.top, mid]} />
      <Solid geometry={g.rail} material={mats.brass} />
      <Solid geometry={g.back} material={mats.walnut} position={[HALL.x0 + 0.3, FLOOR, mid]} />
      <mesh geometry={g.backlight} material={backlight} position={[HALL.x0 + 0.02, 2.3, mid]} />
      <Solid geometry={g.shelves} material={mats.glass} position={[HALL.x0 + 0.16, 0, mid]} />
      <Many geometry={g.bottle} material={mats.bottle} matrices={g.bottles} colors={g.colors} shadows={false} />
      <Many geometry={g.stool} material={mats.steel} matrices={g.stools} />
      <Many geometry={g.seat} material={mats.black} matrices={g.seats} />
    </>
  );
}

/** The cake table: a blush cloth, the three-tier cake with pearls at each tier, flowers at its foot, the sparklers' sticks. */
function CakeTable() {
  const { mats } = useFesta();
  const [x, , z] = at(CAKE.x, CAKE.y);
  const tiers = [
    { r: 0.6, h: 0.6, y: 1.05, mat: mats.fondantPink },
    { r: 0.42, h: 0.4, y: 1.65, mat: mats.fondantWhite },
    { r: 0.26, h: 0.3, y: 2.05, mat: mats.fondantPink },
  ];
  const g = useMemo(() => {
    const pearls: THREE.Matrix4[] = [];
    for (const t of tiers) {
      const n = Math.round((t.r * Math.PI * 2) / 0.045);
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        pearls.push(T(x + Math.cos(a) * (t.r + 0.01), t.y + 0.02, z + Math.sin(a) * (t.r + 0.01)));
      }
    }
    const rand = rng(5);
    const petals: THREE.Matrix4[] = [];
    const colors: THREE.Color[] = [];
    const tones = [HUE.pink, "#fbf6f0", HUE.flowerRed].map((c) => new THREE.Color(c));
    for (const [cx, cz] of [
      [x - 0.75, z + 0.35],
      [x + 0.6, z + 0.45],
      [x + 0.1, z + 0.7],
    ])
      for (let k = 0; k < 26; k++) {
        const s = 0.05 + rand() * 0.035;
        petals.push(T(cx + (rand() - 0.5) * 0.4, 1.12 + rand() * 0.16, cz + (rand() - 0.5) * 0.3).multiply(m4().makeScale(s, s * 0.8, s)));
        colors.push(tones[Math.floor(rand() * tones.length)]);
      }
    return {
      cloth: drum(1.12, 0.8, 72, 1.2, 26, 0.03),
      tiers: tiers.map((t) => drum(t.r, t.h, 64)),
      pearl: new THREE.SphereGeometry(0.018, 8, 6),
      pearls,
      petal: new THREE.IcosahedronGeometry(1, 2),
      petals,
      colors,
      sticks: merge(SPARKLERS.map(([dx, dz]) => rod([dx, 0, dz], [dx, 0.24, dz], 0.004))),
    };
  }, [x, z]);
  return (
    <>
      <Solid geometry={g.cloth} material={mats.blushLinen} position={[x, FLOOR, z]} />
      {tiers.map((t, i) => (
        <Solid key={i} geometry={g.tiers[i]} material={t.mat} position={[x, t.y, z]} />
      ))}
      <Many geometry={g.pearl} material={mats.china} matrices={g.pearls} shadows={false} />
      <Many geometry={g.petal} material={mats.petal} matrices={g.petals} colors={g.colors} />
      <mesh geometry={g.sticks} material={mats.steel} position={[x, CAKE.z, z]} />
    </>
  );
}

/** Where the sparklers stand on the cake's top tier, relative to its centre (metres). */
export const SPARKLERS: [number, number][] = [
  [-0.1, -0.05],
  [0.11, -0.03],
  [0, 0.11],
];

/** The light rig: a square truss on two posts across the dance floor (the moving heads hang from it, Lights.tsx). */
function Rig() {
  const { mats } = useFesta();
  const g = useMemo(
    () =>
      merge([
        ...TRUSS.posts.map((x) => truss([x, FLOOR, TRUSS.y], [x, TRUSS.top - 0.3, TRUSS.y])),
        truss([TRUSS.x0, TRUSS.top - 0.15, TRUSS.y], [TRUSS.x1, TRUSS.top - 0.15, TRUSS.y]),
        ...TRUSS.posts.map((x) => [box(0.6, 0.02, 0.6), T(x, FLOOR, TRUSS.y)] as [THREE.BufferGeometry, THREE.Matrix4]),
      ]),
    [],
  );
  return <Solid geometry={g} material={mats.steel} />;
}

/** The hall; `speakersTurnAt` turns the DJ's speakers 15° from that moment (world seconds). */
export function Hall({ speakersTurnAt }: { speakersTurnAt?: number } = {}) {
  return (
    <>
      <Architecture />
      <DjStage speakersTurnAt={speakersTurnAt} />
      <Tables />
      <Bar />
      <CakeTable />
      <Rig />
    </>
  );
}
