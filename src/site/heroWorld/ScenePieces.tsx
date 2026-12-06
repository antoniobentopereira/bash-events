import { floorUnit, project, type Piece, type Scene, type Shape } from "./scene";

/*
 * A scene's pieces in isometric SVG. Each piece has two layers the timeline drives:
 * - `.hw-wire`: blueprint lines (fine mist strokes, no fill) that draw in as the swarm works;
 * - `.hw-solid`: the massing-model volumes (paper-white with three face tones, flat palette accents).
 */

type Projector = (x: number, y: number, z?: number) => [number, number];

const pts = (p: Projector, ...corners: [number, number, number][]) =>
  corners.map(([x, y, z]) => p(x, y, z).map((n) => n.toFixed(1)).join(",")).join(" ");

/** The three faces you can see of a box: the top, the right (x1) side and the front (y1) side. */
function boxFaces(p: Projector, s: Extract<Shape, { kind: "box" }>) {
  const { x0, x1, y0, y1, z1 } = s;
  const z0 = s.z0 ?? 0;
  return {
    right: pts(p, [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0]),
    front: pts(p, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]),
    top: pts(p, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]),
  };
}

/** An upright cylinder: its front (sides and lower rim) and its top ellipse. */
function drumFaces(p: Projector, unit: number, s: Extract<Shape, { kind: "drum" }>) {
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

function ShapeSolid({ shape, p, unit }: { shape: Shape; p: Projector; unit: number }) {
  const tone = `hw-tone-${shape.tone ?? "white"}`;
  if (shape.kind === "box") {
    const f = boxFaces(p, shape);
    return (
      <g className={`hw-volume ${tone}`}>
        <polygon className="hw-face-right" points={f.right} />
        <polygon className="hw-face-front" points={f.front} />
        <polygon className="hw-face-top" points={f.top} />
      </g>
    );
  }
  const f = drumFaces(p, unit, shape);
  return (
    <g className={`hw-volume ${tone}`}>
      <path className="hw-face-front" d={`${f.front} Z`} />
      <ellipse className="hw-face-top" cx={f.top.cx} cy={f.top.cy} rx={f.top.rx} ry={f.top.ry} />
    </g>
  );
}

function PieceLayers({ piece, p, unit }: { piece: Piece; p: Projector; unit: number }) {
  return (
    <g className="hw-piece" data-piece={piece.name}>
      <g className="hw-solid">
        {piece.shapes.map((shape, i) => (
          <ShapeSolid key={i} shape={shape} p={p} unit={unit} />
        ))}
      </g>
      <g className="hw-wire">
        {piece.shapes.map((shape, i) => (
          <ShapeWire key={i} shape={shape} p={p} unit={unit} />
        ))}
      </g>
    </g>
  );
}

export function ScenePieces({ scene, index }: { scene: Scene; index: number }) {
  const p: Projector = (x, y, z) => project(scene.floor, x, y, z);
  const unit = floorUnit(scene.floor);
  return (
    <g className="hw-scene" data-scene={index}>
      {scene.pieces.map((piece) => (
        <PieceLayers key={piece.name} piece={piece} p={p} unit={unit} />
      ))}
    </g>
  );
}
