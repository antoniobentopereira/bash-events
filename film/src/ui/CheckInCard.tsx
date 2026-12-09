import { clamp, vis } from "../motion";
import { C, FONT } from "../theme";

export const CHECK_IN_CARD = { w: 330, h: 104 };

/**
 * The convention's check-in as a small Platform card (storyboard shot 18): "Check-in · First morning", the count
 * ticking up to `to` of `of` from `appear` over `count` seconds (Switzer, tabular), and a thin bar filling with it.
 */
export function CheckInCard({ t, x, y, appear, count, from, to, of }: { t: number; x: number; y: number; appear: number; count: number; from: number; to: number; of: number }) {
  const v = vis(t, appear);
  const u = clamp((t - appear) / count);
  // Ticks up fast, then slows into the final figure.
  const n = Math.round(from + (to - from) * (1 - (1 - u) ** 2));
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: CHECK_IN_CARD.w,
        height: CHECK_IN_CARD.h,
        padding: "16px 20px",
        boxSizing: "border-box",
        borderRadius: 14,
        background: C.white,
        boxShadow: "0 14px 40px rgba(3, 7, 22, 0.5)",
        opacity: v.o,
        filter: v.blur > 0.05 ? `blur(${v.blur}px)` : undefined,
        transform: `translateY(${v.dy}px)`,
      }}
    >
      <div style={{ font: `500 13px/16px ${FONT.text}`, color: C.muted }}>Check-in · First morning</div>
      <div style={{ font: `700 28px/34px ${FONT.numbers}`, color: C.night, marginTop: 4, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
        {n.toLocaleString("en-US")} <span style={{ fontWeight: 500, fontSize: 20 }}>of {of.toLocaleString("en-US")}</span>
      </div>
      <div style={{ height: 4, borderRadius: 2, background: "var(--grey-200, #e6e7ec)", marginTop: 8, overflow: "hidden" }}>
        <div style={{ width: `${(100 * n) / of}%`, height: "100%", background: C.teal }} />
      </div>
    </div>
  );
}
