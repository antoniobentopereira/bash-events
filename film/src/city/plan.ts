/*
 * The city at night (ticket 82a, storyboard shot 14), as a plan: pure data and functions of time, so any frame
 * renders on its own. Three.js metres: X east, Z south, Y up. Ana's festa (the festa world's own coordinates, its
 * hall 0 to 32 m) stands at the origin, on an empty lot in the middle of a block, so the festa world is placed
 * as it is; every other world is moved onto its lot.
 *
 * A grid of blocks 110 m apart (local streets 14 m wide, an avenue every fourth line 26 m wide), each block cut
 * into lots with one building each: towers downtown (to the north-west, behind the festa as the camera sees it),
 * mid-rise around it, low houses beyond. Street lamps along both kerbs, cars in both directions, and the lit
 * venues where the Guardians' ticks land: the tennis open in its own block, two stadiums, squares under strings
 * of lights, halls, garden marquees and rooftops.
 */
import { rng } from "../festa/crowd.ts";

export type Rect = { x0: number; x1: number; z0: number; z1: number };

/** Block pitch, the street widths, and how far the city reaches from the festa each way. */
export const PITCH = 110;
const LOCAL = 14;
const AVENUE = 26;
const LINES = 20;
/** Street line `i` runs through this coordinate (lines run both ways: x = line for north-south streets, z = line for east-west ones). */
export const line = (i: number) => -39 + i * PITCH;
export const width = (i: number) => (i % 4 === 0 ? AVENUE : LOCAL);
export const EXTENT = { from: line(-LINES), to: line(LINES) };
/** The street line nearest a coordinate (its index), and whether that line is an avenue. */
export const lineIndex = (v: number) => Math.round((v - line(0)) / PITCH);
export const isAvenue = (i: number) => width(i) === AVENUE;
/** The lines that carry streets (the city's outermost ones, its edge lost in the haze, carry none). */
export const STREET_LINES = { from: -LINES + 1, to: LINES - 1 };

/** Ana's festa's lot: the hall (0 to 32 m) and a margin, the rest of its block built up. */
export const FESTA_LOT: Rect = { x0: -6, x1: 38, z0: -6, z1: 38 };

/** The tennis open's block (two east, three south of the festa's): the club fills it, trees round its edges. */
const TENNIS_BLOCK = { i: 2, j: 3 };
const blockRect = (i: number, j: number): Rect => ({
  x0: line(i) + width(i) / 2,
  x1: line(i + 1) - width(i + 1) / 2,
  z0: line(j) + width(j) / 2,
  z1: line(j + 1) - width(j + 1) / 2,
});
export const PARK: Rect = blockRect(TENNIS_BLOCK.i, TENNIS_BLOCK.j);
/** Where the tennis world's origin goes: its grounds (5 to 60 by 5 to 82 m) centred in the park. */
export const TENNIS_AT = { x: (PARK.x0 + PARK.x1) / 2 - 32.5, z: (PARK.z0 + PARK.z1) / 2 - 43.5 };

/** Downtown's middle: the towers rise around it. */
export const DOWNTOWN = { x: -620, z: -980 };

/** Is (x, z) in a street (inside the city)? */
export function inStreet(x: number, z: number): boolean {
  if (x < EXTENT.from || x > EXTENT.to || z < EXTENT.from || z > EXTENT.to) return false;
  const near = (v: number) => {
    const i = lineIndex(v);
    return Math.abs(v - line(i)) <= width(i) / 2;
  };
  return near(x) || near(z);
}

export type Block = Rect & { i: number; j: number; park?: boolean; bank?: boolean };
export type Building = { x: number; z: number; w: number; d: number; h: number; seed: number; tone: number };
export type VenueKind = "festa" | "tennis" | "stadium" | "square" | "hall" | "marquee" | "rooftop";
export type Venue = { kind: VenueKind; x: number; z: number; y: number; w: number; d: number; seed: number };

/**
 * The river: it winds east to west between the festa's side of the city and downtown, 140 m wide. The avenues
 * cross it on bridges; the local streets end at its banks, and the blocks it touches are its green banks.
 */
export const RIVER_HALF = 70;
export const riverZ = (x: number) => -430 + 110 * Math.sin((x + 300) / 520);
export const onWater = (x: number, z: number) => Math.abs(z - riverZ(x)) < RIVER_HALF;
/** Is this north-south street line a bridge where it crosses the river? (The avenues are.) */
export const bridge = (i: number) => isAvenue(i);
/** Is (x, z) on the water or within `margin` metres of it? */
const nearWater = (x: number, z: number, margin: number) => Math.abs(z - riverZ(x)) < RIVER_HALF + margin;
/** Does a block touch the water anywhere? */
export function touchesWater(b: Rect): boolean {
  for (let x = b.x0; x <= b.x1; x += 8) {
    const z = riverZ(x);
    if (b.z0 < z + RIVER_HALF && b.z1 > z - RIVER_HALF) return true;
  }
  return false;
}
/** A block mostly under water (its middle within 30 m of the river): its bit of bank is grass and trees. */
const onBank = (b: Rect) => nearWater((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, 30);

const overlaps = (a: Rect, b: Rect) => a.x0 < b.x1 && b.x0 < a.x1 && a.z0 < b.z1 && b.z0 < a.z1;

/** How tall a building is here: towers downtown, mid-rise around it, low houses beyond (metres). */
function height(x: number, z: number, r: () => number): number {
  const d = Math.hypot(x - DOWNTOWN.x, z - DOWNTOWN.z) / 700;
  const u = r();
  if (d < 1) return u < 0.55 * (1 - d) + 0.1 ? 62 + 180 * r() * r() * (1 - 0.5 * d) : 18 + 32 * r();
  if (d < 1.9) return u < 0.06 ? 40 + 30 * r() : 10 + 22 * r() * r() + 6 * r();
  return u < 0.04 ? 20 + 16 * r() : 6 + 7 * r() + 4 * r() * r();
}

function build() {
  const r = rng(8214);
  const blocks: Block[] = [];
  const buildings: Building[] = [];
  const venues: Venue[] = [
    { kind: "festa", x: 16, z: 16, y: 6.2, w: 32, d: 32, seed: 0 },
    { kind: "tennis", x: TENNIS_AT.x + 32.5, z: TENNIS_AT.z + 43.5, y: 8, w: 55, d: 77, seed: 1 },
  ];
  const stadiums = new Set(["-7,3", "6,-9"]);
  for (let i = -LINES; i < LINES; i++)
    for (let j = -LINES; j < LINES; j++) {
      const b: Block = { ...blockRect(i, j), i, j };
      blocks.push(b);
      if (i === TENNIS_BLOCK.i && j === TENNIS_BLOCK.j) continue;
      if (onBank(b)) {
        b.bank = true;
        continue;
      }
      const cx = (b.x0 + b.x1) / 2;
      const cz = (b.z0 + b.z1) / 2;
      if (stadiums.has(`${i},${j}`)) {
        venues.push({ kind: "stadium", x: cx, z: cz, y: 14, w: b.x1 - b.x0 - 6, d: b.z1 - b.z0 - 6, seed: venues.length });
        continue;
      }
      const downtown = Math.hypot(cx - DOWNTOWN.x, cz - DOWNTOWN.z) < 700;
      // A few blocks are parks: dark, full of trees, a lamp-lit path or two (none downtown, not the festa's).
      if (!downtown && !overlaps(b, FESTA_LOT) && r() < 0.04) {
        b.park = true;
        continue;
      }
      // Lots: two by two downtown (towers need room), else three by two or two by three.
      const across = downtown ? 2 : r() < 0.5 ? 3 : 2;
      const down = downtown ? 2 : across === 3 ? 2 : 3;
      // Venues: about two blocks in five near the middle hold one on a lot (a city of 110,000 events a year), fewer
      // further out; the festa's block has Ana's.
      const festaBlock = overlaps(b, FESTA_LOT);
      const share = Math.hypot(cx, cz) < 1700 ? 0.42 : 0.12;
      const venueLot = !festaBlock && r() < share ? Math.floor(r() * across * down) : -1;
      for (let a = 0; a < across; a++)
        for (let c = 0; c < down; c++) {
          const lot: Rect = { x0: b.x0 + ((b.x1 - b.x0) * a) / across, x1: b.x0 + ((b.x1 - b.x0) * (a + 1)) / across, z0: b.z0 + ((b.z1 - b.z0) * c) / down, z1: b.z0 + ((b.z1 - b.z0) * (c + 1)) / down };
          const lx = (lot.x0 + lot.x1) / 2;
          const lz = (lot.z0 + lot.z1) / 2;
          const setback = 1.5 + r() * 3.5;
          const fill = downtown ? 0.75 + r() * 0.2 : 0.62 + r() * 0.36;
          const w = (lot.x1 - lot.x0 - 2 * setback) * (downtown ? fill : Math.min(1, fill + 0.15));
          const d = (lot.z1 - lot.z0 - 2 * setback) * fill;
          const foot: Rect = { x0: lx - w / 2, x1: lx + w / 2, z0: lz - d / 2, z1: lz + d / 2 };
          if (overlaps(foot, FESTA_LOT)) continue;
          // Nothing built at the water's edge: a riverside road runs there.
          if ([foot.x0, foot.x1].some((x) => [foot.z0, foot.z1].some((z) => nearWater(x, z, 10)))) continue;
          const h = height(lx, lz, r);
          const seed = Math.floor(r() * 1e6);
          const tone = r();
          if (a * down + c === venueLot) {
            const kinds: VenueKind[] = h > 14 && h < 70 ? ["rooftop", "hall", "square"] : ["square", "hall", "marquee"];
            const kind = kinds[Math.floor(r() * kinds.length)];
            if (kind === "rooftop") {
              buildings.push({ x: lx, z: lz, w, d, h, seed, tone });
              venues.push({ kind, x: lx, z: lz, y: h + 2, w: w * 0.8, d: d * 0.8, seed });
            } else venues.push({ kind, x: lx, z: lz, y: kind === "hall" ? 12 : 4, w: lot.x1 - lot.x0 - 4, d: lot.z1 - lot.z0 - 4, seed });
            continue;
          }
          // A few lots stay open (car parks, yards): the city is not solid.
          if (!downtown && r() < 0.07) continue;
          if (h > 62 && r() < 0.6) {
            // A tower on a podium that fills the lot.
            const podium = 10 + r() * 10;
            buildings.push({ x: lx, z: lz, w, d, h: podium, seed: seed + 1, tone: r() });
            buildings.push({ x: lx + (r() - 0.5) * w * 0.2, z: lz + (r() - 0.5) * d * 0.2, w: w * (0.5 + r() * 0.2), d: d * (0.5 + r() * 0.2), h, seed, tone });
          } else if (!downtown && r() < 0.3) {
            // A main block and a lower wing beside it (an L or a step), not one box.
            const split = 0.45 + r() * 0.25;
            const alongX = r() < 0.5;
            const [aw, ad] = alongX ? [w * split, d] : [w, d * split];
            const [bw, bd] = alongX ? [w - aw, d * (0.5 + r() * 0.5)] : [w * (0.5 + r() * 0.5), d - ad];
            const ax = alongX ? foot.x0 + aw / 2 : lx;
            const az = alongX ? lz : foot.z0 + ad / 2;
            const bx = alongX ? foot.x0 + aw + bw / 2 : foot.x0 + bw / 2;
            const bz = alongX ? foot.z0 + bd / 2 : foot.z0 + ad + bd / 2;
            buildings.push({ x: ax, z: az, w: aw, d: ad, h, seed, tone });
            buildings.push({ x: bx, z: bz, w: bw, d: bd, h: Math.max(4, h * (0.35 + r() * 0.4)), seed: seed + 7, tone });
          } else buildings.push({ x: lx, z: lz, w, d, h, seed, tone });
        }
    }
  return { blocks, buildings, venues };
}

const PLAN = build();
export const BLOCKS = PLAN.blocks;
export const BUILDINGS = PLAN.buildings;
export const VENUES = PLAN.venues;
export const PARKS = BLOCKS.filter((b) => b.park);
export const BANKS = BLOCKS.filter((b) => b.bank);

/** What stands on the roofs: lift and stair housings, plant and water tanks, one to three a building (x, z, w, d, top). */
export const ROOF_PLANT: { x: number; z: number; w: number; d: number; y: number; h: number }[] = (() => {
  const r = rng(4410);
  return BUILDINGS.flatMap((b) => {
    if (b.h < 9) return [];
    const n = 1 + Math.floor(r() * 3);
    return Array.from({ length: n }, () => {
      const w = 2 + r() * Math.min(8, b.w * 0.3);
      const d = 2 + r() * Math.min(8, b.d * 0.3);
      return { x: b.x + (r() - 0.5) * (b.w - w - 2), z: b.z + (r() - 0.5) * (b.d - d - 2), w, d, y: b.h, h: 1.5 + r() * 3 };
    });
  });
})();

/** The parks' trees, scattered (x, z, crown radius). */
export const PARK_TREES: { x: number; z: number; r: number }[] = (() => {
  const r = rng(5120);
  return PARKS.flatMap((b) =>
    Array.from({ length: 70 }, () => ({ x: b.x0 + 4 + r() * (b.x1 - b.x0 - 8), z: b.z0 + 4 + r() * (b.z1 - b.z0 - 8), r: 2.5 + r() * 3 })),
  );
})();

/** The order the ticks land in: the tennis open first (where the camera starts), the festa last, the rest spread. */
export function tickOrder(): number[] {
  const rest = VENUES.map((v, i) => ({ i, k: v.kind === "tennis" ? -1 : v.kind === "festa" ? 2 : ((v.seed * 9301 + 49297) % 233280) / 233280 }));
  return rest.sort((a, b) => a.k - b.k).map((v) => v.i);
}

/** A street: its line, which way it runs, its width. `along: "z"` runs north-south (x fixed). The city's outermost lines (its edge, lost in the haze) carry no traffic. */
export type Street = { at: number; along: "x" | "z"; width: number; i: number };
export function streets(): Street[] {
  const out: Street[] = [];
  for (let i = STREET_LINES.from; i <= STREET_LINES.to; i++) {
    out.push({ at: line(i), along: "z", width: width(i), i });
    out.push({ at: line(i), along: "x", width: width(i), i });
  }
  return out;
}
const STREETS = streets();

/** Street lamps along both kerbs, every 32 m (between the crossings). */
export const LAMPS: { x: number; z: number }[] = STREETS.flatMap((s) => {
  const out: { x: number; z: number }[] = [];
  for (let k = EXTENT.from + 8; k < EXTENT.to; k += 32) {
    const off = lineIndex(k);
    if (Math.abs(k - line(off)) < width(off) / 2 + 3) continue; // not in the crossing
    for (const side of [-1, 1]) {
      const across = s.at + side * (s.width / 2 - 1.2);
      if (across < EXTENT.from || across > EXTENT.to) continue; // the city's outer streets have one kerb inside it
      const lamp = s.along === "z" ? { x: across, z: k } : { x: k, z: across };
      if (onWater(lamp.x, lamp.z) && !(s.along === "z" && bridge(s.i))) continue;
      out.push(lamp);
    }
  }
  return out;
});

/** A car: on street `street`, in the lane `lane` metres off its middle, driving `dir` along it at `speed`. */
export type Car = { street: number; lane: number; dir: 1 | -1; s0: number; speed: number };
const LENGTH = EXTENT.to - EXTENT.from;
export const CARS: Car[] = (() => {
  const r = rng(77);
  const out: Car[] = [];
  STREETS.forEach((s, k) => {
    const busy = s.width === AVENUE;
    for (const dir of [1, -1] as const) {
      const lanes = busy ? [3.2, 6.4] : [2.4];
      for (const lane of lanes) {
        let at = r() * 40;
        while (at < LENGTH) {
          out.push({ street: k, lane: dir * lane, dir, s0: at, speed: busy ? 11 + r() * 5 : 8 + r() * 4 });
          at += (busy ? 22 : 55) + r() * (busy ? 40 : 110);
        }
      }
    }
  });
  return out;
})();

/** Is the car on a road at this moment (not where its street ends at the river)? */
export function drives(c: Car, p: { x: number; z: number }): boolean {
  const s = STREETS[c.street];
  return !onWater(p.x, p.z) || (s.along === "z" && bridge(s.i));
}

/** Where a car is at `t` (seconds), and its heading (the way it drives, as a unit vector). */
export function carAt(c: Car, t: number): { x: number; z: number; hx: number; hz: number } {
  const s = STREETS[c.street];
  const along = EXTENT.from + ((((c.s0 + c.dir * c.speed * t) % LENGTH) + LENGTH) % LENGTH);
  const across = s.at + c.lane;
  return s.along === "z" ? { x: across, z: along, hx: 0, hz: c.dir } : { x: along, z: across, hx: c.dir, hz: 0 };
}
