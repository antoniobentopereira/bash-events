/*
 * The convention's main hall, blocked out at real size on the Hero world's plan (layout.ts): the concrete floor and
 * the audience's darker one, four walls and a dark roof with its steel, the plain fabric banners, the stage deck
 * with its red lip, the wall behind it and the LED screen on its face, the speaker stacks, and the truss over the
 * stage's front. Lights and people are in their own files.
 */
import { useMemo } from "react";
import * as THREE from "three";
import { box, merge, truss } from "../festa/geometry";
import { AUDIENCE, BACK, BANNERS, DECK, FLOOR, HALL, SCREEN, SPEAKERS, TRUSS } from "./layout";
import { useConvention, type ConventionMaterials } from "./kit";

const T = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);

/** A box from floor-plan bounds (Hero world x, y) and heights z0 to z1, in three.js metres. */
const slab = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): [THREE.BufferGeometry, THREE.Matrix4] => [
  box(x1 - x0, z1 - z0, y1 - y0),
  T((x0 + x1) / 2, z0, (y0 + y1) / 2),
];

const Solid = ({ geometry, material }: { geometry: THREE.BufferGeometry; material: THREE.Material }) => (
  <mesh geometry={geometry} material={material} castShadow receiveShadow />
);

const BANNER_LIFT = 1.8;
const FABRIC: Record<string, keyof ConventionMaterials> = { red: "fabricRed", blue: "fabricBlue", yellow: "fabricYellow" };

export function Hall() {
  const { mats } = useConvention();
  const g = useMemo(() => {
    const { x0, x1, y0, y1, height, wall } = HALL;
    // The roof's steel: deep beams across the hall every 12 m, under the roof.
    const beams = Array.from({ length: Math.floor((y1 - y0) / 12) }, (_, k) => slab(x0, x1, y0 + 6 + k * 12 - 0.3, y0 + 6 + k * 12 + 0.3, height - 1.6, height));
    return {
      floor: merge([slab(x0, x1, y0, y1, -0.5, FLOOR)]),
      slate: merge([slab(AUDIENCE.x0, AUDIENCE.x1, AUDIENCE.y0, AUDIENCE.y1, FLOOR, FLOOR + 0.03)]),
      walls: merge([
        slab(x0 - wall, x0, y0, y1, 0, height),
        slab(x1, x1 + wall, y0, y1, 0, height),
        slab(x0 - wall, x1 + wall, y0 - wall, y0, 0, height),
        slab(x0 - wall, x1 + wall, y1, y1 + wall, 0, height),
      ]),
      roof: merge([slab(x0 - wall, x1 + wall, y0 - wall, y1 + wall, height, height + 0.4), ...beams]),
      deck: merge([slab(DECK.x0, DECK.x1, DECK.y0, DECK.y1, FLOOR, DECK.top)]),
      lip: merge([slab(DECK.x0, DECK.x1, DECK.y1, DECK.y1 + 0.05, FLOOR, DECK.top)]),
      back: merge([slab(BACK.x0, BACK.x1, BACK.y0, BACK.y1, DECK.top, BACK.top), ...SPEAKERS.map((s) => slab(s.x0, s.x1, s.y0, s.y1, s.z0 ?? DECK.top, s.z1))]),
      screen: new THREE.PlaneGeometry(SCREEN.x1 - SCREEN.x0, SCREEN.z1 - SCREEN.z0).translate((SCREEN.x0 + SCREEN.x1) / 2, (SCREEN.z0 + SCREEN.z1) / 2, SCREEN.y + 0.02),
      truss: merge([
        truss([TRUSS.x0, FLOOR, TRUSS.y], [TRUSS.x0, TRUSS.top - 0.5, TRUSS.y], 0.5),
        truss([TRUSS.x1, FLOOR, TRUSS.y], [TRUSS.x1, TRUSS.top - 0.5, TRUSS.y], 0.5),
        truss([TRUSS.x0, TRUSS.top - 0.25, TRUSS.y], [TRUSS.x1, TRUSS.top - 0.25, TRUSS.y], 0.5),
      ]),
      // The plan's banners hang on 10 m walls; these walls are taller, so the banners hang higher and longer.
      banners: BANNERS.map((b) => {
        const [z0, z1] = [b.z0 * BANNER_LIFT, b.z1 * BANNER_LIFT];
        const cloth = b.plane === "y" ? slab(b.from, b.to, b.at, b.at + 0.05, z0, z1) : slab(b.at, b.at + 0.05, b.from, b.to, z0, z1);
        return { geometry: merge([cloth]), material: mats[FABRIC[b.tone] ?? "fabricRed"] };
      }),
    };
  }, [mats]);
  return (
    <>
      <Solid geometry={g.floor} material={mats.floor} />
      <Solid geometry={g.slate} material={mats.slate} />
      <Solid geometry={g.walls} material={mats.wall} />
      <Solid geometry={g.roof} material={mats.roof} />
      <Solid geometry={g.deck} material={mats.deck} />
      <Solid geometry={g.lip} material={mats.lip} />
      <Solid geometry={g.back} material={mats.black} />
      <Solid geometry={g.truss} material={mats.steel} />
      {g.banners.map((b, i) => (
        <Solid key={i} geometry={b.geometry} material={b.material} />
      ))}
      <mesh geometry={g.screen} material={mats.screen} />
    </>
  );
}

