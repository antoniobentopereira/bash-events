import { C, FONT } from "../theme";

/**
 * A cursor in the Hero world's shape (src/site/heroWorld/draw.ts) with its name pill. `press` (0 to 1)
 * shrinks it for a click. Teal and yellow pills carry night-blue text, as on the Site.
 */
export function Cursor({ x, y, colour, label, press = 0, scale = 1.7, opacity = 1 }: { x: number; y: number; colour: string; label?: string; press?: number; scale?: number; opacity?: number }) {
  const s = scale * (1 - press * 0.18);
  const ink = colour === C.teal || colour === C.yellow || colour === C.white ? C.night : C.white;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${s})`, transformOrigin: "0 0", opacity }}>
      <svg width={14} height={20} viewBox="-1 -1 14 21" style={{ position: "absolute", left: -1, top: -1, overflow: "visible" }}>
        <path d="M0 0 L0 16 L4.2 12.2 L7 18.6 L9.8 17.4 L7.1 11.2 L12.2 11.2 Z" style={{ fill: colour, stroke: C.night, strokeWidth: 1.25, strokeLinejoin: "round" }} />
      </svg>
      {label ? (
        <div
          style={{
            position: "absolute",
            left: 10,
            top: 19,
            height: 20,
            padding: "0 8px",
            borderRadius: 10,
            background: colour,
            color: ink,
            font: `600 12px/20px ${FONT.text}`,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
}
