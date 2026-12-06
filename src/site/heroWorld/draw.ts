import { STAGE } from "../HeroStage";
import { FLOOR_CENTRE, FLOOR_TOP, floorUnit, project, type AgentRole, type Scene, type Spot } from "./scene";

/*
 * The Hero world's canvas layer: the cursors (the organiser's Agents, the Bash swarm, the Guardian), the brief
 * card and the crowd dots. The GSAP timeline only moves the numbers in `WorldState`; `drawWorld` paints them
 * every frame. Positions are in the stage's SVG units, so the canvas lines up with the SVG under it; cursors
 * and their labels are drawn at a fixed size in CSS pixels, whatever the world's scale.
 */

export type Cursor = { x: number; y: number; opacity: number; press: number };

/** An Agent carrying the brief: its cursor sits on a corner of the card, `hx` and `hy` (-1 or 1) across and down. */
export type AgentCursor = Cursor & { hx: number; hy: number };

export type WorldState = {
  /** The brief card: its centre while carried upright, how flat it lies on the floor (0 to 1), its opacity. */
  card: { x: number; y: number; flat: number; opacity: number };
  agents: AgentCursor[];
  /** Which stop on the swarm's route it is working at (see `stepSwarm`), and its opacity. */
  swarm: { stop: number; opacity: number };
  /**
   * The Guardian's cursor, plus its tick badge (how far the check is drawn, the badge's opacity) and the ring the
   * tick sends across the floor: 0 to 1 as it spreads, out to `reach` metres from the tick point.
   */
  guardian: Cursor & { tick: number; badge: number; ring: number; reach: number };
  /** The crowd: 0 before the first dot moves, 1 when the last one has found its spot. */
  crowd: { t: number; opacity: number };
};

export type SwarmCursor = { x: number; y: number; ox: number; oy: number; phase: number; follow: number };

export type Dot = {
  path: [number, number][]; // outside, gate, any waypoints, spot (floor metres)
  delay: number; // 0 to 1, share of the crowd beat before this dot starts
  dances: boolean;
  /** How far above the floor its spot is (a grandstand's tier), in metres: it climbs there as it walks in. */
  rise: number;
  colour: number; // index into the palette's crowd colours
  phase: number;
};

/** The world's colours, read from the design tokens (a canvas cannot use CSS variables). */
export type Palette = {
  suppliers: string;
  finance: string;
  bash: string;
  guardian: string;
  night: string;
  paper: string;
  mist: string;
  /** The crowd's dots: never the cursors' colours. */
  crowd: string[];
  font: string;
};

export function readPalette(el: Element): Palette {
  const style = getComputedStyle(el);
  const token = (name: string) => style.getPropertyValue(`--${name}`).trim();
  return {
    suppliers: token("teal"),
    finance: token("yellow"),
    bash: token("bash-red"),
    guardian: token("white"),
    night: token("night-blue"),
    paper: token("paper"),
    mist: token("mist"),
    crowd: ["pink", "peach", "world-blue", "magenta", "violet", "deep-blue"].map(token),
    font: `500 12px ${token("font-text")}`,
  };
}

const CROWD_COLOUR_COUNT = 6;
/** Deep blue, the last crowd colour, all but vanishes on the night ground, so those dots appear once on the floor. */
const DEEP_BLUE_DOT = CROWD_COLOUR_COUNT - 1;

/** A small seeded random generator, so the crowd and the swarm lay out the same way every visit. */
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeSwarm(count: number): SwarmCursor[] {
  const rand = seeded(15);
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + rand() * 0.6;
    const radius = i === 0 ? 0 : 0.35 + rand() * 0.65;
    return { x: 0, y: 0, ox: Math.cos(angle) * radius, oy: Math.sin(angle) * radius, phase: rand() * Math.PI * 2, follow: 5 + rand() * 3.5 };
  });
}

/**
 * Lays out the crowd: each dot comes in through a gate and settles on a free spot in one of the areas. Gates and
 * the walk up to them grow with the floor (the festa's 1.6 m and 4 m, the wedding's 2 m and 5 m, up to the
 * convention's 10 m and 25 m), so a big event's gates take a wide stream.
 */
export function makeCrowd(scene: Scene, count: number): Dot[] {
  const rand = seeded(250);
  const { areas, gates, keepClear } = scene.crowd;
  const [gateWidth, approach] = [scene.floor / 20, scene.floor / 8];
  const dots: Dot[] = [];
  areas.forEach((area) => {
    const n = Math.round(count * area.share);
    for (let i = 0; i < n; i++) {
      let spot: [number, number] = [area.x0, area.y0];
      for (let tries = 0; tries < 30; tries++) {
        spot = [area.x0 + rand() * (area.x1 - area.x0), area.y0 + rand() * (area.y1 - area.y0)];
        if (!keepClear.some((c) => Math.hypot(c.x - spot[0], c.y - spot[1]) < c.r)) break;
      }
      const gate =
        area.gate !== undefined
          ? gates[area.gate]
          : gates.reduce((best, g) => (Math.hypot(g.x - spot[0], g.y - spot[1]) < Math.hypot(best.x - spot[0], best.y - spot[1]) ? g : best));
      const spread = (rand() - 0.5) * gateWidth;
      const atGate: [number, number] = [gate.x + spread * Math.abs(gate.dy), gate.y + spread * Math.abs(gate.dx)];
      const outside: [number, number] = [atGate[0] + gate.dx * approach, atGate[1] + gate.dy * approach];
      dots.push({
        path: [outside, atGate, ...(area.via ?? []), spot],
        delay: rand() * 0.6,
        dances: area.dance ?? false,
        rise: (area.z ?? FLOOR_TOP) - FLOOR_TOP,
        colour: Math.floor(rand() * CROWD_COLOUR_COUNT),
        phase: rand() * Math.PI * 2,
      });
    }
  });
  return dots;
}

export type View = { ctx: CanvasRenderingContext2D; width: number; height: number; dpr: number };

/**
 * Device pixels per scene unit, and CSS pixels per scene unit. `zoom` is the camera: 1 when it frames the
 * scene's own floor, below 1 while it pulls back to a bigger floor (the scene shrinks toward the floor's centre).
 */
function scaleOf(view: View, zoom: number) {
  const k = (view.width / STAGE.width) * zoom;
  return { k, pxPerUnit: k / view.dpr };
}

const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Moves the swarm's cursors toward their spots at the swarm's current stop. A stop is a list of spots (one per
 * shape of a piece); cursor i takes spot i, wrapping round, or, when the piece has more shapes than cursors, a
 * spot spread evenly through the list, so the whole piece gets worked on. Each cursor eases toward its spot at
 * its own pace, which makes the flock. `dt` in seconds.
 */
export function stepSwarm(swarm: SwarmCursor[], route: Spot[][], state: WorldState, clock: number, dt: number) {
  const stop = route[Math.round(state.swarm.stop)] ?? route[0];
  swarm.forEach((c, i) => {
    const spot = stop.length > swarm.length ? stop[Math.floor((i * stop.length) / swarm.length)] : stop[i % stop.length];
    const spread = stop.length > 1 ? 0.35 : 0.8;
    const gx = spot.x + c.ox * Math.min(spot.rx, 200) * spread + Math.sin(clock * 2.1 + c.phase) * 6;
    const gy = spot.y + c.oy * Math.min(spot.ry, 120) * spread + Math.cos(clock * 1.7 + c.phase) * 4;
    if (state.swarm.opacity === 0 || dt === 0) {
      c.x = gx;
      c.y = gy;
    } else {
      const f = 1 - Math.exp(-dt * c.follow);
      c.x += (gx - c.x) * f;
      c.y += (gy - c.y) * f;
    }
  });
}

export function drawWorld(view: View, colours: Palette, scene: Scene, state: WorldState, swarm: SwarmCursor[], dots: Dot[], clock: number, zoom: number) {
  const { ctx } = view;
  const { k, pxPerUnit } = scaleOf(view, zoom);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, view.width, view.height);
  // The stage's floor centre stays put while the camera zooms (see `zoomAbout` in scene.ts).
  const [cx, cy] = FLOOR_CENTRE;
  const unit = view.width / STAGE.width;
  ctx.setTransform(k, 0, 0, k, unit * cx * (1 - zoom), unit * (STAGE.headroom + cy * (1 - zoom)));

  drawCrowd(ctx, colours, scene, state, dots, clock, pxPerUnit);
  drawRing(ctx, colours, scene, state, pxPerUnit);
  drawCard(ctx, colours, scene, state, pxPerUnit);

  // Cursors on top, the swarm first (its leader carries the one "Bash" label), then the Agents and the Guardian.
  if (state.swarm.opacity > 0) {
    for (let i = swarm.length - 1; i >= 0; i--) {
      drawCursor(ctx, colours, pxPerUnit, swarm[i].x, swarm[i].y, colours.bash, state.swarm.opacity, 0, i === 0 ? "Bash" : undefined);
    }
  }
  // The Agents hold the card by its corners, so their labels sit off the paper.
  const [cardW, cardH] = cardSize(pxPerUnit);
  state.agents.forEach((a, i) => {
    const role: AgentRole = scene.agents[i];
    if (a.opacity > 0) drawCursor(ctx, colours, pxPerUnit, a.x + (a.hx * cardW) / 2, a.y + (a.hy * cardH) / 2, colours[role], a.opacity, a.press, role);
  });
  const g = state.guardian;
  if (g.badge > 0) drawTick(ctx, colours, pxPerUnit, g.x, g.y, g.badge, g.tick);
  if (g.opacity > 0) drawCursor(ctx, colours, pxPerUnit, g.x, g.y, colours.guardian, g.opacity, g.press, scene.guardian);
}

/** Runs `paint` with the origin at a stage point and the units in CSS pixels. */
function atScreen(ctx: CanvasRenderingContext2D, pxPerUnit: number, x: number, y: number, paint: () => void) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1 / pxPerUnit, 1 / pxPerUnit);
  paint();
  ctx.restore();
}

function drawCursor(ctx: CanvasRenderingContext2D, colours: Palette, pxPerUnit: number, x: number, y: number, colour: string, opacity: number, press: number, label?: string) {
  atScreen(ctx, pxPerUnit, x, y, () => {
    ctx.globalAlpha = opacity;
    const s = 1 - press * 0.18;
    ctx.save();
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 16);
    ctx.lineTo(4.2, 12.2);
    ctx.lineTo(7, 18.6);
    ctx.lineTo(9.8, 17.4);
    ctx.lineTo(7.1, 11.2);
    ctx.lineTo(12.2, 11.2);
    ctx.closePath();
    ctx.fillStyle = colour;
    ctx.fill();
    ctx.lineWidth = 1.25;
    ctx.lineJoin = "round";
    ctx.strokeStyle = colours.night;
    ctx.stroke();
    ctx.restore();
    if (label) {
      ctx.font = colours.font;
      const w = ctx.measureText(label).width + 14;
      const [px, py, h] = [10, 19, 20];
      ctx.beginPath();
      ctx.roundRect(px, py, w, h, h / 2);
      ctx.fillStyle = colour;
      ctx.fill();
      // The Guardian's white pill gets the cursor's night blue edge, so it holds on the paper-white floor.
      if (colour === colours.guardian) {
        ctx.lineWidth = 1;
        ctx.strokeStyle = colours.night;
        ctx.stroke();
      }
      ctx.fillStyle = colour === colours.bash ? colours.guardian : colours.night;
      ctx.textBaseline = "middle";
      ctx.fillText(label, px + 7, py + h / 2 + 0.5);
    }
  });
}

/** The Guardian's tick: a white disc beside the cursor with a check drawn in as `tick` goes from 0 to 1. */
function drawTick(ctx: CanvasRenderingContext2D, colours: Palette, pxPerUnit: number, x: number, y: number, opacity: number, tick: number) {
  atScreen(ctx, pxPerUnit, x, y, () => {
    ctx.globalAlpha = opacity;
    // Up and left of the click point, clear of the cursor's arrow.
    ctx.translate(-15, -15);
    const r = 15 * (0.85 + 0.15 * ease(clamp01(tick * 2)));
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = colours.guardian;
    ctx.fill();
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = colours.night;
    ctx.stroke();
    const points: [number, number][] = [
      [-6, 0.5],
      [-1.8, 4.8],
      [6.5, -4.5],
    ];
    const lengths = points.slice(1).map(([bx, by], i) => Math.hypot(bx - points[i][0], by - points[i][1]));
    const total = lengths.reduce((sum, n) => sum + n, 0);
    let left = tick * total;
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (let i = 1; i < points.length && left > 0; i++) {
      const [ax, ay] = points[i - 1];
      const [bx, by] = points[i];
      const len = lengths[i - 1];
      const t = Math.min(1, left / len);
      ctx.lineTo(lerp(ax, bx, t), lerp(ay, by, t));
      left -= len;
    }
    ctx.strokeStyle = colours.night;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  });
}

/** The ring's radius as it sets off, in metres, and its opacity then (it fades as it spreads). */
const RING_START = 0.5;
const RING_OPACITY = 0.85;

/**
 * The Guardian's tick going out across the floor: a white ring from the tick point, as wide as the scene by the
 * time it fades, ahead of the pieces turning solid (they turn in order of distance from the tick).
 */
function drawRing(ctx: CanvasRenderingContext2D, colours: Palette, scene: Scene, state: WorldState, pxPerUnit: number) {
  const { ring, reach } = state.guardian;
  if (ring <= 0 || ring >= 1) return;
  const [x, y] = project(scene.floor, scene.tick.x, scene.tick.y, FLOOR_TOP);
  // A circle on the floor is an ellipse twice as wide as tall; its half-width is √2 floor units per metre.
  const rx = lerp(RING_START, reach, ease(ring)) * floorUnit(scene.floor) * Math.SQRT2;
  ctx.save();
  ctx.globalAlpha = RING_OPACITY * (1 - ring);
  ctx.beginPath();
  ctx.ellipse(x, y, rx, rx / 2, 0, 0, Math.PI * 2);
  ctx.lineWidth = 1.5 / pxPerUnit;
  ctx.strokeStyle = colours.guardian;
  ctx.stroke();
  ctx.restore();
}

/** The brief card's size in stage units: 128 by 84 CSS pixels, but never wider than 190 units (keeping its shape). */
export function cardSize(pxPerUnit: number): [number, number] {
  const w = Math.min(128 / pxPerUnit, 190);
  return [w, (w * 84) / 128];
}

/** The brief: an upright paper card while the Agents carry it, laid flat on the floor as `flat` reaches 1. */
function drawCard(ctx: CanvasRenderingContext2D, colours: Palette, scene: Scene, state: WorldState, pxPerUnit: number) {
  const { card } = state;
  if (card.opacity <= 0) return;
  const [w, h] = cardSize(pxPerUnit);
  const upright: [number, number][] = [
    [card.x - w / 2, card.y - h / 2],
    [card.x + w / 2, card.y - h / 2],
    [card.x + w / 2, card.y + h / 2],
    [card.x - w / 2, card.y + h / 2],
  ];
  const b = scene.brief;
  const z = 0.3;
  const flat = [
    project(scene.floor, b.x0, b.y0, z),
    project(scene.floor, b.x1, b.y0, z),
    project(scene.floor, b.x1, b.y1, z),
    project(scene.floor, b.x0, b.y1, z),
  ];
  const t = ease(clamp01(card.flat));
  const c = upright.map(([x, y], i) => [lerp(x, flat[i][0], t), lerp(y, flat[i][1], t)] as [number, number]);
  // A point on the card, s across and v down, both 0 to 1.
  const on = (s: number, v: number): [number, number] => {
    const top = [lerp(c[0][0], c[1][0], s), lerp(c[0][1], c[1][1], s)];
    const bottom = [lerp(c[3][0], c[2][0], s), lerp(c[3][1], c[2][1], s)];
    return [lerp(top[0], bottom[0], v), lerp(top[1], bottom[1], v)];
  };

  ctx.save();
  ctx.globalAlpha = card.opacity;
  ctx.beginPath();
  c.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = colours.paper;
  ctx.fill();
  ctx.lineWidth = 1 / pxPerUnit;
  ctx.strokeStyle = colours.mist;
  ctx.stroke();

  const lines: [number, number, number, string, number][] = [
    [0.12, 0.55, 0.28, colours.night, 3],
    [0.12, 0.88, 0.52, colours.mist, 2],
    [0.12, 0.74, 0.7, colours.mist, 2],
  ];
  ctx.lineCap = "round";
  for (const [s0, s1, v, colour, width] of lines) {
    ctx.beginPath();
    ctx.moveTo(...on(s0, v));
    ctx.lineTo(...on(s1, v));
    ctx.strokeStyle = colour;
    ctx.lineWidth = width / pxPerUnit;
    ctx.stroke();
  }
  ctx.restore();
}

/** The point a share `t` (0 to 1) of the way along a path of floor points, by length. */
function along(points: [number, number][], t: number): [number, number] {
  const lengths = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  let left = t * lengths.reduce((sum, n) => sum + n, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i] || i === lengths.length - 1) {
      const u = lengths[i] ? Math.min(1, left / lengths[i]) : 1;
      return [lerp(points[i][0], points[i + 1][0], u), lerp(points[i][1], points[i + 1][1], u)];
    }
    left -= lengths[i];
  }
  return points[points.length - 1];
}

/** The smallest a dot gets, in CSS pixels: on a phone the convention's dots would otherwise all but vanish. */
const MIN_DOT_RADIUS = 1.1;

/**
 * The crowd. Hundreds of dots every frame, so the settled ones (fully faded in) are gathered into one path per
 * colour and filled once each; only the dots still fading in are filled one by one. So settled dots paint over
 * arriving ones, colour by colour rather than front to back: at a dot's size that does not show.
 */
function drawCrowd(ctx: CanvasRenderingContext2D, colours: Palette, scene: Scene, state: WorldState, dots: Dot[], clock: number, pxPerUnit: number) {
  const { crowd } = state;
  if (crowd.opacity <= 0 || crowd.t <= 0) return;
  const r = Math.max(scene.crowd.radius * floorUnit(scene.floor), MIN_DOT_RADIUS / pxPerUnit);
  const settled = colours.crowd.map(() => new Path2D());
  for (const d of dots) {
    const p = clamp01((crowd.t - d.delay) / 0.4);
    if (p <= 0) continue;
    // The first 30% of the walk reaches the gate, the rest finds the spot (through any waypoints, climbing to
    // it), slowing as it arrives.
    const [a, g] = d.path;
    let x: number;
    let y: number;
    let z = 0.1;
    if (p < 0.3) {
      const t = p / 0.3;
      [x, y] = [lerp(a[0], g[0], t), lerp(a[1], g[1], t)];
    } else {
      const t = ease((p - 0.3) / 0.7);
      [x, y] = along(d.path.slice(1), t);
      z += d.rise * t;
    }
    if (d.dances && p >= 1) z += Math.max(0, Math.sin(clock * 5 + d.phase)) * 0.25;
    const [px, py] = project(scene.floor, x, y, FLOOR_TOP + z);
    const fadeIn = d.colour === DEEP_BLUE_DOT ? clamp01((p - 0.3) / 0.15) : clamp01(p / 0.15);
    if (fadeIn <= 0) continue;
    if (fadeIn >= 1) {
      const path = settled[d.colour];
      path.moveTo(px + r, py - r);
      path.arc(px, py - r, r, 0, Math.PI * 2);
      continue;
    }
    ctx.globalAlpha = crowd.opacity * fadeIn;
    ctx.beginPath();
    ctx.arc(px, py - r, r, 0, Math.PI * 2);
    ctx.fillStyle = colours.crowd[d.colour];
    ctx.fill();
  }
  ctx.globalAlpha = crowd.opacity;
  settled.forEach((path, i) => {
    ctx.fillStyle = colours.crowd[i];
    ctx.fill(path);
  });
  ctx.globalAlpha = 1;
}
