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

/*
 * "See the party before you pay for it" (Home, ticket 51): an idealised 2035 3D Studio, coded for the Site
 * only (not the Demo's Studio). A Studio frame (toolbar, layers, feasibility checks) around a venue drawn as
 * an isometric massing model, with the overlays on top: measurements, a circuit's amps, sound coverage,
 * crowd flow to the exits and a supplier's comment.
 *
 * The venue is one layer and the overlays another. Overlays are anchored in the venue's metres and placed
 * with `iso()`, so ticket 56 can pass a photoreal render as `venue` (framed to the same view) and keep the
 * overlays; if the render's framing differs, move the anchors in OVERLAY, not the drawing.
 */

/** Metres to drawing units, and the isometric projection (x to the lower right, y to the lower left, z up). */
const S = 20;
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

function iso(x: number, y: number, z = 0): [number, number] {
  return [(x - y) * COS * S, (x + y) * SIN * S - z * S];
}

/** A circle of radius r on the floor projects to an ellipse with these semi-axes. */
const isoRadius = (r: number) => ({ rx: Math.SQRT2 * COS * r * S, ry: Math.SQRT2 * SIN * r * S });

const pts = (...points: [number, number, number][]) =>
  points.map(([x, y, z]) => iso(x, y, z).map((n) => n.toFixed(1)).join(",")).join(" ");

/** The drawing's frame: the stage keeps this aspect ratio, so overlay tags can sit at percentages. */
const VIEW = { x: -350, y: -110, width: 840, height: 580 };
export const VIEW_BOX = `${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`;

/** Where a point in the venue lands on the stage, in percent: for the HTML tags over the drawing (How it works uses it too). */
export function at(x: number, y: number, z = 0): CSSProperties {
  const [px, py] = iso(x, y, z);
  return { left: `${((px - VIEW.x) / VIEW.width) * 100}%`, top: `${((py - VIEW.y) / VIEW.height) * 100}%` };
}

/** The room: 26 by 18.4 m, walls on the two far sides, an exit in the left wall, the front open to the view. */
const ROOM = { width: 26, depth: 18.4 };
const DANCE = { x0: 8.5, x1: 17.5, y0: 2.4, y1: 9.2 };
const DANCE_CENTRE: [number, number] = [(DANCE.x0 + DANCE.x1) / 2, (DANCE.y0 + DANCE.y1) / 2];

const TABLES: [number, number][] = [
  [4.6, 4.8],
  [4.6, 8.2],
  [21.4, 4.8],
  [21.4, 8.2],
  [4.6, 11.8],
  [8.6, 12.2],
  [12.8, 12.2],
  [17, 12.2],
  [21.4, 11.8],
  [6.6, 15.4],
  [10.8, 15.6],
  [15, 15.6],
  [19.2, 15.4],
];

/** A measurement line on the floor; its label sits `labelAt` of the way along (clear of the exit tags). */
type Measure = { from: [number, number]; to: [number, number]; label: string; labelAt: number };

/** Everything placed over the venue, in the venue's metres (see the note at the top). */
const OVERLAY = {
  circuit: { anchor: [16.1, 0.9, 2.2] as const, tag: [10, -6, 5.5] as const },
  comment: { anchor: [23.7, 7.4, 1.1] as const },
  sound: [9, 6.5, 4.5, 2.6],
  flows: [
    [
      [13, 10],
      [13, 14],
      [13, 20.2],
    ],
    [
      [8, 9.8],
      [2.6, 12.6],
      [-1.8, 14.2],
    ],
    [
      [18, 9.8],
      [24, 12.4],
      [28.2, 14],
    ],
  ] as [number, number][][],
  exits: [
    { label: "Exit 1", at: [13, 22] },
    { label: "Exit 2", at: [-1.4, 11.4] },
    { label: "Exit 3", at: [29.4, 14] },
  ] as { label: string; at: [number, number] }[],
  measures: {
    depth: { from: [27.2, 0], to: [27.2, ROOM.depth], label: "18.4 m", labelAt: 0.5 },
    width: { from: [0, 19.6], to: [ROOM.width, 19.6], label: "26.0 m", labelAt: 0.25 },
  } as Record<"depth" | "width", Measure>,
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

export function StudioVisual({ venue = <MassingVenue /> }: { venue?: ReactNode }) {
  const ref = useReveal<HTMLElement>();
  return (
    <VisualCard className="site-studio-visual" ref={ref}>
      <div
        role="img"
        aria-label="The 3D Studio on Ana's 15 anos at Salão Maré Alta: the room set for the party with its stage, dance floor, tables and bar. Over it, the room's measurements (26.0 by 18.4 m), the stage on a 40 A circuit using 31 A, sound coverage over the dance floor, crowd flow arrows to three exits and a comment from the bar supplier. Every feasibility check passes: power, exits, capacity, floor load and noise at the neighbours."
      >
        <div className="site-studio-app" aria-hidden="true">
          <StudioToolbar />
          <div className="site-studio-body">
            <StudioLayers />
            <div className="site-studio-stage">
              <div className="site-studio-venue">{venue}</div>
              <StudioOverlay />
              <StudioTags />
            </div>
            <StudioChecks />
          </div>
        </div>
      </div>
    </VisualCard>
  );
}

function StudioToolbar() {
  return (
    <div className="site-studio-toolbar">
      <p className="site-studio-title">
        <strong>Ana's 15 anos</strong>
        <span>Salão Maré Alta, Barra · Sat 21 Apr, 20:00 to 03:00</span>
      </p>
      <span className="site-studio-group">
        <span className="site-studio-tool is-on">Overview</span>
        <span className="site-studio-tool">Entrance</span>
        <span className="site-studio-tool">Dance floor</span>
      </span>
      <span className="site-studio-group">
        <span className="site-studio-tool is-on">
          <Sun size={14} />
          Day
        </span>
        <span className="site-studio-tool">
          <Sunset size={14} />
          Sunset
        </span>
        <span className="site-studio-tool">
          <Moon size={14} />
          Night
        </span>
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

/* --- The venue: a massing model (paper-white volumes, colour only where it means something) --- */

type Tone = "white" | "floor" | "mist" | "deep" | "night" | "blue" | "pink" | "gold";

export function Box({ x0, x1, y0, y1, z0 = 0, z1, tone = "white" }: { x0: number; x1: number; y0: number; y1: number; z0?: number; z1: number; tone?: Tone }) {
  return (
    <g className={`iso-box tone-${tone}`}>
      <polygon className="iso-right" points={pts([x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0])} />
      <polygon className="iso-front" points={pts([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0])} />
      <polygon className="iso-top" points={pts([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])} />
    </g>
  );
}

/** A round table (or the cake): a short upright cylinder. */
function Drum({ x, y, r, h, z0 = 0, tone = "white" }: { x: number; y: number; r: number; h: number; z0?: number; tone?: Tone }) {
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

export function MassingVenue() {
  const truss = 4.6;
  return (
    <svg viewBox={VIEW_BOX}>
      {/* Ground slab and the two far walls (the left one with Exit 2's doorway). */}
      <Box x0={0} x1={ROOM.width} y0={0} y1={ROOM.depth} z0={-0.4} z1={0} tone="floor" />
      <Box x0={-0.3} x1={0} y0={-0.3} y1={13} z1={3.6} />
      <Box x0={-0.3} x1={0} y0={15.4} y1={ROOM.depth} z1={3.6} />
      <Box x0={0} x1={ROOM.width} y0={-0.3} y1={0} z1={3.6} />

      {/* Dance floor, DJ booth, speakers and the light truss. */}
      <Box {...DANCE} z1={0.08} tone="mist" />
      <Box x0={15.6} x1={16.6} y0={0.4} y1={1.4} z1={2.2} tone="night" />
      <Box x0={9.4} x1={10.4} y0={0.4} y1={1.4} z1={2.2} tone="night" />
      <Box x0={11} x1={15} y0={0.5} y1={1.6} z1={1.1} tone="deep" />
      <Box x0={8.6} x1={8.85} y0={2.5} y1={2.75} z1={truss} />
      <Box x0={17.15} x1={17.4} y0={2.5} y1={2.75} z1={truss} />
      <Box x0={8.6} x1={17.4} y0={2.5} y1={2.75} z0={truss - 0.3} z1={truss} />
      {[10, 11.75, 13.5, 15.25].map((x) => (
        <Box key={x} x0={x - 0.2} x1={x + 0.2} y0={2.45} y1={2.8} z0={truss - 0.75} z1={truss - 0.3} tone="blue" />
      ))}

      {/* Buffet along the left, the cake by the dance floor, the bar along the right. */}
      <Box x0={0.8} x1={1.9} y0={3.5} y1={10.5} z1={0.9} />
      <Drum x={7.2} y={3.4} r={0.7} h={0.8} />
      <Drum x={7.2} y={3.4} r={0.42} h={0.35} z0={0.8} tone="pink" />
      <Drum x={7.2} y={3.4} r={0.26} h={0.3} z0={1.15} tone="gold" />
      <Box x0={24.2} x1={25.3} y0={3} y1={11} z1={1.1} />

      {/* Round tables, nearest the dance floor first, each with a pink centrepiece. */}
      {TABLES.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <Drum x={x} y={y} r={1} h={0.75} />
          <Drum x={x} y={y} r={0.22} h={0.3} z0={0.75} tone="pink" />
        </g>
      ))}
    </svg>
  );
}

/* --- The overlays: drawn over any venue (the massing model now, a render later) --- */

function StudioOverlay() {
  const [cx, cy] = iso(...DANCE_CENTRE, 0.1);
  const floor = pts([0, 0, 0], [ROOM.width, 0, 0], [ROOM.width, ROOM.depth, 0], [0, ROOM.depth, 0]);
  const circuit = OVERLAY.circuit;
  const [ax, ay] = iso(...circuit.anchor);
  const [tx, ty] = iso(...circuit.tag);
  return (
    <svg className="site-studio-overlay" viewBox={VIEW_BOX}>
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
        {OVERLAY.sound.map((r, i) => (
          <ellipse key={r} className={`site-studio-sound-${i}`} cx={cx} cy={cy} {...isoRadius(r)} />
        ))}
      </g>

      {/* Crowd flow to the three exits. */}
      <g className="site-studio-flows">
        {OVERLAY.flows.map((flow, i) => (
          <polyline
            key={i}
            pathLength={1}
            style={{ "--i": i } as CSSProperties}
            points={flow.map(([x, y]) => iso(x, y, 0.1).join(",")).join(" ")}
            markerEnd="url(#site-studio-arrow)"
          />
        ))}
      </g>

      {/* Measurements along the right and front edges. */}
      <g className="site-studio-measures">
        {Object.values(OVERLAY.measures).map((m) => {
          const [x1, y1] = iso(...m.from);
          const [x2, y2] = iso(...m.to);
          return <line key={m.label} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
        {Object.values(OVERLAY.measures).flatMap((m) =>
          [m.from, m.to].map(([x, y]) => {
            const [px, py] = iso(x, y);
            return <line key={`${m.label}-${x}-${y}`} x1={px} y1={py - 7} x2={px} y2={py + 7} />;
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

function StudioTags() {
  const { measures, circuit, comment, exits } = OVERLAY;
  const along = (m: Measure) =>
    at(m.from[0] + (m.to[0] - m.from[0]) * m.labelAt, m.from[1] + (m.to[1] - m.from[1]) * m.labelAt);
  return (
    <div className="site-studio-tags">
      <span className="site-studio-tag site-studio-tag-measure" style={along(measures.depth)}>
        {measures.depth.label}
      </span>
      <span className="site-studio-tag site-studio-tag-measure" style={along(measures.width)}>
        {measures.width.label}
      </span>

      <span className="site-studio-tag site-studio-tag-circuit" style={at(...circuit.tag)}>
        <strong>40 A circuit, 31 A used</strong>
        <span className="site-studio-meter">
          <span style={{ "--share": 31 / 40 } as CSSProperties} />
        </span>
      </span>

      {exits.map((exit) => (
        <span key={exit.label} className="site-studio-tag site-studio-tag-exit" style={at(...exit.at)}>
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

      <span className="site-studio-comment" style={at(...comment.anchor)}>
        <span className="site-studio-comment-pin">BS</span>
        <span className="site-studio-comment-text">
          <strong>Balcão Sereno, bar</strong>
          Moving the bar 1 m back, so the queue clears Exit 3.
        </span>
      </span>
    </div>
  );
}
