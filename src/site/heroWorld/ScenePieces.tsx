import { floorUnit, FLOOR_TOP, project, type Piece, type Plane, type Prop, type Scene, type Shape, type Tone } from "./scene";
import { MaterialDefs, materialId, type MaterialUse } from "./materials";

/*
 * A scene's pieces in isometric SVG. Each piece has two layers the timeline drives:
 * - `.hw-wire`: blueprint lines (fine mist strokes, no fill) that draw in as the swarm works;
 * - `.hw-solid`: the finished piece: its volumes with three face tones for soft light, a material on a top face
 *   where the scene gives one (materials.tsx), then its props, which only the solid shows (Hero 2.0).
 */

type Projector = (x: number, y: number, z?: number) => [number, number];
type Corner = [number, number, number];

const pts = (p: Projector, ...corners: Corner[]) => corners.map(([x, y, z]) => p(x, y, z).map((n) => n.toFixed(1)).join(",")).join(" ");

type Box = Extract<Shape, { kind: "box" }>;
type Drum = Extract<Shape, { kind: "drum" }>;

/** The three faces you can see of a box: the top, the right (x1) side and the front (y1) side. */
function boxFaces(p: Projector, s: Box) {
  const { x0, x1, y0, y1, z1 } = s;
  const z0 = s.z0 ?? 0;
  return {
    right: pts(p, [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0]),
    front: pts(p, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]),
    top: pts(p, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]),
  };
}

/** An upright cylinder: its front (sides and lower rim) and its top ellipse. */
function drumFaces(p: Projector, unit: number, s: Drum) {
  const rx = Math.SQRT2 * s.r * unit;
  const ry = rx / 2;
  const z0 = s.z0 ?? 0;
  const [cx, top] = p(s.x, s.y, z0 + s.h);
  const bottom = p(s.x, s.y, z0)[1];
  return {
    front: `M${(cx - rx).toFixed(1)},${top.toFixed(1)} V${bottom.toFixed(1)} A${rx.toFixed(1)},${ry.toFixed(1)} 0 0 0 ${(cx + rx).toFixed(1)},${bottom.toFixed(1)} V${top.toFixed(1)}`,
    top: { cx, cy: top, rx, ry },
  };
}

/** Where a shape's material starts: its top face's back corner, at its top. */
function materialUse(s: Shape): MaterialUse | undefined {
  if (!s.material) return undefined;
  return s.kind === "box"
    ? { material: s.material, x: s.x0, y: s.y0, z: s.z1 }
    : { material: s.material, x: s.x - s.r, y: s.y - s.r, z: (s.z0 ?? 0) + s.h };
}

/** Every material the scene's shapes and props use. */
function sceneMaterials(scene: Scene): MaterialUse[] {
  return scene.pieces.flatMap((piece) =>
    [...piece.shapes, ...(piece.props ?? [])].flatMap((s) => (s.kind === "box" || s.kind === "drum" ? (materialUse(s) ?? []) : [])),
  );
}

/** What every solid needs to draw itself: the scene's projection, its metre, and the scene's place in the loop (for pattern ids). */
type Drawing = { p: Projector; unit: number; sceneIndex: number };

function ShapeWire({ shape, p, unit }: { shape: Shape; p: Projector; unit: number }) {
  if (shape.kind === "box") {
    const f = boxFaces(p, shape);
    return (
      <>
        <polygon points={f.right} pathLength={1} />
        <polygon points={f.front} pathLength={1} />
        <polygon points={f.top} pathLength={1} />
      </>
    );
  }
  const f = drumFaces(p, unit, shape);
  return (
    <>
      <path d={f.front} pathLength={1} />
      <ellipse cx={f.top.cx} cy={f.top.cy} rx={f.top.rx} ry={f.top.ry} pathLength={1} />
    </>
  );
}

const toneClass = (tone?: Tone) => `hw-volume hw-tone-${tone ?? "white"}`;

function ShapeSolid({ shape, ctx }: { shape: Shape; ctx: Drawing }) {
  const { p, unit, sceneIndex } = ctx;
  const use = materialUse(shape);
  const material = use ? { fill: `url(#${materialId(sceneIndex, use)})` } : undefined;
  if (shape.kind === "box") {
    const f = boxFaces(p, shape);
    return (
      <g className={toneClass(shape.tone)}>
        <polygon className="hw-face-right" points={f.right} />
        <polygon className="hw-face-front" points={f.front} />
        <polygon className="hw-face-top" points={f.top} style={material} />
      </g>
    );
  }
  const f = drumFaces(p, unit, shape);
  return (
    <g className={toneClass(shape.tone)}>
      <path className="hw-face-front" d={`${f.front} Z`} />
      <ellipse className="hw-face-top" cx={f.top.cx} cy={f.top.cy} rx={f.top.rx} ry={f.top.ry} style={material} />
    </g>
  );
}

type PanelProp = Extract<Prop, { kind: "board" | "banner" | "windows" | "screen" }>;

/** A point on an upright panel: `a` metres along it, at height `z`. */
const onPanel = (panel: Plane, a: number, z: number): Corner => (panel.plane === "x" ? [panel.at, a, z] : [a, panel.at, z]);

/** A rectangle on a panel, from `a0` to `a1` along it and `z0` to `z1` up it. */
const panelRect = (p: Projector, panel: Plane, a0: number, a1: number, z0: number, z1: number) =>
  pts(p, onPanel(panel, a0, z1), onPanel(panel, a1, z1), onPanel(panel, a1, z0), onPanel(panel, a0, z0));

/** The face class a panel takes: a panel facing +x lies like a box's right side, one facing +y like its front. */
const panelFace = (panel: Plane) => (panel.plane === "x" ? "hw-face-right" : "hw-face-front");

/** A line of text on a panel, as a rounded stroke. */
function PanelLine({ p, panel, a0, a1, z, className }: { p: Projector; panel: PanelProp; a0: number; a1: number; z: number; className: string }) {
  const [x1, y1] = p(...onPanel(panel, a0, z));
  const [x2, y2] = p(...onPanel(panel, a1, z));
  return <line className={className} x1={x1} y1={y1} x2={x2} y2={y2} />;
}

function Awning({ prop, p }: { prop: Extract<Prop, { kind: "awning" }>; p: Projector }) {
  const { from, to, z, out, drop, stripes, tones } = prop;
  const low = z - drop;
  const valance = 0.3;
  const outer = { plane: prop.plane, at: prop.at + out };
  const band = (to - from) / stripes;
  return (
    <g className="hw-awning">
      {Array.from({ length: stripes }, (_, i) => {
        const [a0, a1] = [from + i * band, from + (i + 1) * band];
        return (
          <g key={i} className={toneClass(tones[i % 2])}>
            <polygon className="hw-face-top" points={pts(p, onPanel(prop, a0, z), onPanel(prop, a1, z), onPanel(outer, a1, low), onPanel(outer, a0, low))} />
            <polygon className={panelFace(prop)} points={panelRect(p, outer, a0, a1, low - valance, low)} />
          </g>
        );
      })}
    </g>
  );
}

function Board({ prop, p }: { prop: PanelProp; p: Projector }) {
  const { from, to, z0, z1 } = prop;
  const [w, h] = [to - from, z1 - z0];
  // The title, then two lines of text: each at a height up the board and a length across it.
  const lines = [
    { up: 0.72, across: 0.55 },
    { up: 0.5, across: 0.85 },
    { up: 0.3, across: 0.7 },
  ].map((l) => ({ z: z0 + h * l.up, a1: from + w * l.across }));
  return (
    <g className="hw-board">
      <polygon className="hw-board-face" points={panelRect(p, prop, from, to, z0, z1)} />
      {lines.map((l, i) => (
        <PanelLine key={i} p={p} panel={prop} a0={from + w * 0.12} a1={l.a1} z={l.z} className={i === 0 ? "hw-board-title" : "hw-board-text"} />
      ))}
    </g>
  );
}

/** An LED screen: a lit panel (its gradient is in `ScenePieces`'s defs) with a title block and a wide picture block. */
function Screen({ prop, p, sceneIndex }: { prop: Extract<Prop, { kind: "screen" }>; p: Projector; sceneIndex: number }) {
  const { from, to, z0, z1 } = prop;
  const [w, h] = [to - from, z1 - z0];
  return (
    <g className="hw-screen">
      <polygon className="hw-screen-face" points={panelRect(p, prop, from, to, z0, z1)} style={{ fill: `url(#${screenGlowId(sceneIndex)})` }} />
      <polygon className="hw-screen-block" points={panelRect(p, prop, from + w * 0.1, from + w * 0.42, z0 + h * 0.62, z0 + h * 0.78)} />
      <polygon className="hw-screen-block" points={panelRect(p, prop, from + w * 0.1, from + w * 0.3, z0 + h * 0.44, z0 + h * 0.52)} />
    </g>
  );
}

function Banner({ prop, p }: { prop: Extract<Prop, { kind: "banner" }>; p: Projector }) {
  const { from, to, z0, z1 } = prop;
  const h = z1 - z0;
  return (
    <g className={toneClass(prop.tone)}>
      <polygon className="hw-face-top" points={panelRect(p, prop, from, to, z0, z1)} />
      <polygon className="hw-banner-stripe" points={panelRect(p, prop, from, to, z0 + h * 0.42, z0 + h * 0.58)} />
    </g>
  );
}

function Windows({ prop, p }: { prop: Extract<Prop, { kind: "windows" }>; p: Projector }) {
  const step = (prop.to - prop.from) / prop.count;
  return (
    <g className="hw-windows">
      {Array.from({ length: prop.count }, (_, i) => (
        <polygon key={i} points={panelRect(p, prop, prop.from + i * step + step * 0.2, prop.from + (i + 1) * step - step * 0.2, prop.z0, prop.z1)} />
      ))}
    </g>
  );
}

/** A sunshade: a pole, then a shallow striped cone of eight panels, the far ones first. */
function Parasol({ prop, p }: { prop: Extract<Prop, { kind: "parasol" }>; p: Projector }) {
  const { x, y, r, z, tones } = prop;
  const rim = z - 0.45;
  const n = 8;
  const corner = (i: number): Corner => {
    const a = (i / n) * Math.PI * 2;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r, rim];
  };
  const panels = Array.from({ length: n }, (_, i) => i).sort((a, b) => {
    const depth = (i: number) => Math.cos(((i + 0.5) / n) * Math.PI * 2) + Math.sin(((i + 0.5) / n) * Math.PI * 2);
    return depth(a) - depth(b);
  });
  const [px, py] = p(x, y, FLOOR_TOP);
  const [, top] = p(x, y, z);
  return (
    <g className="hw-parasol">
      <line className="hw-pole" x1={px} y1={py} x2={px} y2={top} />
      {panels.map((i) => (
        <g key={i} className={toneClass(tones[i % 2])}>
          <polygon className="hw-face-top" points={pts(p, [x, y, z], corner(i), corner(i + 1))} />
        </g>
      ))}
    </g>
  );
}

function Tree({ prop, p, unit }: { prop: Extract<Prop, { kind: "tree" }>; p: Projector; unit: number }) {
  const [bx, by] = p(prop.x, prop.y, FLOOR_TOP);
  const [cx, cy] = p(prop.x, prop.y, prop.h + prop.r * 0.6);
  const r = prop.r * unit * 1.25;
  return (
    <g className="hw-tree">
      <ellipse className="hw-tree-shade" cx={bx} cy={by} rx={r * 0.9} ry={r * 0.45} />
      <line className="hw-trunk" x1={bx} y1={by} x2={cx} y2={cy} />
      <circle className="hw-crown" cx={cx} cy={cy} r={r} />
      <circle className="hw-crown-light" cx={cx - r * 0.3} cy={cy - r * 0.32} r={r * 0.55} />
    </g>
  );
}

function Flag({ prop, p }: { prop: Extract<Prop, { kind: "flag" }>; p: Projector }) {
  const { x, y, h } = prop;
  const [bx, by] = p(x, y, FLOOR_TOP);
  const [, ty] = p(x, y, h);
  return (
    <g className="hw-flag">
      <line className="hw-pole" x1={bx} y1={by} x2={bx} y2={ty} />
      <g className={toneClass(prop.tone)}>
        <polygon className="hw-face-front" points={pts(p, [x, y, h], [x + 1.8, y, h - 0.15], [x + 1.8, y, h - 1.05], [x, y, h - 0.9])} />
      </g>
    </g>
  );
}

/** A cluster of flowers: a few round blooms about a point, each in one of the tones, darker ones behind. */
function Bloom({ prop, p, unit }: { prop: Extract<Prop, { kind: "bloom" }>; p: Projector; unit: number }) {
  const [cx, cy] = p(prop.x, prop.y, prop.z);
  const r = prop.r * unit;
  // Five blooms: two behind, two either side, one in front and lower.
  const spots = [
    [-0.45, -0.35, 0.5],
    [0.4, -0.4, 0.48],
    [-0.6, 0.1, 0.46],
    [0.55, 0.12, 0.46],
    [0, 0.2, 0.55],
  ];
  return (
    <g className="hw-bloom">
      {spots.map(([dx, dy, size], i) => (
        <circle key={i} className={`hw-bloom-${prop.tones[i % prop.tones.length]}`} cx={cx + dx * r} cy={cy + dy * r} r={size * r} />
      ))}
    </g>
  );
}

/** A string of lights: a thin wire hanging between its two ends, bulbs along it with a soft glow. */
function StringLights({ prop, p, unit }: { prop: Extract<Prop, { kind: "string" }>; p: Projector; unit: number }) {
  const { from, to, sag, bulbs } = prop;
  const at = (t: number) => p(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, from[2] + (to[2] - from[2]) * t - sag * 4 * t * (1 - t));
  const wire = Array.from({ length: 13 }, (_, i) => at(i / 12).map((n) => n.toFixed(1)).join(",")).join(" ");
  // Bulbs are a fixed share of a metre, but never under half an SVG unit, so a big floor's still read.
  const r = Math.max(0.09 * unit, 0.6);
  const lamps = Array.from({ length: bulbs }, (_, i) => at((i + 0.5) / bulbs));
  return (
    <g className="hw-string">
      <polyline className="hw-string-wire" points={wire} />
      {lamps.map(([x, y], i) => (
        <circle key={`g${i}`} className="hw-bulb-glow" cx={x} cy={y} r={r * 2.6} />
      ))}
      {lamps.map(([x, y], i) => (
        <circle key={i} className="hw-bulb" cx={x} cy={y} r={r} />
      ))}
    </g>
  );
}

function PropSolid({ prop, ctx }: { prop: Prop; ctx: Drawing }) {
  const { p, unit } = ctx;
  switch (prop.kind) {
    case "box":
    case "drum":
      return <ShapeSolid shape={prop} ctx={ctx} />;
    case "awning":
      return <Awning prop={prop} p={p} />;
    case "board":
      return <Board prop={prop} p={p} />;
    case "screen":
      return <Screen prop={prop} p={p} sceneIndex={ctx.sceneIndex} />;
    case "banner":
      return <Banner prop={prop} p={p} />;
    case "windows":
      return <Windows prop={prop} p={p} />;
    case "parasol":
      return <Parasol prop={prop} p={p} />;
    case "tree":
      return <Tree prop={prop} p={p} unit={unit} />;
    case "flag":
      return <Flag prop={prop} p={p} />;
    case "bloom":
      return <Bloom prop={prop} p={p} unit={unit} />;
    case "string":
      return <StringLights prop={prop} p={p} unit={unit} />;
  }
}

function PieceLayers({ piece, ctx }: { piece: Piece; ctx: Drawing }) {
  return (
    <g className="hw-piece" data-piece={piece.name}>
      <g className="hw-solid">
        {piece.shapes.map((shape, i) => (
          <ShapeSolid key={i} shape={shape} ctx={ctx} />
        ))}
        {piece.props?.map((prop, i) => (
          <PropSolid key={`p${i}`} prop={prop} ctx={ctx} />
        ))}
      </g>
      <g className="hw-wire">
        {piece.shapes.map((shape, i) => (
          <ShapeWire key={i} shape={shape} p={ctx.p} unit={ctx.unit} />
        ))}
      </g>
    </g>
  );
}

/** The LED screen's gradient id in the scene at `sceneIndex` (ids are page-wide, as the materials'). */
const screenGlowId = (sceneIndex: number) => `hw-screen-glow-${sceneIndex}`;

/** The LED screen's light, defined with the scene that has one: world blue at the top fading into pink below. */
function ScreenGlow({ sceneIndex }: { sceneIndex: number }) {
  return (
    <defs>
      <linearGradient id={screenGlowId(sceneIndex)} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: "var(--world-blue)" }} />
        <stop offset="1" style={{ stopColor: "var(--pink)" }} />
      </linearGradient>
    </defs>
  );
}

export function ScenePieces({ scene, index }: { scene: Scene; index: number }) {
  const p: Projector = (x, y, z) => project(scene.floor, x, y, z);
  const unit = floorUnit(scene.floor);
  const ctx: Drawing = { p, unit, sceneIndex: index };
  return (
    <g className="hw-scene" data-scene={index}>
      <MaterialDefs sceneIndex={index} floor={scene.floor} uses={sceneMaterials(scene)} />
      {scene.pieces.some((piece) => piece.props?.some((prop) => prop.kind === "screen")) && <ScreenGlow sceneIndex={index} />}
      {scene.pieces.map((piece) => (
        <PieceLayers key={piece.name} piece={piece} ctx={ctx} />
      ))}
    </g>
  );
}
