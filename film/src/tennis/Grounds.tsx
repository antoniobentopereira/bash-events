/*
 * The tennis open's built world, at real size, from the Hero world's plan (layout.ts): the lawn and the paved
 * walks, two brushed clay courts with their white lines, nets, green windscreens and courtside furniture, the
 * two grandstands (twelve rows of red bucket seats on concrete treads), the two-storey clubhouse with its
 * veranda and terrace, the food stalls with striped awnings and menu boards, the tables and parasols, the gates,
 * flags and banners, and trees in the wind. Static geometry is merged per material (one draw call each).
 */
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { Prop, Tone } from "../../../src/site/heroWorld/scene";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { box, drum, merge, metresUV, rod } from "../festa/geometry";
import { rng } from "../festa/crowd";
import { drift } from "../motion";
import { useOpen, type OpenMaterials } from "./kit";
import {
  CLAY_TOP, CLUB_PROPS, FLOODLIGHTS, CLUBHOUSE, COURT_PROPS, COURTS, FOOD_PROPS, FOOD_TABLES, GATE_PROPS, GATES, GROUND, GROUNDS, LINES, NET_HALF, ROW, rowAt, SEATS, STAND_PROPS, STANDS, STALLS, TREES, WALKS,
} from "./layout";
import { useWorld } from "../festa/World";

type Geo = THREE.BufferGeometry;
type MatName = keyof OpenMaterials;

/** The net's top above the clay at `along` metres from its middle: 0.914 m there, 1.07 m at the posts. */
export const netTop = (along: number) => 0.914 + (1.07 - 0.914) * (along / NET_HALF) ** 2;
/** The net's white tape, 5 cm deep at its top. */
const TAPE = 0.05;

/** A box between two floor corners and two heights (Hero world coordinates; three.js Y is up). */
export function slab(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): Geo {
  return box(x1 - x0, z1 - z0, y1 - y0).translate((x0 + x1) / 2, z0, (y0 + y1) / 2);
}

/** A vertical panel on a plane (x = at, or y = at) from `from` to `to`, `z0` to `z1` high, `t` thick. */
const panel = (p: { plane: "x" | "y"; at: number; from: number; to: number; z0: number; z1: number }, t = 0.05): Geo =>
  p.plane === "x" ? slab(p.at - t / 2, p.at + t / 2, p.from, p.to, p.z0, p.z1) : slab(p.from, p.to, p.at - t / 2, p.at + t / 2, p.z0, p.z1);

const toneMat = (t: Tone): MatName =>
  ({ red: "canvasRed", yellow: "canvasYellow", teal: "canvasTeal", blue: "canvasBlue", white: "canvasWhite" } as Partial<Record<Tone, MatName>>)[t] ?? "canvasWhite";

/** A bucket seat: its pan and its back, facing +x (rotated into place per seat). */
function seatGeometry(): Geo {
  return merge([slab(-0.2, 0.2, -0.21, 0.21, 0.4, 0.45), slab(-0.24, -0.19, -0.21, 0.21, 0.43, 0.8), slab(-0.03, 0.03, -0.05, 0.05, 0, 0.4)]);
}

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

/** Every static part of the club, merged per material. */
function buildGrounds() {
  const b = new Builder();

  // The lawn inside the grounds and the parkland around them, the boundary walls, the walks.
  b.add("lawn", slab(GROUNDS.x0, GROUNDS.x1, GROUNDS.y0, GROUNDS.y1, 0, GROUND));
  b.add("lawnFar", metresUV(new THREE.PlaneGeometry(600, 600).rotateX(-Math.PI / 2).translate(30, GROUND - 0.02, 40)));
  b.add("concrete", slab(GROUNDS.x0 - 0.5, GROUNDS.x0, GROUNDS.y0 - 0.5, GROUNDS.y1, GROUND, 2.4), slab(GROUNDS.x0, GROUNDS.x1, GROUNDS.y0 - 0.5, GROUNDS.y0, GROUND, 2.4));
  for (const w of WALKS) b.add("paving", slab(w.x0, w.x1, w.y0, w.y1, w.z0 ?? GROUND, w.z1));

  // The courts: clay, lines (slightly proud of the clay), and windscreens on posts round each court.
  for (const c of COURTS) b.add("clay", slab(c.x0, c.x1, c.y0, c.y1, GROUND, CLAY_TOP));
  // Real line widths: 5 cm, the baselines 10 cm (the Hero world draws every line 20 cm wide to read at its scale).
  for (const l of LINES) {
    const alongX = l.x1 - l.x0 > l.y1 - l.y0;
    const baseline = !alongX && COURTS.some((c) => Math.abs((l.x0 + l.x1) / 2 - c.x) > 11);
    const half = (baseline ? 0.1 : 0.05) / 2;
    const [cx, cy] = [(l.x0 + l.x1) / 2, (l.y0 + l.y1) / 2];
    b.add("line", alongX ? slab(l.x0, l.x1, cy - half, cy + half, CLAY_TOP, CLAY_TOP + 0.004) : slab(cx - half, cx + half, l.y0, l.y1, CLAY_TOP, CLAY_TOP + 0.004));
  }
  COURTS.forEach((c, i) => {
    const sides: { plane: "x" | "y"; at: number; from: number; to: number }[] = [
      { plane: "x", at: c.x1, from: c.y0, to: c.y1 },
      { plane: "y", at: c.y1, from: c.x0, to: c.x1 },
      ...(i > 0 ? [{ plane: "x" as const, at: c.x0, from: c.y0, to: c.y1 }, { plane: "y" as const, at: c.y0, from: c.x0, to: c.x1 }] : []),
    ];
    for (const s of sides) {
      b.add("windscreen", panel({ ...s, z0: CLAY_TOP + 0.05, z1: CLAY_TOP + 2.9 }, 0.03));
      const n = Math.round((s.to - s.from) / 3);
      for (let k = 0; k <= n; k++) {
        const a = s.from + ((s.to - s.from) * k) / n;
        const [x, y] = s.plane === "x" ? [s.at, a] : [a, s.at];
        b.add("post", rod([x, CLAY_TOP, y], [x, CLAY_TOP + 3.05, y], 0.035));
      }
      const [p0, p1]: [THREE.Vector3Tuple, THREE.Vector3Tuple] = s.plane === "x" ? [[s.at, CLAY_TOP + 3.0, s.from], [s.at, CLAY_TOP + 3.0, s.to]] : [[s.from, CLAY_TOP + 3.0, s.at], [s.to, CLAY_TOP + 3.0, s.at]];
      b.add("post", rod(p0, p1, 0.025));
    }
    // Low courtside boards along the centre court's stand sides (the stands see over them).
    if (i === 0) {
      b.add("board", panel({ plane: "y", at: c.y0 + 0.4, from: c.x0 + 1, to: c.x1 - 1, z0: CLAY_TOP, z1: CLAY_TOP + 0.9 }, 0.06));
      b.add("board", panel({ plane: "x", at: c.x0 + 0.4, from: c.y0 + 1, to: c.y1 - 1, z0: CLAY_TOP, z1: CLAY_TOP + 0.9 }, 0.06));
    }
    // Net posts and the net's tape (the mesh itself is its own mesh, alpha-tested).
    for (const s of [-1, 1]) b.add("post", rod([c.x, CLAY_TOP, c.y + s * NET_HALF], [c.x, CLAY_TOP + 1.07, c.y + s * NET_HALF], 0.04, 10));
    // The tape follows the net's sag: short pieces, each at the net's top height where it sits.
    const pieces = 24;
    for (let k = 0; k < pieces; k++) {
      const [a0, a1] = [-NET_HALF + (2 * NET_HALF * k) / pieces, -NET_HALF + (2 * NET_HALF * (k + 1)) / pieces];
      const top = netTop((a0 + a1) / 2);
      b.add("tape", slab(c.x - 0.03, c.x + 0.03, c.y + a0, c.y + a1, CLAY_TOP + top - TAPE, CLAY_TOP + top));
    }
  });

  // Courtside furniture: the players' benches (wood on steel) and the umpire's high chair.
  for (const p of COURT_PROPS) {
    if (p.kind !== "box") continue;
    const tall = p.z1 > 2;
    if (tall) {
      const [cx, cy] = [(p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2];
      for (const [dx, dy] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) b.add("steel", rod([cx + dx, CLAY_TOP, cy + dy], [cx + dx * 0.6, 2.3, cy + dy * 0.6], 0.03));
      b.add("wood", slab(cx - 0.35, cx + 0.35, cy - 0.3, cy + 0.3, 2.25, 2.32), slab(cx - 0.35, cx + 0.35, cy + 0.27, cy + 0.33, 2.32, 2.9));
      for (let k = 1; k < 5; k++) b.add("steel", rod([cx - 0.3, CLAY_TOP + k * 0.45, cy - 0.4], [cx + 0.3, CLAY_TOP + k * 0.45, cy - 0.4], 0.02));
    } else if (p.y1 - p.y0 < 1.5) {
      b.add("wood", slab(p.x0, p.x1, p.y0, p.y1, CLAY_TOP + 0.42, CLAY_TOP + 0.47), slab(p.x0, p.x1, p.y1 - 0.05, p.y1, CLAY_TOP + 0.47, CLAY_TOP + 0.85));
      for (const x of [p.x0 + 0.1, p.x1 - 0.1]) b.add("steel", slab(x - 0.02, x + 0.02, p.y0 + 0.05, p.y1 - 0.05, CLAY_TOP, CLAY_TOP + 0.42));
    }
  }

  // The grandstands: a concrete tread per row, each one rise above the last, closed at the ends and the back.
  for (const s of STANDS) {
    for (let i = 0; i < ROW.rows; i++) {
      const r = rowAt(s, i);
      b.add("concrete", s.axis === "x" ? slab(s.from, s.to, r.a, r.b, GROUND, r.top) : slab(r.a, r.b, s.from, s.to, GROUND, r.top));
    }
    const last = rowAt(s, ROW.rows - 1);
    const back = s.dir < 0 ? last.a : last.b;
    const top = last.top;
    // The back wall and its handrail, and the stairs' handrails down the aisles.
    if (s.axis === "x") {
      b.add("concrete", slab(s.from, s.to, back - 0.2, back, GROUND, top + 0.15));
      b.add("steel", rod([s.from, top + 1.05, back - 0.1], [s.to, top + 1.05, back - 0.1], 0.025), ...railPosts(s.from, s.to, (a) => [a, top, back - 0.1]));
    } else {
      b.add("concrete", slab(back - 0.2, back, s.from, s.to, GROUND, top + 0.15));
      b.add("steel", rod([back - 0.1, top + 1.05, s.from], [back - 0.1, top + 1.05, s.to], 0.025), ...railPosts(s.from, s.to, (a) => [back - 0.1, top, a]));
    }
  }
  // The stands' banners along their fronts, and the scoreboard behind the back stand's top row.
  for (const p of STAND_PROPS) {
    if (p.kind === "banner") b.add(toneMat(p.tone), panel({ ...p, at: p.at + 0.06, z0: GROUND, z1: GROUND + 0.38 }, 0.02));
    // The scoreboard: on two masts behind the back stand's top row, its face toward the court.
    if (p.kind === "board") {
      const s = STANDS[0];
      const top = rowAt(s, ROW.rows - 1).top;
      const at = s.edge + s.dir * ROW.rows * ROW.depth - 0.5;
      const [z0, z1] = [top + 1.6, top + 1.6 + (p.z1 - p.z0)];
      for (const x of [p.from + 0.6, p.to - 0.6]) b.add("post", rod([x, GROUND, at], [x, z0, at], 0.08, 8));
      b.add("board", slab(p.from, p.to, at - 0.15, at + 0.15, z0, z1));
      b.add("menu", slab(p.from + 0.25, p.to - 0.25, at + 0.15, at + 0.17, z0 + 0.25, z1 - 0.25));
    }
  }

  // The clubhouse: two storeys of rendered walls, a slab roof under corrugated iron, a veranda toward the courts.
  const { main, roof, wing } = CLUBHOUSE;
  b.add("plaster", slab(main.x0, main.x1, main.y0, main.y1, GROUND, main.z1));
  b.add("trim", slab(main.x0 - 0.05, main.x1 + 0.05, main.y0 - 0.05, main.y1 + 0.05, 3.2, 3.42));
  b.add("trim", slab(roof.x0, roof.x1, roof.y0, roof.y1, roof.z0 ?? main.z1, roof.z1));
  b.add("roof", slab(roof.x0 + 0.1, roof.x1 - 0.1, roof.y0 + 0.1, roof.y1 - 0.1, roof.z1, roof.z1 + 0.06));
  b.add("plaster", slab(wing.x0, wing.x1, wing.y0, wing.y1, GROUND, wing.z1));
  b.add("roof", slab(wing.x0 - 0.3, wing.x1 + 0.3, wing.y0 - 0.1, wing.y1 + 0.4, wing.z1, wing.z1 + 0.08));
  const veranda = { x0: main.x1, x1: main.x1 + 3.4, y0: main.y0 + 0.5, y1: main.y1 - 0.5, z: 3.2 };
  b.add("roof", slab(veranda.x0, veranda.x1, veranda.y0, veranda.y1, veranda.z, veranda.z + 0.08));
  b.add("trim", slab(veranda.x1 - 0.1, veranda.x1 + 0.05, veranda.y0, veranda.y1, veranda.z - 0.25, veranda.z + 0.1));
  for (let y = veranda.y0 + 0.2; y <= veranda.y1 - 0.1; y += (veranda.y1 - veranda.y0 - 0.3) / 4) b.add("trim", slab(veranda.x1 - 0.2, veranda.x1, y - 0.1, y + 0.1, GROUND, veranda.z));
  b.add("paving", slab(veranda.x0, veranda.x1, veranda.y0, veranda.y1, GROUND, GROUND + 0.12));
  for (const w of CLUBHOUSE.windows) {
    const n = w.count;
    const span = (w.to - w.from) / n;
    for (let k = 0; k < n; k++) {
      const from = w.from + k * span + span * 0.12;
      const to = from + span * 0.76;
      b.add("glass", panel({ ...w, at: w.at + 0.01, from, to }, 0.04));
      b.add("trim", panel({ ...w, at: w.at, from: from - 0.08, to: to + 0.08, z0: w.z0 - 0.1, z1: w.z0 }, 0.12));
    }
  }
  // A glazed door onto the veranda.
  b.add("glass", panel({ plane: "x", at: main.x1 + 0.01, from: 15, to: 17, z0: GROUND, z1: 2.6 }, 0.04));
  for (const p of CLUB_PROPS) if (p.kind === "banner") b.add(toneMat(p.tone), panel({ ...p, at: p.at + 0.03 }, 0.02));

  // The food stalls: a timber kiosk, its counter, a striped awning over it and a menu board on top.
  for (const s of STALLS) {
    b.add("trim", slab(s.x0, s.x1, s.y0, s.y1, GROUND, s.z1));
    b.add("board", slab(s.x1 - 0.02, s.x1 + 0.01, s.y0 + 0.3, s.y1 - 0.3, 1.1, 2.3));
    b.add("roof", slab(s.x0 - 0.1, s.x1 + 0.1, s.y0 - 0.1, s.y1 + 0.1, s.z1, s.z1 + 0.06));
  }
  for (const p of FOOD_PROPS) {
    if (p.kind === "box") {
      b.add("wood", slab(p.x0, p.x1, p.y0, p.y1, GROUND, p.z1 - 0.05));
      b.add("steel", slab(p.x0 - 0.03, p.x1 + 0.08, p.y0, p.y1, p.z1 - 0.05, p.z1));
    } else if (p.kind === "awning") awning(b, p);
    else if (p.kind === "board") {
      b.add("board", panel({ ...p, z0: p.z0, z1: p.z1 }, 0.08));
      b.add("menu", panel({ ...p, at: p.at + 0.045, from: p.from + 0.12, to: p.to - 0.12, z0: p.z0 + 0.12, z1: p.z1 - 0.12 }, 0.01));
    }
  }
  // The food court's tables (white tops on a steel stem) and their parasols; the terrace's by the clubhouse.
  for (const t of FOOD_TABLES) table(b, t.x, t.y, t.r * 0.75);
  for (const p of [...FOOD_PROPS, ...CLUB_PROPS]) {
    if (p.kind === "parasol") parasol(b, p);
    if (p.kind === "drum") table(b, p.x, p.y, p.r);
  }

  // Floodlight poles: a galvanised mast, a head frame and two lamps tilted down at the court.
  for (const f of FLOODLIGHTS) {
    b.add("steel", rod([f.x, GROUND, f.y], [f.x, f.h, f.y], 0.09, 10));
    const dx = Math.sign(f.aimX - f.x) * 0.35;
    const dy = Math.sign(f.aimY - f.y) * 0.35;
    b.add("post", slab(f.x - 0.7, f.x + 0.7, f.y - 0.12, f.y + 0.12, f.h - 0.1, f.h + 0.05));
    for (const s of [-0.45, 0.45]) b.add("lamp", slab(f.x + s - 0.22 + dx, f.x + s + 0.22 + dx, f.y - 0.22 + dy, f.y + 0.22 + dy, f.h - 0.35, f.h - 0.1));
  }

  // The gates: painted pylons and a red lintel; flags on their poles.
  GATES.forEach((g) => b.add(g.tone === "red" ? "canvasRed" : "trim", slab(g.x0, g.x1, g.y0, g.y1, g.z0 ?? GROUND, g.z1)));
  for (const p of [...GATE_PROPS, ...CLUB_PROPS]) if (p.kind === "flag") b.add("steel", rod([p.x, GROUND, p.y], [p.x, p.h, p.y], 0.04, 8));
  return b.build();
}

/** A handrail's posts every 2 m along `from` to `to` (`at` gives a post's foot). */
const railPosts = (from: number, to: number, at: (a: number) => THREE.Vector3Tuple) =>
  Array.from({ length: Math.floor((to - from) / 2) + 1 }, (_, k) => {
    const [x, y, z] = at(from + k * 2);
    return rod([x, y, z], [x, y + 1.05, z], 0.022);
  });

/** A striped awning: from the wall at `z` out `out` metres, falling `drop`, with a valance; stripes alternate tones. */
function awning(b: Builder, p: Extract<Prop, { kind: "awning" }>) {
  const w = (p.to - p.from) / p.stripes;
  const len = Math.hypot(p.out, p.drop);
  const tilt = Math.atan2(p.drop, p.out);
  for (let k = 0; k < p.stripes; k++) {
    const mat = toneMat(p.tones[k % 2]);
    const y0 = p.from + k * w;
    const sheet = metresUV(new THREE.BoxGeometry(len, 0.02, w)).rotateZ(-tilt).translate(p.at + p.out / 2, p.z - p.drop / 2, y0 + w / 2);
    const valance = slab(p.at + p.out - 0.01, p.at + p.out + 0.01, y0, y0 + w, p.z - p.drop - 0.3, p.z - p.drop);
    b.add(mat, sheet, valance);
  }
  b.add("steel", rod([p.at + p.out, GROUND, p.from + 0.05], [p.at + p.out, p.z - p.drop, p.from + 0.05], 0.025), rod([p.at + p.out, GROUND, p.to - 0.05], [p.at + p.out, p.z - p.drop, p.to - 0.05], 0.025));
}

function table(b: Builder, x: number, y: number, r: number) {
  b.add("trim", drum(r, 0.04, 32).translate(x, GROUND + 0.72, y));
  b.add("steel", rod([x, GROUND, y], [x, GROUND + 0.72, y], 0.035));
  // Four folding chairs round it.
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + 0.4;
    const [cx, cy] = [x + Math.cos(a) * (r + 0.35), y + Math.sin(a) * (r + 0.35)];
    b.add("steel", slab(cx - 0.21, cx + 0.21, cy - 0.21, cy + 0.21, GROUND + 0.43, GROUND + 0.46));
    const bx = cx + Math.cos(a) * 0.2;
    const by = cy + Math.sin(a) * 0.2;
    b.add("steel", rod([bx - Math.sin(a) * 0.2, GROUND + 0.8, by + Math.cos(a) * 0.2], [bx + Math.sin(a) * 0.2, GROUND + 0.8, by - Math.cos(a) * 0.2], 0.03));
    for (const s of [-1, 1]) b.add("steel", rod([bx + s * Math.sin(a) * 0.2, GROUND, by - s * Math.cos(a) * 0.2], [bx + s * Math.sin(a) * 0.2, GROUND + 0.8, by - s * Math.cos(a) * 0.2], 0.012));
  }
}

/** A market parasol: a pole and an eight-panel canopy in alternating tones. */
function parasol(b: Builder, p: Extract<Prop, { kind: "parasol" }>) {
  const top = p.z + 0.4 + GROUND;
  b.add("steel", rod([p.x, GROUND, p.y], [p.x, top + 0.1, p.y], 0.025));
  for (let k = 0; k < 8; k++) {
    const a0 = (k / 8) * Math.PI * 2;
    const a1 = ((k + 1) / 8) * Math.PI * 2;
    const g = new THREE.BufferGeometry();
    // The apex, then the rim from a1 back to a0, so the panel faces up (and out).
    const v = [p.x, top, p.y, p.x + Math.cos(a1) * p.r, top - 0.5, p.y + Math.sin(a1) * p.r, p.x + Math.cos(a0) * p.r, top - 0.5, p.y + Math.sin(a0) * p.r];
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, p.r, 0, 0, p.r], 2));
    g.computeVertexNormals();
    b.add(toneMat(p.tones[k % 2]), g);
  }
}

/** The seats: one bucket per place (instanced), facing the court. */
const seatMatrices = () => SEATS.map((p) => new THREE.Matrix4().makeRotationY(-p.facing).setPosition(p.x, p.floor, p.y));

/** Trees: the Hero world's row along the back, and parkland around the club; each sways in the wind. */
function treeSpots() {
  const rand = rng(7);
  const spots = TREES.map((t) => ({ x: t.x, y: t.y, h: 7 + rand() * 2.5, r: 2.6 + rand() * 0.8, far: false }));
  for (let i = 0; i < 140; i++) {
    const a = rand() * Math.PI * 2;
    const d = 56 + rand() * 50;
    const x = 33 + Math.cos(a) * d;
    const y = 44 + Math.sin(a) * d * 0.9;
    spots.push({ x, y, h: 8 + rand() * 6, r: 3 + rand() * 2, far: true });
  }
  return spots;
}

/**
 * A tree's shapes, `h` metres tall with a crown `r` metres across (half): a crown of overlapping leafy masses
 * (smooth spheres, their surfaces lumpy; shared vertices, so no facets) and a tapering trunk. The wedding's
 * garden uses it too.
 */
export function treeGeometry(h: number, r: number, seed: number) {
  const rand = rng(Math.floor(seed * 1000) + 3);
  const blobs = Array.from({ length: 9 }, (_, i) => {
    const g = mergeVertices(new THREE.IcosahedronGeometry(r * (i === 0 ? 0.85 : 0.45 + rand() * 0.3), 4).deleteAttribute("normal").deleteAttribute("uv"));
    const pos = g.getAttribute("position");
    const phase = rand() * 10;
    for (let k = 0; k < pos.count; k++) {
      const [x, y, z] = [pos.getX(k), pos.getY(k), pos.getZ(k)];
      const bump = 1 + 0.12 * Math.sin(x * 3.1 + phase) * Math.sin(y * 2.7 + phase) * Math.sin(z * 3.3);
      pos.setXYZ(k, x * bump, y * bump * 0.8, z * bump);
    }
    g.computeVertexNormals();
    const a = rand() * Math.PI * 2;
    const d = i === 0 ? 0 : r * (0.45 + rand() * 0.35);
    return metresUV(g.translate(Math.cos(a) * d, (rand() - 0.35) * r * 0.7, Math.sin(a) * d));
  });
  return { crown: merge(blobs), trunk: drum(0.18 + h * 0.012, h * 0.62, 10, 0.26 + h * 0.015) };
}

function Tree({ x, y, h, r, seed, far }: { x: number; y: number; h: number; r: number; seed: number; far: boolean }) {
  const { mats } = useOpen();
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
        <mesh geometry={geo.crown} material={seed % 2 > 1 ? (far ? mats.leavesLightFar : mats.leavesLight) : far ? mats.leavesFar : mats.leaves} position={[0, h * 0.62 + r * 0.35, 0]} castShadow receiveShadow />
      </group>
    </group>
  );
}

/** A flag on its pole, flapping in the wind. */
function Flag({ x, y, h, tone, seed }: { x: number; y: number; h: number; tone: Tone; seed: number }) {
  const { mats } = useOpen();
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => metresUV(new THREE.PlaneGeometry(1.5, 0.9, 12, 1).translate(0.75, 0, 0)), []);
  const base = useMemo(() => Float32Array.from(geo.getAttribute("position").array), [geo]);
  useWorld((t) => {
    const pos = geo.getAttribute("position");
    for (let i = 0; i < pos.count; i++) {
      const u = base[i * 3];
      pos.setZ(i, Math.sin(u * 3.2 - t * 7 + seed) * 0.12 * u);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    if (ref.current) ref.current.rotation.y = -0.4 + 0.1 * drift(t * 0.8, seed);
  });
  return <mesh ref={ref} geometry={geo} material={mats[toneMat(tone)]} position={[x, h - 0.5, y]} castShadow />;
}

export function Grounds() {
  const { mats } = useOpen();
  const parts = useMemo(buildGrounds, []);
  const seats = useMemo(() => ({ geo: seatGeometry(), m: seatMatrices() }), []);
  const trees = useMemo(treeSpots, []);
  const flags = useMemo(() => [...GATE_PROPS, ...CLUB_PROPS].filter((p): p is Extract<Prop, { kind: "flag" }> => p.kind === "flag"), []);
  const netGeo = useMemo(() => COURTS.map((c) => {
    // The net sags from 1.07 m at the posts to 0.914 m in the middle.
    const g = new THREE.PlaneGeometry(NET_HALF * 2, 1, 24, 1);
    const pos = g.getAttribute("position");
    for (let i = 0; i < pos.count; i++) {
      const along = pos.getX(i);
      pos.setY(i, pos.getY(i) > 0 ? netTop(along) - TAPE : 0.03);
    }
    return metresUV(g.rotateY(Math.PI / 2).translate(c.x, CLAY_TOP, c.y));
  }), []);
  return (
    <>
      {parts.map(([m, g]) => (
        <mesh key={m} geometry={g} material={mats[m]} castShadow={m !== "lawnFar" && m !== "lawn"} receiveShadow />
      ))}
      <instancedMesh
        args={[seats.geo, mats.seat, seats.m.length]}
        ref={(mesh) => {
          if (!mesh) return;
          seats.m.forEach((m, i) => mesh.setMatrixAt(i, m));
          mesh.instanceMatrix.needsUpdate = true;
        }}
        castShadow
        receiveShadow
      />
      {netGeo.map((g, i) => (
        <mesh key={i} geometry={g} material={mats.net} castShadow />
      ))}
      {trees.map((t, i) => (
        <Tree key={i} {...t} seed={i * 1.37} />
      ))}
      {flags.map((f, i) => (
        <Flag key={i} {...f} seed={i * 2.1} />
      ))}
    </>
  );
}

