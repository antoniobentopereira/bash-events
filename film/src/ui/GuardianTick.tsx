/*
 * The Guardian's tick, as the Hero world draws it (src/site/heroWorld/draw.ts, drawTick): a white disc ringed in
 * night blue, its check drawn in, and a white ring sent out as it lands. `at` is when it lands (seconds).
 */
import { clamp, easeOut, spring } from "../motion";
import { C, FONT } from "../theme";

const CHECK: [number, number][] = [
  [-6, 0.5],
  [-1.8, 4.8],
  [6.5, -4.5],
];
const LENGTHS = CHECK.slice(1).map(([x, y], i) => Math.hypot(x - CHECK[i][0], y - CHECK[i][1]));
const TOTAL = LENGTHS.reduce((a, b) => a + b, 0);

/** The check's path, drawn `u` (0 to 1) of its length. */
function checkPath(u: number): string {
  let left = u * TOTAL;
  let d = `M${CHECK[0][0]} ${CHECK[0][1]}`;
  for (let i = 1; i < CHECK.length && left > 0; i++) {
    const [ax, ay] = CHECK[i - 1];
    const [bx, by] = CHECK[i];
    const k = Math.min(1, left / LENGTHS[i - 1]);
    d += ` L${ax + (bx - ax) * k} ${ay + (by - ay) * k}`;
    left -= LENGTHS[i - 1];
  }
  return d;
}

export function GuardianTick({ t, at, x, y, scale = 1, label }: { t: number; at: number; x: number; y: number; scale?: number; label?: string }) {
  const since = t - at;
  if (since < 0) return null;
  const pop = spring(since, 16, 0.75);
  const drawn = clamp(since / 0.28);
  const ring = clamp(since / 0.7);
  const r = 15 * scale * (0.85 + 0.15 * pop);
  const size = 15 * 4 * scale;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
      {ring < 1 && (
        <div
          style={{
            position: "absolute",
            left: -size / 2,
            top: -size / 2,
            width: size,
            height: size,
            borderRadius: "50%",
            border: `${1.5 * scale}px solid ${C.white}`,
            transform: `scale(${0.3 + 0.9 * easeOut(ring)})`,
            opacity: 0.8 * (1 - ring),
          }}
        />
      )}
      <svg width={2 * r + 4} height={2 * r + 4} viewBox={`${-r - 2} ${-r - 2} ${2 * r + 4} ${2 * r + 4}`} style={{ position: "absolute", left: -r - 2, top: -r - 2, overflow: "visible", opacity: clamp(since / 0.08) }}>
        <circle r={r} style={{ fill: C.white, stroke: C.night, strokeWidth: 1.25 }} />
        <path d={checkPath(drawn)} transform={`scale(${r / 15})`} style={{ fill: "none", stroke: C.night, strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" }} />
      </svg>
      {label && (
        <div
          style={{
            position: "absolute",
            left: r + 10,
            top: -12,
            height: 24,
            padding: "0 10px",
            borderRadius: 12,
            background: C.white,
            boxShadow: `0 0 0 1.25px ${C.night}`,
            color: C.night,
            font: `600 14px/24px ${FONT.text}`,
            whiteSpace: "nowrap",
            opacity: clamp((since - 0.15) / 0.2),
            transform: `translateX(${(1 - easeOut(clamp((since - 0.15) / 0.3))) * -8}px)`,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}
