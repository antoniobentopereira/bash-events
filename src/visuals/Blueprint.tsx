// Blueprint line drawings for the technical categories: fine mist lines on night blue, like the
// Site's stage. Each shows what the Package brings, at its scale (1 small, 2 medium, 3 large): two
// speakers on stands or a flown line array; uplighters or a truss of moving heads; two guards or five.
// Two service drawings (a ceremonialist, hostesses) stand for their categories on the Marketplace's
// tiles only (critique F15), where the suppliers' own pictures are logos.

import type { ReactNode } from "react";
import type { BlueprintKind, BlueprintScale, ServiceDrawing } from "./visuals";

const W = 320;
const H = 200;
/** The ground line. */
const G = 166;

interface Props {
  drawing: BlueprintKind | ServiceDrawing;
  scale: BlueprintScale;
  /** Read by screen readers; the drawing itself is decorative line work. */
  label: string;
  className?: string;
}

export function Blueprint({ drawing, scale, label, className }: Props) {
  const { art, span } = DRAWINGS[drawing](scale);
  return (
    <svg className={["blueprint", className].filter(Boolean).join(" ")} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
      <Grid />
      <line className="bp-ground" x1={12} y1={G} x2={W - 12} y2={G} />
      <g className="bp-art">{art}</g>
      <Dimension from={span[0]} to={span[1]} />
    </svg>
  );
}

function Grid() {
  const lines: ReactNode[] = [];
  for (let x = 20; x < W; x += 20) lines.push(<line key={`x${x}`} x1={x} y1={0} x2={x} y2={H} />);
  for (let y = 6; y < H; y += 20) lines.push(<line key={`y${y}`} x1={0} y1={y} x2={W} y2={y} />);
  return <g className="bp-grid">{lines}</g>;
}

/** A dimension line under the drawing, with end ticks, as on a plan. */
function Dimension({ from, to }: { from: number; to: number }) {
  const y = G + 16;
  return (
    <g className="bp-dim">
      <line x1={from} y1={y} x2={to} y2={y} />
      <line x1={from} y1={y - 5} x2={from} y2={y + 5} />
      <line x1={to} y1={y - 5} x2={to} y2={y + 5} />
      <line x1={from} y1={G + 4} x2={from} y2={y - 5} className="bp-faint" />
      <line x1={to} y1={G + 4} x2={to} y2={y - 5} className="bp-faint" />
    </g>
  );
}

/** Evenly spaced x positions between two edges. */
function spread(n: number, from: number, to: number): number[] {
  if (n === 1) return [(from + to) / 2];
  return Array.from({ length: n }, (_, i) => from + ((to - from) * i) / (n - 1));
}

/** A standing person, about 1.7 m: the scale reference in every drawing. */
function Person({ x, k = 1 }: { x: number; k?: number }) {
  const h = 44 * k;
  return (
    <g>
      <circle cx={x} cy={G - h + 5 * k} r={5 * k} />
      <path d={`M${x - 8 * k} ${G - h + 20 * k} Q${x} ${G - h + 10 * k} ${x + 8 * k} ${G - h + 20 * k} L${x + 6 * k} ${G - 18 * k} L${x - 6 * k} ${G - 18 * k} Z`} />
      <path d={`M${x - 4 * k} ${G - 18 * k} L${x - 4 * k} ${G} M${x + 4 * k} ${G - 18 * k} L${x + 4 * k} ${G}`} />
    </g>
  );
}

function Wheel({ x, r = 7 }: { x: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={G - r} r={r} />
      <circle cx={x} cy={G - r} r={r / 3} />
    </g>
  );
}

type Drawing = (scale: BlueprintScale) => { art: ReactNode; span: [number, number] };

// Sound: speakers on stands; a stacked PA with subwoofers; a flown line array.
const sound: Drawing = (scale) => {
  const desk = (
    <g>
      <path d={`M146 ${G} L146 ${G - 28} M174 ${G} L174 ${G - 28} M140 ${G - 28} L180 ${G - 28}`} />
      <path d={`M144 ${G - 28} L148 ${G - 40} L176 ${G - 36} L178 ${G - 28}`} />
      {spread(5, 152, 172).map((x) => <line key={x} x1={x} y1={G - 37} x2={x + 1} y2={G - 32} />)}
    </g>
  );
  if (scale === 1) {
    const stand = (x: number) => (
      <g key={x}>
        <path d={`M${x} ${G - 54} L${x} ${G - 8} M${x} ${G - 18} L${x - 14} ${G} M${x} ${G - 18} L${x + 14} ${G}`} />
        <rect x={x - 12} y={G - 90} width={24} height={36} rx={2} />
        <circle cx={x} cy={G - 66} r={8} />
        <circle cx={x} cy={G - 82} r={3} />
      </g>
    );
    return { art: <>{stand(90)}{stand(230)}<Person x={160} /></>, span: [78, 242] };
  }
  if (scale === 2) {
    const stack = (x: number) => (
      <g key={x}>
        <rect x={x - 20} y={G - 36} width={40} height={36} rx={2} />
        <circle cx={x} cy={G - 18} r={13} />
        <circle cx={x} cy={G - 18} r={4} />
        <line x1={x} y1={G - 36} x2={x} y2={G - 50} />
        <rect x={x - 13} y={G - 92} width={26} height={42} rx={2} />
        <circle cx={x} cy={G - 66} r={9} />
        <circle cx={x} cy={G - 84} r={3} />
      </g>
    );
    return { art: <>{stack(60)}{stack(260)}{desk}<Person x={200} /></>, span: [40, 280] };
  }
  // A J-shaped hang of six boxes per side, subwoofers on the floor.
  const array = (x: number, dir: 1 | -1) => (
    <g key={x}>
      <line x1={x} y1={14} x2={x} y2={24} />
      <line x1={x - 18} y1={24} x2={x + 18} y2={24} />
      {Array.from({ length: 6 }, (_, i) => {
        const y = 24 + i * 12;
        const tilt = dir * i * i * 0.6;
        return <path key={i} d={`M${x - 18 + tilt} ${y} L${x + 18 + tilt} ${y} L${x + 16 + tilt + dir * i} ${y + 12} L${x - 16 + tilt + dir * i} ${y + 12} Z`} />;
      })}
    </g>
  );
  const subs = (from: number) =>
    [0, 1].map((i) => (
      <g key={from + i}>
        <rect x={from + i * 38} y={G - 32} width={36} height={32} rx={2} />
        <circle cx={from + i * 38 + 18} cy={G - 16} r={11} />
      </g>
    ));
  return {
    art: (
      <>
        <line x1={20} y1={14} x2={300} y2={14} className="bp-faint" />
        {array(54, 1)}
        {array(266, -1)}
        {subs(20)}
        {subs(226)}
        {desk}
        <Person x={204} />
      </>
    ),
    span: [20, 300],
  };
};

// Lighting: uplighters washing the wall; a truss of moving heads over the dance floor; plus lasers.
const lighting: Drawing = (scale) => {
  const truss = (y: number, from: number, to: number) => (
    <g>
      <line x1={from} y1={y} x2={to} y2={y} />
      <line x1={from} y1={y + 10} x2={to} y2={y + 10} />
      {spread(Math.round((to - from) / 10) + 1, from, to).map((x, i, all) =>
        i < all.length - 1 ? <line key={x} x1={x} y1={i % 2 ? y : y + 10} x2={all[i + 1]} y2={i % 2 ? y + 10 : y} /> : null,
      )}
    </g>
  );
  const tower = (x: number) => (
    <g key={x}>
      <line x1={x - 5} y1={30} x2={x - 5} y2={G} />
      <line x1={x + 5} y1={30} x2={x + 5} y2={G} />
      {spread(14, 30, G).map((y, i, all) => (i < all.length - 1 ? <line key={y} x1={i % 2 ? x - 5 : x + 5} y1={y} x2={i % 2 ? x + 5 : x - 5} y2={all[i + 1]} /> : null))}
    </g>
  );
  const head = (x: number, angle: number) => (
    <g key={x}>
      <path d={`M${x - 7} 40 L${x - 7} 50 L${x + 7} 50 L${x + 7} 40`} />
      <circle cx={x} cy={52} r={6} />
      <path className="bp-beam" d={`M${x - 3} 58 L${x + angle - 18} ${G - 2} M${x + 3} 58 L${x + angle + 18} ${G - 2}`} />
    </g>
  );
  const uplighter = (x: number) => (
    <g key={x}>
      <rect x={x - 6} y={G - 10} width={12} height={10} rx={1} />
      <path className="bp-beam" d={`M${x - 4} ${G - 10} L${x - 16} 40 M${x + 4} ${G - 10} L${x + 16} 40`} />
    </g>
  );
  const floor = (
    <g className="bp-faint">
      {spread(9, 80, 240).map((x) => <line key={x} x1={x} y1={G} x2={x + (x - 160) * 0.15} y2={G - 10} />)}
      <line x1={78} y1={G - 10} x2={242} y2={G - 10} />
    </g>
  );
  if (scale === 1) return { art: <>{spread(5, 40, 280).map(uplighter)}<Person x={130} /></>, span: [34, 286] };
  if (scale === 2)
    return {
      art: <>{tower(40)}{tower(280)}{truss(30, 40, 280)}{[-30, 10, -10, 30].map((a, i) => head(spread(4, 90, 230)[i], a))}{floor}<Person x={60} /></>,
      span: [35, 285],
    };
  const laser = (
    <g className="bp-beam">
      {spread(7, 20, 300).map((x) => <line key={x} x1={160} y1={46} x2={x} y2={x < 60 || x > 260 ? 110 : 130} />)}
    </g>
  );
  return {
    art: <>{tower(24)}{tower(296)}{truss(30, 24, 296)}{spread(6, 64, 256).map((x, i) => head(x, [-30, 20, -10, 10, -20, 30][i]))}{laser}{floor}{uplighter(48)}{uplighter(272)}</>,
    span: [19, 301],
  };
};

// Generator: a towable set; a silenced canopy; a container set with its own panel.
const generator: Drawing = (scale) => {
  const set = (x: number, w: number, h: number) => (
    <g>
      <rect x={x} y={G - h - 10} width={w} height={h} rx={3} />
      <line x1={x} y1={G - 10} x2={x + w} y2={G - 10} />
      <path d={`M${x + 8} ${G - 10} L${x + 8} ${G} M${x + w - 8} ${G - 10} L${x + w - 8} ${G}`} />
      {spread(Math.round(w / 14), x + 12, x + w * 0.55).map((lx) => <line key={lx} x1={lx} y1={G - h} x2={lx} y2={G - 22} />)}
      <rect x={x + w * 0.65} y={G - h + 2} width={w * 0.25} height={h * 0.35} rx={2} />
      <path d={`M${x + w * 0.2} ${G - h - 10} L${x + w * 0.2} ${G - h - 22} L${x + w * 0.2 + 10} ${G - h - 22}`} />
    </g>
  );
  const cable = (from: number, to: number) => <path className="bp-faint" d={`M${from} ${G - 4} C${from + 20} ${G + 2}, ${to - 20} ${G + 2}, ${to} ${G - 4}`} />;
  const panel = (x: number) => (
    <g>
      <rect x={x} y={G - 52} width={26} height={52} rx={2} />
      <line x1={x + 13} y1={G - 52} x2={x + 13} y2={G} />
      <circle cx={x + 8} cy={G - 30} r={1.5} />
    </g>
  );
  if (scale === 1)
    return {
      art: (
        <>
          <rect x={110} y={G - 66} width={86} height={50} rx={3} />
          {spread(5, 120, 150).map((lx) => <line key={lx} x1={lx} y1={G - 60} x2={lx} y2={G - 24} />)}
          <path d={`M110 ${G - 20} L84 ${G - 12} M196 ${G - 16} L208 ${G - 16}`} />
          <Wheel x={150} r={9} />
          {panel(232)}
          {cable(196, 232)}
          <Person x={70} />
        </>
      ),
      span: [84, 208],
    };
  if (scale === 2) return { art: <>{set(70, 140, 70)}{panel(240)}{cable(210, 240)}<Person x={44} /></>, span: [70, 210] };
  return { art: <>{set(30, 200, 92)}{panel(250)}{panel(280)}{cable(230, 250)}<Person x={16} k={0.9} /></>, span: [30, 230] };
};

// Security: guards at the door; with a supervisor and the brigade at the largest scale.
const security: Drawing = (scale) => {
  const door = (
    <g>
      <path d={`M138 ${G} L138 ${G - 76} L182 ${G - 76} L182 ${G}`} />
      <path className="bp-faint" d={`M138 ${G} L160 ${G - 10} L160 ${G - 70} L138 ${G - 76}`} />
      <path className="bp-faint" d={`M60 ${G - 64} L120 ${G - 64} M200 ${G - 64} L260 ${G - 64}`} />
    </g>
  );
  const posts = scale === 1 ? [114, 206] : scale === 2 ? [110, 210, 250] : [56, 110, 210, 252, 290];
  const extinguisher =
    scale === 3 ? (
      <g>
        <rect x={20} y={G - 30} width={12} height={30} rx={5} />
        <path d={`M26 ${G - 30} L26 ${G - 36} L34 ${G - 38}`} />
      </g>
    ) : null;
  return { art: <>{door}{posts.map((x) => <Person key={x} x={x} />)}{extinguisher}</>, span: [posts[0] - 10, posts[posts.length - 1] + 10] };
};

// Cleaning: a crew after the party; attendants during it; a full crew before, during and after.
const cleaning: Drawing = (scale) => {
  const cart = (x: number) => (
    <g>
      <rect x={x} y={G - 44} width={44} height={30} rx={3} />
      <line x1={x + 22} y1={G - 44} x2={x + 22} y2={G - 14} />
      <path d={`M${x + 44} ${G - 40} L${x + 56} ${G - 48}`} />
      <Wheel x={x + 8} r={6} />
      <Wheel x={x + 36} r={6} />
      <path d={`M${x + 6} ${G - 44} L${x - 4} ${G - 96} M${x - 12} ${G - 98} L${x + 4} ${G - 94}`} />
    </g>
  );
  const bucket = (x: number) => <path d={`M${x} ${G - 22} L${x + 20} ${G - 22} L${x + 17} ${G} L${x + 3} ${G} Z`} />;
  const crew = scale === 1 ? [200] : scale === 2 ? [190, 230] : [60, 190, 230, 270];
  return { art: <>{cart(110)}{bucket(84)}{scale === 3 && bucket(16)}{crew.map((x) => <Person key={x} x={x} />)}</>, span: [scale === 3 ? 16 : 84, crew[crew.length - 1] + 10] };
};

// Valet: the stand and the valets beside the cars they move.
const valet: Drawing = (scale) => {
  // Drawn from x = 0 on the ground, then moved to x0; k shrinks the cars so three fit with a valet beside each.
  const car = (x0: number, k: number) => (
    <g key={x0} transform={`translate(${x0} ${G}) scale(${k}) translate(0 ${-G})`}>
      <path d={`M0 ${G - 12} L0 ${G - 26} Q2 ${G - 30} 10 ${G - 31} L18 ${G - 46} L50 ${G - 46} L62 ${G - 31} L76 ${G - 28} Q80 ${G - 26} 80 ${G - 12} Z`} />
      <path className="bp-faint" d={`M21 ${G - 31} L26 ${G - 42} L36 ${G - 42} L36 ${G - 31} Z M40 ${G - 31} L40 ${G - 42} L48 ${G - 42} L56 ${G - 31} Z`} />
      <Wheel x={18} r={8} />
      <Wheel x={62} r={8} />
    </g>
  );
  const stand = (
    <g>
      <path d={`M12 ${G} L16 ${G - 40} L40 ${G - 40} L44 ${G}`} />
      <line x1={10} y1={G - 46} x2={46} y2={G - 46} />
      <line x1={28} y1={G - 46} x2={28} y2={G - 70} />
      <path d={`M14 ${G - 70} Q28 ${G - 84} 42 ${G - 70} Z`} />
    </g>
  );
  const k = scale === 3 ? 0.8 : 1;
  const cars = scale === 1 ? [140] : scale === 2 ? [96, 200] : [66, 145, 224];
  const valets = scale === 1 ? [68, 238] : scale === 2 ? [60, 186, 290] : [56, 135, 214, 296];
  return { art: <>{stand}{cars.map((x) => car(x, k))}{valets.map((x) => <Person key={x} x={x} k={0.9} />)}</>, span: [12, cars[cars.length - 1] + 80 * k] };
};

// Tents: a 10 x 10 m peaked tent; a 10 x 20 m tent with two peaks; a clear span with side walls.
const tents: Drawing = (scale) => {
  const peaks = (from: number, to: number, n: number) => {
    const bay = (to - from) / n;
    let d = `M${from} ${G} L${from} ${G - 56}`;
    for (let i = 0; i < n; i++) d += ` Q${from + bay * i + bay * 0.3} ${G - 60} ${from + bay * i + bay / 2} ${G - 104} Q${from + bay * i + bay * 0.7} ${G - 60} ${from + bay * (i + 1)} ${G - 56}`;
    d += ` L${to} ${G}`;
    return (
      <g>
        <path d={d} />
        {Array.from({ length: n - 1 }, (_, i) => <line key={i} className="bp-faint" x1={from + bay * (i + 1)} y1={G - 56} x2={from + bay * (i + 1)} y2={G} />)}
        {Array.from({ length: n }, (_, i) => <line key={`p${i}`} className="bp-faint" x1={from + bay * i + bay / 2} y1={G - 104} x2={from + bay * i + bay / 2} y2={G} />)}
      </g>
    );
  };
  if (scale === 1) return { art: <>{peaks(110, 210, 1)}<Person x={160} /></>, span: [110, 210] };
  if (scale === 2) return { art: <>{peaks(60, 260, 2)}<Person x={110} /></>, span: [60, 260] };
  const span: [number, number] = [20, 300];
  return {
    art: (
      <>
        <path d={`M20 ${G} L20 ${G - 70} L160 ${G - 112} L300 ${G - 70} L300 ${G}`} />
        {spread(8, 20, 300).map((x) => <line key={x} className="bp-faint" x1={x} y1={G - 70 - (140 - Math.abs(x - 160)) * 0.3} x2={x} y2={G} />)}
        <line className="bp-faint" x1={20} y1={G - 70} x2={300} y2={G - 70} />
        <Person x={60} />
      </>
    ),
    span,
  };
};

// Transport: a van shuttle; two vans; a coach.
const transport: Drawing = (scale) => {
  const van = (x: number) => (
    <g key={x}>
      <path d={`M${x} ${G - 12} L${x} ${G - 66} Q${x} ${G - 70} ${x + 4} ${G - 70} L${x + 92} ${G - 70} Q${x + 100} ${G - 70} ${x + 104} ${G - 56} L${x + 116} ${G - 34} L${x + 116} ${G - 12} Z`} />
      {spread(3, x + 8, x + 64).map((wx) => <rect key={wx} className="bp-faint" x={wx} y={G - 62} width={20} height={18} rx={2} />)}
      <path className="bp-faint" d={`M${x + 92} ${G - 62} L${x + 102} ${G - 62} L${x + 110} ${G - 44} L${x + 92} ${G - 44} Z`} />
      <Wheel x={x + 24} r={9} />
      <Wheel x={x + 92} r={9} />
    </g>
  );
  if (scale === 1) return { art: <>{van(100)}<Person x={60} /></>, span: [100, 216] };
  if (scale === 2) return { art: <>{van(34)}{van(170)}</>, span: [34, 286] };
  return {
    art: (
      <>
        <path d={`M20 ${G - 12} L20 ${G - 92} Q20 ${G - 98} 28 ${G - 98} L282 ${G - 98} Q292 ${G - 98} 294 ${G - 86} L298 ${G - 12} Z`} />
        {spread(9, 30, 246).map((wx) => <rect key={wx} className="bp-faint" x={wx} y={G - 88} width={20} height={26} rx={2} />)}
        <path className="bp-faint" d={`M272 ${G - 88} L290 ${G - 88} L292 ${G - 50} L272 ${G - 50} Z`} />
        <Wheel x={66} r={11} />
        <Wheel x={246} r={11} />
      </>
    ),
    span: [20, 298],
  };
};

// Ceremonialist (tile only): the ceremonialist with her clipboard, the microphone for the speeches and
// the run sheet on an easel, its first items ticked.
const ceremonialist: Drawing = () => {
  const row = (y: number, done: boolean) => (
    <g key={y}>
      <rect x={212} y={y - 4} width={8} height={8} rx={1} />
      {done && <path d={`M213 ${y} L216 ${y + 3} L221 ${y - 4}`} />}
      <line className="bp-faint" x1={226} y1={y} x2={250} y2={y} />
    </g>
  );
  return {
    art: (
      <>
        <path d={`M60 ${G} L60 ${G - 62} L72 ${G - 74} M52 ${G} L68 ${G}`} />
        <circle cx={75} cy={G - 78} r={4} />
        <Person x={126} />
        <rect x={134} y={G - 36} width={14} height={18} rx={1} />
        <line x1={138} y1={G - 36} x2={144} y2={G - 36} />
        <path d={`M204 ${G} L222 ${G - 52} M256 ${G} L238 ${G - 52} M230 ${G - 52} L230 ${G}`} />
        <rect x={204} y={G - 118} width={52} height={66} rx={2} />
        {[G - 104, G - 90, G - 76, G - 62].map((y, i) => row(y, i < 2))}
      </>
    ),
    span: [52, 256],
  };
};

// Hostesses (tile only): two hostesses either side of the entrance, the welcome desk with the guest list.
const hostesses: Drawing = () => ({
  art: (
    <>
      <path d={`M110 ${G} L110 ${G - 78} Q150 ${G - 118} 190 ${G - 78} L190 ${G}`} />
      <path className="bp-faint" d={`M118 ${G} L118 ${G - 76} Q150 ${G - 108} 182 ${G - 76} L182 ${G}`} />
      <path className="bp-faint" d={`M30 ${G - 34} L30 ${G} M70 ${G - 34} L70 ${G} M30 ${G - 30} Q50 ${G - 18} 70 ${G - 30}`} />
      <Person x={92} />
      <Person x={208} />
      <rect x={232} y={G - 40} width={60} height={40} rx={2} />
      <line className="bp-faint" x1={232} y1={G - 30} x2={292} y2={G - 30} />
      <path d={`M256 ${G - 40} L262 ${G - 54} L278 ${G - 52} L274 ${G - 40}`} />
    </>
  ),
  span: [30, 292],
});

const DRAWINGS: Record<BlueprintKind | ServiceDrawing, Drawing> = { sound, lighting, generator, security, cleaning, valet, tents, transport, ceremonialist, hostesses };
