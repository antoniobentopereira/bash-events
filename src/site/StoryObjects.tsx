/*
 * The coded objects that mark Our story's big moments (ticket 54; docs/site-copy.md 4.2, the ★ lines).
 * Each is a small flat SVG drawing in the Bash palette, in a white card beside its milestone: no real
 * logos and no pictures of real people. Colours come from classes in src/styles/story.css (.o-*).
 */

import type { JSX } from "react";
import { IsoMaterials, isoFill } from "./isoMaterials";

export type StoryObjectId = "chat" | "contract" | "cursor" | "venue" | "tennis" | "wallet" | "globe";

export function StoryObject({ id }: { id: StoryObjectId }) {
  const { label, Drawing } = OBJECTS[id];
  return (
    <div className="story-object">
      <svg viewBox="0 0 320 200" role="img" aria-label={label}>
        <Drawing />
      </svg>
    </div>
  );
}

/** A chat bubble: a rounded box with two text lines. */
function Bubble({ x, y, w, out }: { x: number; y: number; w: number; out?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={26} rx={13} className={out ? "o-deep" : "o-tint"} />
      <rect x={x + 12} y={y + 8} width={w - 30} height={3} rx={1.5} className={out ? "o-mist" : "o-grey"} />
      <rect x={x + 12} y={y + 15} width={(w - 30) * 0.6} height={3} rx={1.5} className={out ? "o-mist" : "o-grey"} />
    </g>
  );
}

function Chat() {
  return (
    <>
      <rect x={118} y={18} width={84} height={170} rx={16} className="o-white o-stroke" />
      <rect x={146} y={26} width={28} height={5} rx={2.5} className="o-night" />
      <Bubble x={128} y={44} w={56} />
      <Bubble x={136} y={76} w={58} out />
      <Bubble x={88} y={108} w={92} />
      <Bubble x={150} y={140} w={110} out />
      <Bubble x={44} y={60} w={70} />
      <Bubble x={210} y={30} w={82} out />
      <Bubble x={30} y={150} w={80} />
      <Bubble x={226} y={98} w={66} />
    </>
  );
}

function Contract() {
  return (
    <>
      <rect x={92} y={14} width={136} height={174} rx={4} className="o-white o-stroke" />
      <rect x={108} y={30} width={70} height={6} rx={3} className="o-night" />
      {[48, 58, 68, 78, 88, 98].map((y, i) => (
        <rect key={y} x={108} y={y} width={i % 3 === 2 ? 70 : 104} height={3} rx={1.5} className="o-grey" />
      ))}
      <path d="M108 150 c8 -14 12 8 18 -4 s8 -10 12 2 s6 4 10 -4" className="o-ink-line" />
      <path d="M170 150 c4 -10 10 -6 12 2 s6 -12 10 -4 s4 8 12 -2" className="o-ink-line" />
      <rect x={108} y={156} width={44} height={1.5} className="o-night" />
      <rect x={168} y={156} width={44} height={1.5} className="o-night" />
      <g transform="rotate(-14 208 104)">
        <circle cx={208} cy={104} r={30} className="o-stamp" />
        <circle cx={208} cy={104} r={24} className="o-stamp-thin" />
        <text x={208} y={101} textAnchor="middle" className="o-stamp-text">
          SINAL
        </text>
        <text x={208} y={114} textAnchor="middle" className="o-stamp-text">
          PAGO
        </text>
      </g>
    </>
  );
}

function Cursor() {
  return (
    <>
      <rect x={0} y={0} width={320} height={200} className="o-night" />
      <rect x={96} y={78} width={128} height={44} rx={22} className="o-mist" />
      <text x={160} y={106} textAnchor="middle" className="o-sign-text">
        Sign
      </text>
      <circle cx={196} cy={112} r={14} className="o-click" />
      <circle cx={196} cy={112} r={24} className="o-click o-click-outer" />
      <path d="M196 112 l0 44 l11 -10 l9 20 l8 -4 l-9 -19 l15 -1 z" className="o-pink" />
    </>
  );
}

/** Isometric projection: x along the right edge, y along the left edge, z up. */
function isoPoint(x: number, y: number, z = 0): [number, number] {
  return [160 + (x - y) * 0.87, 120 + (x + y) * 0.5 - z];
}


/*
 * The 2029 3D Studio: the festa's room at lower detail in Hero 2.0's materials (critique F7): plum carpet, a
 * parquet dance floor, white tables, the DJ, two white walls, and the circuit's 40 A tag on the back wall.
 * Laid out in plan units, drawn K times larger in the object's units (4 plan units a metre for the materials),
 * the floor raised by FLOOR so the room fills the card.
 */
const FLOOR = 80;
const K = 1.6;
const VENUE_TABLES: [number, number][] = [
  [16, 52],
  [28, 60],
  [44, 58],
  [60, 56],
  [74, 50],
  [76, 30],
  [18, 30],
];

function Venue() {
  const w = 90;
  const d = 70;
  const wall = 26;
  const slab = 5;
  const z = FLOOR;
  const at = (x: number, y: number, h: number) => isoPoint(x * K, y * K, h);
  const [leaderX, leaderY] = at(60, 0, z + 15);
  const quad = (points: [number, number, number][]) => points.map(([x, y, h]) => at(x, y, h).join(",")).join(" ");
  return (
    <>
      <IsoMaterials prefix="story" unit={4 * K} origin={[160, 120 - z]} use={["carpet", "parquet"]} />
      {/* The slab's two near sides, then the floor and the two far walls. */}
      <polygon points={quad([[0, d, z - slab], [w, d, z - slab], [w, d, z], [0, d, z]])} className="o-face-left o-stroke" />
      <polygon points={quad([[w, 0, z - slab], [w, d, z - slab], [w, d, z], [w, 0, z]])} className="o-face-right o-stroke" />
      <polygon points={quad([[0, 0, z], [w, 0, z], [w, d, z], [0, d, z]])} style={{ fill: isoFill("story", "carpet") }} className="o-stroke" />
      <polygon points={quad([[0, 0, z], [w, 0, z], [w, 0, z + wall], [0, 0, z + wall]])} className="o-white o-stroke" />
      <polygon points={quad([[0, 0, z], [0, d, z], [0, d, z + wall], [0, 0, z + wall]])} className="o-face-left o-stroke" />
      <polygon points={quad([[34, 14, z], [62, 14, z], [62, 40, z], [34, 40, z]])} style={{ fill: isoFill("story", "parquet") }} />
      {/* The DJ's booth against the back wall, the bar along the left one. */}
      <polygon points={quad([[66, 3, z + 8], [80, 3, z + 8], [80, 9, z + 8], [66, 9, z + 8]])} className="o-night" />
      <polygon points={quad([[66, 9, z], [80, 9, z], [80, 9, z + 8], [66, 9, z + 8]])} className="o-night o-stroke" />
      <polygon points={quad([[3, 10, z + 7], [8, 10, z + 7], [8, 42, z + 7], [3, 42, z + 7]])} className="o-wood" />
      <polygon points={quad([[8, 10, z], [8, 42, z], [8, 42, z + 7], [8, 10, z + 7]])} className="o-wood-side" />
      {VENUE_TABLES.map(([x, y]) => {
        const [cx, cy] = at(x, y, z + 4);
        return (
          <g key={`${x}-${y}`}>
            <ellipse cx={cx} cy={cy} rx={8.5} ry={4.8} className="o-white o-table" />
            <circle cx={cx} cy={cy - 1} r={2.2} className="o-flower" />
          </g>
        );
      })}
      <rect x={leaderX - 4} y={leaderY - 5} width={8} height={10} className="o-deep" />
      <line x1={leaderX} y1={leaderY - 5} x2={262} y2={52} className="o-leader" />
      <rect x={240} y={24} width={60} height={28} rx={14} className="o-deep" />
      <text x={270} y={43} textAnchor="middle" className="o-tag-text">
        40 A
      </text>
    </>
  );
}

/** The 2030 Rio Open: a ball on the clay's line, the clay brushed as the Hero world's courts. */
function Tennis() {
  return (
    <>
      <rect x={0} y={0} width={320} height={200} className="o-clay" />
      {[-60, -20, 20, 60, 100, 140, 180].map((y) => (
        <polygon key={y} points={`0,${y + 132} 320,${y + 96} 320,${y + 98} 0,${y + 134}`} className="o-clay-brush" />
      ))}
      <polygon points="0,132 320,96 320,104 0,140" className="o-white" />
      <circle cx={176} cy={100} r={30} className="o-ball" />
      <path d="M150 86 c14 4 18 20 10 36" className="o-seam" />
      <path d="M202 86 c-14 4 -18 20 -10 36" className="o-seam" />
    </>
  );
}

function Wallet() {
  return (
    <>
      <rect x={64} y={36} width={192} height={128} rx={16} className="o-night" />
      <text x={86} y={66} className="o-wallet-label">
        Wallet
      </text>
      <rect x={86} y={124} width={88} height={6} rx={3} className="o-mist-dim" />
      <rect x={86} y={138} width={56} height={6} rx={3} className="o-mist-dim" />
      <path d="M200 92 v-10 a14 14 0 0 1 28 0 v10" className="o-shackle" />
      <rect x={192} y={92} width={44} height={36} rx={6} className="o-mist" />
      <circle cx={214} cy={106} r={4} className="o-night" />
      <rect x={212.5} y={106} width={3} height={10} className="o-night" />
    </>
  );
}

function Globe() {
  return (
    <>
      <circle cx={160} cy={100} r={78} className="o-tint o-globe" />
      <ellipse cx={160} cy={100} rx={30} ry={78} className="o-globe-line" />
      <ellipse cx={160} cy={100} rx={58} ry={78} className="o-globe-line" />
      <line x1={160} y1={22} x2={160} y2={178} className="o-globe-line" />
      <ellipse cx={160} cy={100} rx={78} ry={18} className="o-globe-line" />
      <path d="M90 66 h140 M90 134 h140" className="o-globe-line" />
      <path d="M128 140 Q150 50 206 66" className="o-route" />
      <circle cx={128} cy={140} r={5} className="o-deep" />
      <circle cx={206} cy={66} r={5} className="o-deep" />
      <text x={119} y={145} textAnchor="end" className="o-place">
        Rio
      </text>
      <text x={215} y={71} className="o-place">
        Lisbon
      </text>
    </>
  );
}

/** Each object: what it shows, for screen readers, and its drawing. */
const OBJECTS: Record<StoryObjectId, { label: string; Drawing: () => JSX.Element }> = {
  chat: { label: "A phone with chat bubbles spilling over its edges.", Drawing: Chat },
  contract: { label: "A standard contract with two signatures and a sinal paid stamp.", Drawing: Contract },
  cursor: { label: "A cursor clicking Sign.", Drawing: Cursor },
  venue: { label: "A drawing of a party room: plum carpet, a parquet dance floor, tables, the DJ and the bar, with a 40 A tag on the back wall.", Drawing: Venue },
  tennis: { label: "A tennis ball on a clay court line.", Drawing: Tennis },
  wallet: { label: "A Wallet card with a lock.", Drawing: Wallet },
  globe: { label: "A globe with a line from Rio to Lisbon.", Drawing: Globe },
};
