/*
 * The convention's floor beyond the main stage, at real size on the Hero world's plan (layout.ts):
 *  - the exhibitor hall's twenty booths: a carpet in the exhibitor's colour, a white back and side wall, a lit
 *    header sign, a screen on the back wall, a counter at the front and a meeting table with two chairs;
 *  - artist alley: runs of real tables (0.8 m deep, cloths to the floor in white or pink) along each strip's aisle
 *    side, a chair behind each artist and their backdrop behind it (the one with the queue taller, in yellow);
 *  - the food courts: kiosks with their service hatch, striped awnings and lit menu boards, café tables with six
 *    chairs each where the plan has its tables;
 *  - the gates: pylons and a gold lintel in the wall's opening, a red banner under it, flags outside, and a row
 *    of check-in pods inside each gate.
 */
import { useMemo } from "react";
import * as THREE from "three";
import type { Tone } from "../../../src/site/heroWorld/scene";
import { box, drum, merge, rod } from "../festa/geometry";
import { useConvention } from "./kit";
import { Chairs, facing, slab, Solid, T, type Part } from "./Hall";
import { ALLEY, ALLEY_TABLE, BOOTH, BOOTHS, CAFE, FLOOR, FOOD_TABLES, GATE_PROPS, GATES, HALL, isStar, KIOSK_PROPS, KIOSKS, servesX, STANDEES } from "./layout";
import { cafeChairs } from "./plan";

/** Group parts by a key (a tone) into one merged geometry each. */
function byKey<K extends string>(items: [K, Part | THREE.BufferGeometry][]): [K, THREE.BufferGeometry][] {
  const map = new Map<K, (Part | THREE.BufferGeometry)[]>();
  for (const [k, p] of items) map.set(k, [...(map.get(k) ?? []), p]);
  return [...map].map(([k, ps]) => [k, merge(ps)]);
}

/** Where the convention's chairs are: the booths' meeting tables, the artists', the café tables'. */
export const BOOTH_TABLE = (b: { x: number; y: number }) => ({ x: b.x + 3, y: b.y + 5 });
export const ARTIST_SPOTS = STANDEES.filter((s) => !isStar(s)).map((s) => ({ x: s.at + 0.6, y: (s.from + s.to) / 2, facing: 0 }));
export const STAR_SPOT = (() => {
  const s = STANDEES.find(isStar)!;
  return { x: s.at + 0.6, y: (s.from + s.to) / 2, facing: 0 };
})();
export const CAFE_CHAIRS = FOOD_TABLES.flatMap((t, i) => cafeChairs(t, CAFE.chairs, CAFE.chairRing, i * 0.4));
export const BOOTH_CHAIRS = BOOTHS.flatMap((b) => {
  const c = BOOTH_TABLE(b);
  return cafeChairs(c, 2, 0.8, 0);
});
/** The booths' staff (two behind each counter) and the kiosks' cooks (two in each). */
export const BOOTH_STAFF = BOOTHS.flatMap((b) => [8.2, 9.8].map((dx) => ({ x: b.x + dx, y: b.y + 4.9, facing: Math.PI / 2 })));
export const KIOSK_STAFF = KIOSKS.flatMap((k) => {
  return servesX(k)
    ? [0.3, 0.7].map((u) => ({ x: k.x1 - 1.2, y: k.y0 + (k.y1 - k.y0) * u, facing: 0 }))
    : [0.3, 0.7].map((u) => ({ x: k.x0 + (k.x1 - k.x0) * u, y: k.y1 - 1.2, facing: Math.PI / 2 }));
});
/** The check-in pods inside each gate: a row across the opening, 3 m in. */
export const PODS = GATES.flatMap((g) => {
  const n = Math.max(3, Math.floor((g.to - g.from - 4) / 2.6));
  return Array.from({ length: n }, (_, k) => {
    const along = g.from + 2.5 + (k * (g.to - g.from - 5)) / (n - 1);
    return g.edge === "y" ? { x: along, y: g.lintel.y0 - 3.5, facing: Math.PI / 2 } : { x: g.lintel.x0 - 3.5, y: along, facing: 0 };
  });
});

function Booths() {
  const { mats } = useConvention();
  const g = useMemo(() => {
    const { w, d, wall, height } = BOOTH;
    return {
      carpets: byKey(BOOTHS.map((b): [Tone, Part] => [b.tone, slab(b.x, b.x + w, b.y, b.y + d, FLOOR, FLOOR + 0.06)])),
      signs: byKey(BOOTHS.map((b): [Tone, Part] => [b.tone, slab(b.x + 1, b.x + w - 1, b.y, b.y + wall, height + 0.2, height + 1.6)])),
      walls: merge(BOOTHS.flatMap((b) => [slab(b.x, b.x + w, b.y, b.y + wall, FLOOR, height), slab(b.x, b.x + wall, b.y + wall, b.y + d, FLOOR, height)])),
      screens: merge(BOOTHS.map((b) => slab(b.x + 4, b.x + 9, b.y + wall, b.y + wall + 0.04, 1.2, 3))),
      counters: merge(BOOTHS.map((b) => slab(b.x + 7, b.x + 11, b.y + 5.6, b.y + 6.4, FLOOR, 1.05))),
      tables: merge(BOOTHS.map((b) => [drum(0.4, 0.74, 24), T(BOOTH_TABLE(b).x, FLOOR, BOOTH_TABLE(b).y)] as Part)),
    };
  }, []);
  return (
    <>
      {g.carpets.map(([t, geo]) => (
        <Solid key={t} geometry={geo} material={mats.carpet[t]} />
      ))}
      {g.signs.map(([t, geo]) => (
        <mesh key={t} geometry={geo} material={mats.sign[t]} />
      ))}
      <Solid geometry={g.walls} material={mats.boothWall} />
      <mesh geometry={g.screens} material={mats.boothScreen} />
      <Solid geometry={g.counters} material={mats.counter} />
      <Solid geometry={g.tables} material={mats.counter} />
      <Chairs spots={BOOTH_CHAIRS} />
    </>
  );
}

function Alley() {
  const { mats } = useConvention();
  const g = useMemo(() => {
    const x0 = ALLEY_TABLE.from;
    const x1 = ALLEY_TABLE.from + ALLEY_TABLE.depth;
    // The tables: 1.8 m each with a hand's gap, a cloth to the floor.
    const tables = ALLEY.flatMap((a) => {
      const n = Math.floor((a.y1 - a.y0) / 1.85);
      return Array.from({ length: n }, (_, k): ["white" | "pink", Part] => [a.tone === "pink" ? "pink" : "white", slab(a.x + x0, a.x + x1, a.y0 + k * 1.85, a.y0 + k * 1.85 + 1.8, FLOOR, ALLEY_TABLE.top)]);
    });
    // The plan's standees are a diorama's 3 m panels; at a real alley each artist has a roll-up banner behind
    // them (0.85 m by 2 m), and the artist with the queue a wider, taller one.
    const banner = (s: (typeof STANDEES)[number]) => {
      const star = isStar(s);
      const [w, h] = star ? [1.6, 2.4] : [0.85, 2];
      const mid = (s.from + s.to) / 2;
      return { mid, w, h };
    };
    const backdrops = STANDEES.map((s): [Tone, Part] => {
      const b = banner(s);
      return [s.tone, slab(s.at - 0.02, s.at + 0.02, b.mid - b.w / 2, b.mid + b.w / 2, FLOOR + 0.1, FLOOR + 0.1 + b.h)];
    });
    const feet = merge(STANDEES.map((s): Part => [box(0.2, 0.1, banner(s).w + 0.04), T(s.at, FLOOR, banner(s).mid)]));
    return { tables: byKey(tables), backdrops: byKey(backdrops), feet };
  }, []);
  return (
    <>
      {g.tables.map(([k, geo]) => (
        <Solid key={k} geometry={geo} material={k === "pink" ? mats.pinkCloth : mats.tableTop} />
      ))}
      {g.backdrops.map(([t, geo]) => (
        <Solid key={t} geometry={geo} material={mats.fabric[t]} />
      ))}
      <Solid geometry={g.feet} material={mats.black} />
      <Chairs spots={[...ARTIST_SPOTS, STAR_SPOT]} />
    </>
  );
}

/** A striped awning: `stripes` panels sloping out from the kiosk's face at `at` along its `plane` edge. */
function awning(a: Extract<(typeof KIOSK_PROPS)[number], { kind: "awning" }>): [Tone, Part][] {
  const out: [Tone, Part][] = [];
  const width = (a.to - a.from) / a.stripes;
  const slope = Math.atan2(0.7, a.out);
  for (let k = 0; k < a.stripes; k++) {
    const mid = a.from + (k + 0.5) * width;
    const g = box(a.plane === "x" ? Math.hypot(a.out, 0.7) : width, 0.04, a.plane === "x" ? width : Math.hypot(a.out, 0.7));
    const m =
      a.plane === "x"
        ? T(a.at + a.out / 2, a.z - 0.35, mid).multiply(new THREE.Matrix4().makeRotationZ(-slope))
        : T(mid, a.z - 0.35, a.at + a.out / 2).multiply(new THREE.Matrix4().makeRotationX(slope));
    out.push([a.tones[k % 2], [g, m]]);
  }
  return out;
}

function FoodCourts() {
  const { mats } = useConvention();
  const g = useMemo(() => {
    const awnings = KIOSK_PROPS.filter((p): p is Extract<typeof p, { kind: "awning" }> => p.kind === "awning").flatMap(awning);
    const boards = KIOSK_PROPS.filter((p): p is Extract<typeof p, { kind: "board" }> => p.kind === "board");
    // A kiosk's hatch: a dark opening on its service face, 1.1 to 2.6 m up, with a counter shelf under it.
    const hatches = KIOSKS.map((k) => {
      return servesX(k) ? slab(k.x1, k.x1 + 0.03, k.y0 + 0.6, k.y1 - 0.6, 1.1, 2.6) : slab(k.x0 + 0.6, k.x1 - 0.6, k.y1, k.y1 + 0.03, 1.1, 2.6);
    });
    const shelves = KIOSKS.map((k) => {
      return servesX(k) ? slab(k.x1, k.x1 + 0.45, k.y0 + 0.6, k.y1 - 0.6, 1.02, 1.08) : slab(k.x0 + 0.6, k.x1 - 0.6, k.y1, k.y1 + 0.45, 1.02, 1.08);
    });
    const boardGeo = boards.map((b) => (b.plane === "x" ? slab(b.at - 0.08, b.at + 0.08, b.from, b.to, b.z0, b.z1) : slab(b.from, b.to, b.at - 0.08, b.at + 0.08, b.z0, b.z1)));
    // The menu's lines: light bars on the board's face.
    const lines = boards.flatMap((b) =>
      [0.25, 0.45, 0.65].map((u) => {
        const z = b.z1 - (b.z1 - b.z0) * u;
        const span = (b.to - b.from) * 0.7;
        const from = b.from + (b.to - b.from) * 0.15;
        return b.plane === "x" ? slab(b.at + 0.09, b.at + 0.1, from, from + span, z - 0.08, z) : slab(from, from + span, b.at + 0.09, b.at + 0.1, z - 0.08, z);
      }),
    );
    return {
      kiosks: merge(KIOSKS.map((k) => slab(k.x0, k.x1, k.y0, k.y1, FLOOR, k.z1))),
      roofs: byKey(KIOSKS.map((k): [Tone, Part] => [k.tone as Tone, slab(k.x0 - 0.1, k.x1 + 0.1, k.y0 - 0.1, k.y1 + 0.1, k.z1, k.z1 + 0.35)])),
      awnings: byKey(awnings),
      hatches: merge(hatches),
      shelves: merge(shelves),
      boards: merge(boardGeo),
      lines: merge(lines),
      tops: merge(FOOD_TABLES.map((t) => [drum(CAFE.r, 0.04, 32), T(t.x, CAFE.top - 0.04, t.y)] as Part)),
      stems: merge(FOOD_TABLES.flatMap((t) => [[drum(0.05, CAFE.top - 0.04, 12), T(t.x, FLOOR, t.y)] as Part, [drum(0.3, 0.03, 20), T(t.x, FLOOR, t.y)] as Part])),
    };
  }, []);
  return (
    <>
      <Solid geometry={g.kiosks} material={mats.kiosk} />
      {g.roofs.map(([t, geo]) => (
        <Solid key={t} geometry={geo} material={mats.fabric[t]} />
      ))}
      {g.awnings.map(([t, geo]) => (
        <Solid key={t} geometry={geo} material={mats.fabric[t]} />
      ))}
      <mesh geometry={g.hatches} material={mats.menu} />
      <Solid geometry={g.shelves} material={mats.counter} />
      <Solid geometry={g.boards} material={mats.black} />
      <mesh geometry={g.lines} material={mats.menuText} />
      <Solid geometry={g.tops} material={mats.counter} />
      <Solid geometry={g.stems} material={mats.black} />
      <Chairs spots={CAFE_CHAIRS} />
    </>
  );
}

function Gates() {
  const { mats } = useConvention();
  const g = useMemo(() => {
    const flags = GATE_PROPS.filter((p): p is Extract<typeof p, { kind: "flag" }> => p.kind === "flag");
    // The flags stand outside, 3 m off the wall.
    const out = (f: (typeof flags)[number]) => (f.y >= HALL.y1 ? { x: f.x, y: f.y + 3 } : { x: f.x + 3, y: f.y });
    const banners = GATE_PROPS.filter((p): p is Extract<typeof p, { kind: "banner" }> => p.kind === "banner");
    return {
      pylons: merge(GATES.flatMap((q) => q.pylons.map((p) => slab(p.x0, p.x1, p.y0, p.y1, FLOOR, p.z1)))),
      lintels: merge(GATES.map((q) => slab(q.lintel.x0, q.lintel.x1, q.lintel.y0, q.lintel.y1, q.lintel.z0 ?? FLOOR, q.lintel.z1))),
      banners: merge(banners.map((b) => (b.plane === "x" ? slab(b.at - 1.1, b.at - 1.05, b.from, b.to, b.z0, b.z1) : slab(b.from, b.to, b.at - 2.1, b.at - 2.05, b.z0, b.z1)))),
      poles: merge(flags.map((f) => rod([out(f).x, 0, out(f).y], [out(f).x, f.h, out(f).y], 0.08))),
      cloths: merge(flags.map((f): Part => [box(0.05, 2.2, 3.4), T(out(f).x, f.h - 2.4, out(f).y + 1.75)])),
      pods: merge(PODS.flatMap((p): Part[] => [[box(0.5, 1.05, 0.4), facing(p.x, p.y, FLOOR, p.facing)]])),
      podScreens: merge(PODS.map((p): Part => [box(0.42, 0.3, 0.03).rotateX(-0.5), facing(p.x, p.y, FLOOR + 1.02, p.facing)])),
    };
  }, []);
  return (
    <>
      <Solid geometry={g.pylons} material={mats.darkSteel} />
      <Solid geometry={g.lintels} material={mats.fabric.gold} />
      <Solid geometry={g.banners} material={mats.fabric.red} />
      <Solid geometry={g.poles} material={mats.steel} />
      <Solid geometry={g.cloths} material={mats.fabric.yellow} />
      <Solid geometry={g.pods} material={mats.counter} />
      <mesh geometry={g.podScreens} material={mats.boothScreen} />
    </>
  );
}

export function Expo() {
  return (
    <>
      <Booths />
      <Alley />
      <FoodCourts />
      <Gates />
    </>
  );
}
