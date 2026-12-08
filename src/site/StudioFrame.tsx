import type { CSSProperties, ReactNode } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Layers,
  MessageSquare,
  Moon,
  Ruler,
  Share2,
  Sun,
  Sunset,
} from "lucide-react";
import { VisualCard, useReveal } from "./blocks";
import studioRender from "../assets/site/studio-render.webp";

/*
 * "See the party before you pay for it" (Home, ticket 51): an idealised 2035 3D Studio, coded for the Site
 * only (not the Demo's Studio). A Studio frame (toolbar, layers, feasibility checks) around a photoreal
 * render of the venue, with the overlays on top: measurements, a circuit's amps, sound coverage,
 * crowd flow to the exits and a supplier's comment.
 *
 * The venue is one layer and the overlays another. Overlays are anchored in the venue's metres and drawn
 * through the view's projection. Home's Studio shows a photoreal render (ticket 56) with a perspective
 * projection calibrated on the picture (RENDER below). `iso()`, `Box` and `Drum` stay for How it works' Run map
 * and the For agents twin, which wear Hero 2.0's materials (ticket 74). To move an overlay, move its anchor in
 * RENDER_OVERLAY, never the picture.
 */

/** Metres to drawing units, and the isometric projection (x to the lower right, y to the lower left, z up). */
const S = 20;
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

export function iso(x: number, y: number, z = 0): [number, number] {
  return [(x - y) * COS * S, (x + y) * SIN * S - z * S];
}

/** A circle of radius r on the floor projects to an ellipse with these semi-axes. */
const isoRadius = (r: number) => ({ rx: Math.SQRT2 * COS * r * S, ry: Math.SQRT2 * SIN * r * S });

const pts = (...points: [number, number, number][]) =>
  points.map(([x, y, z]) => iso(x, y, z).map((n) => n.toFixed(1)).join(",")).join(" ");

/** A view's frame: the stage keeps its aspect ratio, so overlay tags can sit at percentages. */
type Frame = { x: number; y: number; width: number; height: number };
type Projection = (x: number, y: number, z?: number) => [number, number];

const VIEW: Frame = { x: -350, y: -110, width: 840, height: 580 };
export const VIEW_BOX = `${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`;

/** Where a point lands on a view's stage, in percent: for the HTML tags over the picture. */
function place(frame: Frame, project: Projection, x: number, y: number, z = 0): CSSProperties {
  const [px, py] = project(x, y, z);
  return { left: `${((px - frame.x) / frame.width) * 100}%`, top: `${((py - frame.y) / frame.height) * 100}%` };
}

/** Where a point in the massing model lands on its stage (How it works uses it too). */
export function at(x: number, y: number, z = 0): CSSProperties {
  return place(VIEW, iso, x, y, z);
}

type Point = [number, number, number?];

/** A measurement line; its label sits `labelAt` of the way along. `open`: the far end runs out of the frame. */
type Measure = { from: Point; to: Point; label: string; labelAt: number; open?: boolean };

/** Everything placed over a venue, in the venue's metres (x across, y deep, z up). */
type Overlay = {
  /** The floor, for clipping the sound contours. */
  floor: [number, number][];
  circuit: { anchor: Point; tag: Point };
  comment: { anchor: Point; text: string };
  sound: { centre: [number, number]; radii: number[] };
  flows: [number, number][][];
  exits: { label: string; at: Point; end?: boolean }[];
  measures: Measure[];
};

type Light = "Day" | "Sunset" | "Night";

/** A venue picture with the projection that places the overlays on it. */
type StudioView = { frame: Frame; project: Projection; overlay: Overlay; light: Light; venue: ReactNode; label: string };

/*
 * The render (src/assets/site/studio-render.webp): the glass-roofed hall seen from a raised point near the
 * front, one-point perspective. Calibrated on the picture in a frame 840 units wide: the vanishing point,
 * the back wall's 26 m between the side walls, and round tables about 2 m across. y is measured from the
 * back wall (the big glass doors) towards the camera; the bar is on the left wall, the DJ on the right.
 */
const CAMERA = { x: 12.44, height: 4.26, toBackWall: 17.33, focal: 260.9, vanish: [412.2, 208.4] as const };
const RENDER_FRAME: Frame = { x: 0, y: 0, width: 840, height: 468.8 };

function perspective(x: number, y: number, z = 0): [number, number] {
  const depth = CAMERA.toBackWall - y;
  return [
    CAMERA.vanish[0] + (CAMERA.focal * (x - CAMERA.x)) / depth,
    CAMERA.vanish[1] + (CAMERA.focal * (CAMERA.height - z)) / depth,
  ];
}

const RENDER_OVERLAY: Overlay = {
  floor: [
    [0, 0],
    [26, 0],
    [26, 15],
    [0, 15],
  ],
  circuit: { anchor: [24, 7.9, 2.4], tag: [21, 3, 6.2] },
  comment: { anchor: [2.5, 8.1, 1.1], text: "Moving the bar 1 m back, so the queue clears Exit 2." },
  sound: { centre: [13, 4.7], radii: [8, 6, 4, 2.4] },
  flows: [
    [
      [13, 7.6],
      [13, 4.6],
      [13, 0.4],
    ],
    [
      [8.4, 6.6],
      [4.6, 3.6],
      [0.6, 1.6],
    ],
    [
      [17.8, 6.8],
      [21.5, 9.4],
      [25.4, 8.9],
    ],
  ],
  exits: [
    { label: "Exit 1", at: [13, -0.6, 1.2] },
    { label: "Exit 2", at: [-0.4, 1.4, 1.2] },
    { label: "Exit 3", at: [25.9, 8.6, 2.2], end: true },
  ],
  measures: [
    { from: [0, 0, 3.4], to: [26, 0, 3.4], label: "26.0 m", labelAt: 0.22 },
    { from: [25.4, 0], to: [25.4, 13.6], label: "18.4 m", labelAt: 0.12, open: true },
  ],
};

const RENDER: StudioView = {
  frame: RENDER_FRAME,
  project: perspective,
  overlay: RENDER_OVERLAY,
  light: "Sunset",
  venue: <img src={studioRender} alt="" loading="lazy" decoding="async" />,
  label:
    "The 3D Studio on Ana's 15 anos at Casa Amendoeira: a photoreal render of the glass-roofed hall set for the party at blue hour, with the bar, the dance floor, the DJ, round tables and string lights. Over it, the room's measurements (26.0 by 18.4 m), the stage on a 40 A circuit using 31 A, sound coverage over the dance floor, crowd flow arrows to three exits and a comment from the bar supplier. Every feasibility check passes: power, exits, capacity, floor load and noise at the neighbours.",
};

const LAYERS: { group: string; items: { name: string; on: boolean }[] }[] = [
  {
    group: "Experience",
    items: [
      { name: "Stage and DJ", on: true },
      { name: "Dance floor", on: true },
      { name: "Tables and bar", on: true },
    ],
  },
  {
    group: "Infrastructure",
    items: [
      { name: "Power", on: true },
      { name: "Sound coverage", on: true },
      { name: "Crowd flow", on: true },
      { name: "Structure", on: false },
    ],
  },
];

const CHECKS = [
  { name: "Power", value: "31 of 40 A on the stage circuit" },
  { name: "Exits", value: "3 exits, all clear" },
  { name: "Capacity", value: "250 of 320" },
  { name: "Floor load", value: "4.1 of 5 kN/m² on the dance floor" },
  { name: "Neighbours", value: "48 dB at the gate at 23:00, limit 55" },
];

/** The Studio frame on Home, over the photoreal render. */
export function StudioVisual() {
  const ref = useReveal<HTMLElement>();
  const view = RENDER;
  return (
    <VisualCard className="site-studio-visual" ref={ref}>
      <div role="img" aria-label={view.label}>
        <div className="site-studio-app" aria-hidden="true">
          <StudioToolbar light={view.light} />
          <div className="site-studio-body">
            <StudioLayers />
            <div className="site-studio-stage" style={{ aspectRatio: `${view.frame.width} / ${view.frame.height}` }}>
              <div className="site-studio-venue">{view.venue}</div>
              <StudioOverlay view={view} />
              <StudioTags view={view} />
            </div>
            <StudioChecks />
          </div>
        </div>
      </div>
    </VisualCard>
  );
}

const LIGHTS: { name: Light; icon: ReactNode }[] = [
  { name: "Day", icon: <Sun size={14} /> },
  { name: "Sunset", icon: <Sunset size={14} /> },
  { name: "Night", icon: <Moon size={14} /> },
];

function StudioToolbar({ light }: { light: Light }) {
  return (
    <div className="site-studio-toolbar">
      <p className="site-studio-title">
        <strong>Ana's 15 anos</strong>
        <span>Casa Amendoeira, Barra · Sat 21 Apr, 20:00 to 03:00</span>
      </p>
      <span className="site-studio-group">
        <span className="site-studio-tool is-on">Overview</span>
        <span className="site-studio-tool">Entrance</span>
        <span className="site-studio-tool">Dance floor</span>
      </span>
      <span className="site-studio-group">
        {LIGHTS.map((l) => (
          <span key={l.name} className={l.name === light ? "site-studio-tool is-on" : "site-studio-tool"}>
            {l.icon}
            {l.name}
          </span>
        ))}
      </span>
      <span className="site-studio-group">
        <span className="site-studio-tool site-studio-tool-icon">
          <Ruler size={14} />
        </span>
        <span className="site-studio-tool site-studio-tool-icon">
          <MessageSquare size={14} />
        </span>
        <span className="site-studio-tool site-studio-tool-main">
          <Share2 size={14} />
          Share with suppliers
        </span>
      </span>
    </div>
  );
}

function StudioLayers() {
  return (
    <div className="site-studio-panel site-studio-layers">
      <p className="site-studio-panel-head">
        <Layers size={14} />
        Layers
      </p>
      {LAYERS.map((group) => (
        <div key={group.group} className="site-studio-layer-group">
          <p className="site-studio-layer-name">{group.group}</p>
          <ul>
            {group.items.map((item) => (
              <li key={item.name} className={item.on ? "is-on" : undefined}>
                {item.on ? <Eye size={13} /> : <EyeOff size={13} />}
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function StudioChecks() {
  return (
    <div className="site-studio-panel site-studio-checks">
      <p className="site-studio-panel-head">Feasibility</p>
      <ul>
        {CHECKS.map((check, i) => (
          <li key={check.name} style={{ "--i": i } as CSSProperties}>
            <CheckCircle2 size={15} />
            <span>
              <strong>{check.name}</strong>
              {check.value}
            </span>
          </li>
        ))}
      </ul>
      <p className="site-studio-checks-all">All checks pass. Ready to sign.</p>
    </div>
  );
}

/* --- Isometric pieces for the Site's coded drawings (How it works' Run map, the For agents twin) --- */

/** A face's colour: the Site's palette plus Hero 2.0's (home.css `.tone-*`, critique F7). */
type Tone = "white" | "deep" | "slate" | "concrete" | "tree" | "red" | "area";

/** A box; `top` lays a material (isoMaterials.tsx `isoFill`) on its top face. */
export function Box({ x0, x1, y0, y1, z0 = 0, z1, tone = "white", top }: { x0: number; x1: number; y0: number; y1: number; z0?: number; z1: number; tone?: Tone; top?: string }) {
  return (
    <g className={`iso-box tone-${tone}`}>
      <polygon className="iso-right" points={pts([x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0])} />
      <polygon className="iso-front" points={pts([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0])} />
      <polygon className="iso-top" points={pts([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])} style={top ? { fill: top } : undefined} />
    </g>
  );
}

/** A short upright cylinder: a tree's crown on the Run map. */
export function Drum({ x, y, r, h, z0 = 0, tone = "white" }: { x: number; y: number; r: number; h: number; z0?: number; tone?: Tone }) {
  const { rx, ry } = isoRadius(r);
  const [cx, top] = iso(x, y, z0 + h);
  const bottom = top + h * S;
  return (
    <g className={`iso-box tone-${tone}`}>
      <path className="iso-front" d={`M${cx - rx},${top} V${bottom} A${rx},${ry} 0 0 0 ${cx + rx},${bottom} V${top} Z`} />
      <ellipse className="iso-top" cx={cx} cy={top} rx={rx} ry={ry} />
    </g>
  );
}

/* --- The overlays: drawn over the render through its projection --- */

function StudioOverlay({ view }: { view: StudioView }) {
  const { frame, project, overlay } = view;
  const projectPoint = (p: Point) => project(p[0], p[1], p[2] ?? 0);
  const [cx, cy] = project(...overlay.sound.centre, 0.1);
  const floor = overlay.floor.map(([x, y]) => project(x, y).map((n) => n.toFixed(1)).join(",")).join(" ");
  const [ax, ay] = projectPoint(overlay.circuit.anchor);
  const [tx, ty] = projectPoint(overlay.circuit.tag);
  // A circle on the floor, traced through the projection (an ellipse in iso, foreshortened in perspective).
  const contour = (r: number) =>
    Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2;
      return project(overlay.sound.centre[0] + r * Math.cos(a), overlay.sound.centre[1] + r * Math.sin(a), 0.1)
        .map((n) => n.toFixed(1))
        .join(",");
    }).join(" ");
  return (
    <svg className="site-studio-overlay" viewBox={`${frame.x} ${frame.y} ${frame.width} ${frame.height}`}>
      <defs>
        <clipPath id="site-studio-floor">
          <polygon points={floor} />
        </clipPath>
        <marker id="site-studio-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 Z" className="site-studio-arrowhead" />
        </marker>
      </defs>

      {/* Sound coverage: stepped contours round the dance floor, loudest in the middle. */}
      <g className="site-studio-sound" clipPath="url(#site-studio-floor)" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        {overlay.sound.radii.map((r, i) => (
          <polygon key={r} className={`site-studio-sound-${i}`} points={contour(r)} />
        ))}
      </g>

      {/* Crowd flow to the three exits. */}
      <g className="site-studio-flows">
        {overlay.flows.map((flow, i) => (
          <polyline
            key={i}
            pathLength={1}
            style={{ "--i": i } as CSSProperties}
            points={flow.map(([x, y]) => project(x, y, 0.1).join(",")).join(" ")}
            markerEnd="url(#site-studio-arrow)"
          />
        ))}
      </g>

      {/* Measurements, with a tick at each end that is in the frame. */}
      <g className="site-studio-measures">
        {overlay.measures.map((m) => {
          const [x1, y1] = projectPoint(m.from);
          const [x2, y2] = projectPoint(m.to);
          return <line key={m.label} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
        {overlay.measures.flatMap((m) =>
          (m.open ? [m.from] : [m.from, m.to]).map((p) => {
            const [px, py] = projectPoint(p);
            return <line key={`${m.label}-${p.join()}`} x1={px} y1={py - 7} x2={px} y2={py + 7} />;
          }),
        )}
      </g>

      {/* The circuit tag's leader from the stage speaker. */}
      <g className="site-studio-leader">
        <circle cx={ax} cy={ay} r={4} />
        <line x1={ax} y1={ay} x2={tx} y2={ty} />
      </g>
    </svg>
  );
}

function StudioTags({ view }: { view: StudioView }) {
  const { measures, circuit, comment, exits } = view.overlay;
  const tagAt = (p: Point) => place(view.frame, view.project, p[0], p[1], p[2] ?? 0);
  const along = (m: Measure): CSSProperties => {
    const mix = (i: number) => (m.from[i] ?? 0) + ((m.to[i] ?? 0) - (m.from[i] ?? 0)) * m.labelAt;
    return tagAt([mix(0), mix(1), mix(2)]);
  };
  return (
    <div className="site-studio-tags">
      {measures.map((m) => (
        <span key={m.label} className="site-studio-tag site-studio-tag-measure" style={along(m)}>
          {m.label}
        </span>
      ))}

      <span className="site-studio-tag site-studio-tag-circuit" style={tagAt(circuit.tag)}>
        <strong>40 A circuit, 31 A used</strong>
        <span className="site-studio-meter">
          <span style={{ "--share": 31 / 40 } as CSSProperties} />
        </span>
      </span>

      {exits.map((exit) => (
        <span key={exit.label} className={`site-studio-tag site-studio-tag-exit${exit.end ? " is-end" : ""}`} style={tagAt(exit.at)}>
          {exit.label}
        </span>
      ))}

      <span className="site-studio-legend">
        <strong>Sound coverage</strong>
        <span className="site-studio-legend-scale">
          <span className="site-studio-sound-0" />
          <span className="site-studio-sound-1" />
          <span className="site-studio-sound-2" />
          <span className="site-studio-sound-3" />
        </span>
        <span className="site-studio-legend-ends">
          <span>82</span>
          <span>100 dB</span>
        </span>
        <strong className="site-studio-legend-flow">Crowd flow</strong>
        <span>Room clear in 3 min 40 s</span>
      </span>

      <span className="site-studio-comment" style={tagAt(comment.anchor)}>
        <span className="site-studio-comment-pin">BS</span>
        <span className="site-studio-comment-text">
          <strong>Balcão Sereno, bar</strong>
          {comment.text}
        </span>
      </span>
    </div>
  );
}
