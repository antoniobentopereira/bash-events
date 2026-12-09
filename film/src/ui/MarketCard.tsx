import { vis } from "../motion";
import { C, FONT } from "../theme";

export const MARKET_CARD = { w: 300, h: 104 };

export type MarketSupplier = { category: string; name: string; rating: number; choice?: boolean };

/** Bash's Choice's sparkle (the Platform's lucide "sparkles", drawn here as one four-point star). */
const Spark = () => (
  <svg width={12} height={12} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1.5 L14.3 9.7 L22.5 12 L14.3 14.3 L12 22.5 L9.7 14.3 L1.5 12 L9.7 9.7 Z" fill="currentColor" />
  </svg>
);

/**
 * A Marketplace supplier as the Platform's card, small, for the film (storyboard shot 11): the category, the
 * name, its rating and the Verified check; Bash's Choice rides the card's top edge as the Platform's red sticker.
 * It drops in on a spring at `appear` and leaves at `leave`.
 */
export function MarketCard({ t, x, y, appear, leave, supplier }: { t: number; x: number; y: number; appear: number; leave?: number; supplier: MarketSupplier }) {
  const v = vis(t, appear, leave, 0.25);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: MARKET_CARD.w,
        height: MARKET_CARD.h,
        padding: "16px 18px",
        boxSizing: "border-box",
        borderRadius: 14,
        background: C.white,
        boxShadow: "0 14px 40px rgba(3, 7, 22, 0.5)",
        opacity: v.o,
        filter: v.blur > 0.05 ? `blur(${v.blur}px)` : undefined,
        // A soft drop: from a little above, settling on the spring.
        transform: `translateY(${-v.dy * 1.6}px) scale(${0.96 + 0.04 * v.e})`,
        transformOrigin: "0 50%",
      }}
    >
      {supplier.choice && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 18,
            transform: "translateY(-50%)",
            display: "flex",
            alignItems: "center",
            gap: 5,
            height: 24,
            padding: "0 11px",
            borderRadius: 12,
            background: C.red,
            color: C.white,
            font: `600 12px/24px ${FONT.text}`,
            whiteSpace: "nowrap",
          }}
        >
          <Spark />
          Bash's Choice
        </div>
      )}
      <div style={{ font: `500 12px/16px ${FONT.text}`, color: C.muted }}>{supplier.category}</div>
      <div style={{ font: `600 19px/24px ${FONT.text}`, color: C.night, marginTop: 3, whiteSpace: "nowrap" }}>{supplier.name}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
        <span style={{ font: `500 13px/18px ${FONT.numbers}`, color: C.night, fontVariantNumeric: "tabular-nums" }}>★ {supplier.rating.toFixed(1)}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 4, height: 20, padding: "0 8px 0 4px", borderRadius: 10, background: "var(--tint-teal)", font: `600 12px/20px ${FONT.text}`, color: C.night }}>
          <svg width={13} height={13} viewBox="0 0 24 24" aria-hidden="true">
            <circle cx={12} cy={12} r={11} fill="var(--teal)" />
            <path d="M7 12.5 L10.5 16 L17 8.5" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Verified in person
        </span>
      </div>
    </div>
  );
}
