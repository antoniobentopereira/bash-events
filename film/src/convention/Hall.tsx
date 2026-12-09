/*
 * The convention's hall and its main stage at real size, on the Hero world's plan (layout.ts):
 *  - the building: the concrete floor (the audience's darker), four walls 27 m high with the gates cut into the
 *    front and right ones, the dark roof on deep lattice trusses with high-bay lamps hanging over the expo floor,
 *    the plain fabric banners, and the dark ground outside. The walls face inward and the roof downward, and the
 *    roof is taken away whenever the camera is above it, so from inside the hall is closed and from outside (the
 *    pull back of shot 18) it opens like a diorama;
 *  - the main stage as clip C3 has it: the deck with its red lip, the LED screen on the wall behind, line arrays
 *    hung either side and subs on the deck, the truss over the stage's front and a lighting truss along the
 *    screen's top, a grid of fixtures over it all, the panel's five armchairs and side tables, the lectern, the
 *    floor monitors;
 *  - the audience's seats in rows and blocks, the crush barrier and the rails along the cross aisle.
 * Lights and people are in their own files.
 */
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { box, drum, merge, metresUV, rod, truss } from "../festa/geometry";
import { useWorld } from "../festa/World";
import { useConvention } from "./kit";
import { AUDIENCE, BACK, BANNERS, DECK, FLOOR, GATES, HALL, LECTERN, PANEL, SCREEN, SEATING, SPEAKERS, TRUSS } from "./layout";
import { rowY, seats } from "./plan";

export const T = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);
export type Part = [THREE.BufferGeometry, THREE.Matrix4];
/** Turn a part to face heading `a` (Hero world radians; the part faces three.js -z, toward the stage, unturned). */
export const facing = (x: number, y: number, z: number, a: number) => T(x, z, y).multiply(new THREE.Matrix4().makeRotationY(-Math.PI / 2 - a));

/** A box from floor-plan bounds (Hero world x, y) and heights z0 to z1, in three.js metres. */
export const slab = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): Part => [box(x1 - x0, z1 - z0, y1 - y0), T((x0 + x1) / 2, z0, (y0 + y1) / 2)];

/**
 * A one-sided wall panel facing into the hall: on the `x` edge at `at` (facing +x when `dir` is 1) or the `y`
 * edge, running `from` to `to` along it, `z0` to `z1` high.
 */
export function panel(edge: "x" | "y", at: number, dir: 1 | -1, from: number, to: number, z0: number, z1: number): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(to - from, z1 - z0);
  // A plane faces +z (three.js), which is the Hero world's +y.
  if (edge === "y") g.rotateY(dir === 1 ? 0 : Math.PI).translate((from + to) / 2, (z0 + z1) / 2, at);
  else g.rotateY(dir === 1 ? Math.PI / 2 : -Math.PI / 2).translate(at, (z0 + z1) / 2, (from + to) / 2);
  return metresUV(g);
}

export const Solid = ({ geometry, material, shadow = true }: { geometry: THREE.BufferGeometry; material: THREE.Material; shadow?: boolean }) => (
  <mesh geometry={geometry} material={material} castShadow={shadow} receiveShadow />
);

const BANNER_LIFT = 1.8;
/** The lintel's top: the wall above a gate starts there. */
const opening = (g: (typeof GATES)[number]) => g.lintel.z1;

/** The walls (with the gates' openings), the banners on them, the floor and the ground outside. */
function Building() {
  const { mats } = useConvention();
  const g = useMemo(() => {
    const { x0, x1, y0, y1, height } = HALL;
    const walls: THREE.BufferGeometry[] = [panel("y", y0, 1, x0, x1, 0, height), panel("x", x0, 1, y0, y1, 0, height)];
    // The front (y1) and right (x1) walls, each cut round its gates.
    for (const [edge, at, lo, hi] of [
      ["y", y1, x0, x1],
      ["x", x1, y0, y1],
    ] as const) {
      const cuts = GATES.filter((q) => q.edge === edge).sort((a, b) => a.from - b.from);
      let from = lo;
      for (const c of cuts) {
        walls.push(panel(edge, at, -1, from, c.from, 0, height), panel(edge, at, -1, c.from, c.to, opening(c), height));
        from = c.to;
      }
      walls.push(panel(edge, at, -1, from, hi, 0, height));
    }
    const banners = BANNERS.map((b) => ({
      geometry: panel(b.plane, b.at + 0.06, 1, b.from, b.to, b.z0 * BANNER_LIFT, b.z1 * BANNER_LIFT),
      material: mats.fabric[b.tone],
    }));
    return {
      walls: merge(walls),
      banners,
      floor: merge([slab(x0, x1, y0, y1, -0.5, FLOOR)]),
      slate: merge([slab(AUDIENCE.x0, AUDIENCE.x1, AUDIENCE.y0, AUDIENCE.y1, FLOOR, FLOOR + 0.02)]),
      outside: metresUV(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, -0.02, (y0 + y1) / 2)),
    };
  }, [mats]);
  return (
    <>
      <Solid geometry={g.walls} material={mats.wall} shadow={false} />
      <Solid geometry={g.floor} material={mats.floor} />
      <Solid geometry={g.slate} material={mats.slate} />
      <Solid geometry={g.outside} material={mats.outside} shadow={false} />
      {g.banners.map((b, i) => (
        <Solid key={i} geometry={b.geometry} material={b.material} shadow={false} />
      ))}
    </>
  );
}

/** The roof over it all: lattice trusses across the hall every 12 m, purlins, the high-bay lamps; gone from above. */
function Roof() {
  const { mats } = useConvention();
  const { camera } = useThree();
  const group = useRef<THREE.Group>(null);
  const g = useMemo(() => {
    const { x0, x1, y0, y1, height } = HALL;
    const ys = Array.from({ length: Math.floor((y1 - y0) / 12) }, (_, k) => y0 + 6 + k * 12);
    const lamps: Part[] = [];
    for (const y of ys) for (let x = x0 + 8; x < x1 - 4; x += 12) if (y > AUDIENCE.y1 + 4) lamps.push([drum(0.32, 0.05, 20), T(x, height - 6.05, y)]);
    const drops: Part[] = lamps.map(([, m]) => {
      const p = new THREE.Vector3().setFromMatrixPosition(m);
      return [rod([0, 0, 0], [0, 4.4, 0], 0.012), T(p.x, p.y + 0.05, p.z)];
    });
    const hoods: Part[] = lamps.map(([, m]) => {
      const p = new THREE.Vector3().setFromMatrixPosition(m);
      return [new THREE.CylinderGeometry(0.2, 0.36, 0.45, 20, 1, true), T(p.x, p.y + 0.27, p.z)];
    });
    return {
      roof: metresUV(new THREE.PlaneGeometry(x1 - x0, y1 - y0).rotateX(Math.PI / 2).translate((x0 + x1) / 2, height, (y0 + y1) / 2)),
      trusses: merge(ys.map((y) => truss([x0, height - 1.2, y], [x1, height - 1.2, y], 1.6))),
      purlins: merge(Array.from({ length: Math.floor((x1 - x0) / 6) }, (_, k) => slab(x0 + 3 + k * 6 - 0.1, x0 + 3 + k * 6 + 0.1, y0, y1, height - 0.35, height))),
      lamps: merge(lamps),
      hangers: merge([...drops, ...hoods]),
    };
  }, []);
  useWorld(() => {
    if (group.current) group.current.visible = camera.position.y < HALL.height + 0.5;
  });
  return (
    <group ref={group}>
      <mesh geometry={g.roof} material={mats.roof} receiveShadow />
      <mesh geometry={g.trusses} material={mats.black} />
      <mesh geometry={g.purlins} material={mats.black} />
      <mesh geometry={g.hangers} material={mats.black} />
      <mesh geometry={g.lamps} material={mats.lamp} />
    </group>
  );
}

/** A line array: `n` cabinets hung from `top`, each tilted a little more than the last (the array's curve). */
function lineArray(x: number, y: number, top: number, n = 10): Part[] {
  const out: Part[] = [];
  let z = top;
  let tilt = 0;
  for (let k = 0; k < n; k++) {
    const m = new THREE.Matrix4().makeTranslation(x, z - 0.42, y).multiply(new THREE.Matrix4().makeRotationX(tilt));
    out.push([box(1.25, 0.4, 0.75), m]);
    z -= 0.42 * Math.cos(tilt);
    tilt += 0.025 + k * 0.006;
  }
  return out;
}

/** A floor monitor (a wedge) at (x, y) on the deck, angled up toward the panel. */
const wedge = (x: number, y: number): Part => {
  const g = new THREE.BoxGeometry(0.9, 0.42, 0.55).rotateX(-0.45).translate(0, 0.2, 0);
  return [metresUV(g), T(x, DECK.top, y)];
};

/** An armchair: seat, back, two arms and four short legs, facing +z (Hero +y), its seat 0.45 m up. */
function armchair(): { body: THREE.BufferGeometry; legs: THREE.BufferGeometry } {
  return {
    body: merge([
      [box(0.8, 0.18, 0.72), T(0, 0.28, 0)],
      [box(0.8, 0.55, 0.16), T(0, 0.4, -0.3)],
      [box(0.13, 0.3, 0.72), T(-0.4, 0.38, 0)],
      [box(0.13, 0.3, 0.72), T(0.4, 0.38, 0)],
    ]),
    legs: merge([-0.33, 0.33].flatMap((x) => [-0.28, 0.28].map((z): THREE.BufferGeometry => rod([x, 0, z], [x, 0.28, z], 0.018)))),
  };
}

/** The stage: deck, back wall, screen, speakers, trusses and fixtures, the panel's furniture. */
function Stage() {
  const { mats } = useConvention();
  const g = useMemo(() => {
    const mid = (DECK.x0 + DECK.x1) / 2;
    const chair = armchair();
    const place = (geo: THREE.BufferGeometry, x: number, y: number, z: number, facing: number): Part => [
      geo,
      T(x, z, y).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 2 - facing)),
    ];
    // The fixtures: a row along the lighting truss over the screen, and a grid hung higher over the stage.
    const fixtures: [number, number, number][] = [];
    for (let k = 0; k < 11; k++) fixtures.push([SCREEN.x0 + 2 + (k * (SCREEN.x1 - SCREEN.x0 - 4)) / 10, SCREEN.y + 0.8, SCREEN.z1 + 0.3]);
    for (const y of [17, 23]) for (let k = 0; k < 12; k++) fixtures.push([DECK.x0 - 2 + (k * (DECK.x1 - DECK.x0 + 4)) / 11, y, 21.2]);
    return {
      deck: merge([slab(DECK.x0, DECK.x1, DECK.y0, DECK.y1, FLOOR, DECK.top)]),
      lip: merge([slab(DECK.x0, DECK.x1, DECK.y1, DECK.y1 + 0.05, FLOOR, DECK.top)]),
      back: merge([
        slab(BACK.x0, BACK.x1, BACK.y0, BACK.y1, DECK.top, BACK.top),
        // Subs on the deck under the hung arrays.
        ...SPEAKERS.map((s) => slab(s.x0, s.x1, s.y0 + 1, s.y1 - 1, DECK.top, DECK.top + 1.2)),
        ...SPEAKERS.flatMap((s) => lineArray((s.x0 + s.x1) / 2, (s.y0 + s.y1) / 2, 15)),
        ...[-9, -3, 3, 9].map((dx) => wedge(mid + dx, DECK.y1 - 1.2)),
        ...fixtures.map(([x, y, z]): Part => [box(0.45, 0.5, 0.4), T(x, z - 0.75, y)]),
      ]),
      hangs: merge([...SPEAKERS.flatMap((s) => [-0.5, 0.5].map((dx): THREE.BufferGeometry => rod([(s.x0 + s.x1) / 2 + dx, 15, (s.y0 + s.y1) / 2], [(s.x0 + s.x1) / 2 + dx, HALL.height - 1, (s.y0 + s.y1) / 2], 0.015)))]),
      lenses: merge(fixtures.map(([x, y, z]): Part => [new THREE.CircleGeometry(0.14, 16).rotateX(Math.PI / 2), T(x, z - 0.76, y)])),
      screen: new THREE.PlaneGeometry(SCREEN.x1 - SCREEN.x0, SCREEN.z1 - SCREEN.z0).translate((SCREEN.x0 + SCREEN.x1) / 2, (SCREEN.z0 + SCREEN.z1) / 2, SCREEN.y + 0.02),
      truss: merge([
        truss([TRUSS.x0, FLOOR, TRUSS.y], [TRUSS.x0, TRUSS.top - 0.5, TRUSS.y], 0.5),
        truss([TRUSS.x1, FLOOR, TRUSS.y], [TRUSS.x1, TRUSS.top - 0.5, TRUSS.y], 0.5),
        truss([TRUSS.x0, TRUSS.top - 0.25, TRUSS.y], [TRUSS.x1, TRUSS.top - 0.25, TRUSS.y], 0.5),
        truss([SCREEN.x0 - 1, SCREEN.z1 + 0.3, SCREEN.y + 0.8], [SCREEN.x1 + 1, SCREEN.z1 + 0.3, SCREEN.y + 0.8], 0.4),
        ...[17, 23].map((y) => truss([DECK.x0 - 3, 21.5, y], [DECK.x1 + 3, 21.5, y], 0.5)),
      ]),
      chairs: merge(PANEL.map((c) => place(chair.body, c.x, c.y, DECK.top, c.facing))),
      chairLegs: merge(PANEL.map((c) => place(chair.legs, c.x, c.y, DECK.top, c.facing))),
      sideTables: merge(PANEL.slice(0, -1).map((c, i) => [drum(0.25, 0.55, 24), T((c.x + PANEL[i + 1].x) / 2, DECK.top, c.y + 0.15)] as Part)),
      lectern: merge([
        [box(0.7, 1.1, 0.5), T(LECTERN.x, DECK.top, LECTERN.y)],
        [box(0.75, 0.04, 0.55).rotateX(-0.3), T(LECTERN.x, DECK.top + 1.15, LECTERN.y)],
      ]),
    };
  }, []);
  return (
    <>
      <Solid geometry={g.deck} material={mats.deck} />
      <Solid geometry={g.lip} material={mats.lip} />
      <Solid geometry={g.back} material={mats.black} />
      <Solid geometry={g.hangs} material={mats.steel} shadow={false} />
      <Solid geometry={g.truss} material={mats.steel} />
      <Solid geometry={g.chairs} material={mats.armchair} />
      <Solid geometry={g.chairLegs} material={mats.wood} />
      <Solid geometry={g.sideTables} material={mats.counter} />
      <mesh geometry={g.lectern} material={mats.acrylic} />
      <mesh geometry={g.lenses} material={mats.lamp} />
      <mesh geometry={g.screen} material={mats.screen} />
    </>
  );
}

/** A stacking chair: seat, back and four legs, facing -z (toward the stage), its seat 0.45 m up. */
export function stackingChair(): { frame: THREE.BufferGeometry; seat: THREE.BufferGeometry } {
  const legs = [-0.21, 0.21].flatMap((x) => [-0.2, 0.2].map((z): THREE.BufferGeometry => rod([x, 0, z], [x, z > 0 ? 0.86 : 0.45, z], 0.012)));
  return { frame: merge(legs), seat: merge([[box(0.46, 0.05, 0.44), T(0, 0.43, 0)], [box(0.46, 0.3, 0.03), T(0, 0.55, 0.21)]]) };
}

/** Stacking chairs (instanced) at spots, each facing its heading. */
export function Chairs({ spots }: { spots: { x: number; y: number; facing: number }[] }) {
  const { mats } = useConvention();
  const chair = useMemo(stackingChair, []);
  const frame = useRef<THREE.InstancedMesh>(null);
  const seat = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    spots.forEach((s, i) => {
      const m = facing(s.x, s.y, FLOOR, s.facing);
      frame.current!.setMatrixAt(i, m);
      seat.current!.setMatrixAt(i, m);
    });
    frame.current!.instanceMatrix.needsUpdate = true;
    seat.current!.instanceMatrix.needsUpdate = true;
  }, [spots]);
  return (
    <>
      <instancedMesh ref={frame} args={[chair.frame, mats.steel, spots.length]} castShadow receiveShadow frustumCulled={false} />
      <instancedMesh ref={seat} args={[chair.seat, mats.chair, spots.length]} castShadow receiveShadow frustumCulled={false} />
    </>
  );
}

/** The audience's seats, the crush barrier and the cross aisle's rails. */
function Seating() {
  const { mats } = useConvention();
  const all = useMemo(() => seats(SEATING), []);
  const rails = useMemo(() => {
    const rail = (x0: number, x1: number, y: number): THREE.BufferGeometry[] => [
      rod([x0, FLOOR + 1.05, y], [x1, FLOOR + 1.05, y], 0.025),
      rod([x0, FLOOR + 0.55, y], [x1, FLOOR + 0.55, y], 0.02),
      ...Array.from({ length: Math.floor((x1 - x0) / 2) + 1 }, (_, k) => rod([x0 + k * 2, FLOOR, y], [x0 + k * 2, FLOOR + 1.05, y], 0.025)),
    ];
    const cross = rowY(SEATING, SEATING.crossAfter) - 0.75;
    return merge([...rail(AUDIENCE.x0, AUDIENCE.x1, SEATING.barrier), ...SEATING.blocks.flatMap((b) => rail(b.x0, b.x1, cross))]);
  }, []);
  return (
    <>
      <Chairs spots={all} />
      <Solid geometry={rails} material={mats.steel} />
    </>
  );
}

export function Hall() {
  return (
    <>
      <Building />
      <Roof />
      <Stage />
      <Seating />
    </>
  );
}

