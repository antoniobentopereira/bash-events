import { vis } from "../motion";
import { C, FONT } from "../theme";

export const BOOKING_CARD = { w: 340, h: 112 };

/**
 * The swarm at work on Ana's festa (storyboard shot 4): "Bash is booking 14 suppliers", the count ticking up as each
 * is booked, with one segment per supplier filling in Bash red.
 */
export function BookingCard({ t, x, y, appear, leave, count, total }: { t: number; x: number; y: number; appear: number; leave: number; count: number; total: number }) {
  const v = vis(t, appear, leave, 0.2);
  if (v.o <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: BOOKING_CARD.w,
        height: BOOKING_CARD.h,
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
      <div style={{ font: `500 12px/16px ${FONT.text}`, color: C.muted }}>Sofia's festa de 15 anos</div>
      <div style={{ font: `600 20px/26px ${FONT.text}`, color: C.night, marginTop: 4, whiteSpace: "nowrap" }}>
        Bash is booking <span style={{ fontFamily: FONT.numbers, fontVariantNumeric: "tabular-nums" }}>{count}</span> suppliers
      </div>
      <div style={{ display: "flex", gap: 3, marginTop: 14 }}>
        {Array.from({ length: total }, (_, i) => (
          <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: i < count ? C.red : "var(--grey-100)" }} />
        ))}
      </div>
    </div>
  );
}
