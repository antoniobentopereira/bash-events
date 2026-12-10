import { clamp, easeOut, vis } from "../motion";
import { C, FONT } from "../theme";
import { Check } from "./icons";

export const WALLET_CARD = { w: 440, rowH: 44, head: 118 };

/** The supplier rows the film shows (supplier types only, no amounts: the storyboard's approved list). */
export const WALLET_ROWS = ["Food stalls", "Grandstands", "Courts and nets", "Security"];

/**
 * The tennis open's Wallet (storyboard shot 9): ticket money comes in, and each supplier row turns Paid on its
 * beat (`paidAt`) while the count of suppliers paid ticks up to 26. `rowsOut` (0 to 1) thins the card to its rows'
 * lines as it hands over to the grandstand's rows.
 */
export function WalletCard({
  t,
  x,
  y,
  appear,
  leave,
  paidAt,
  paid,
  rowsOut = 0,
  event = "Amateur tennis open",
  rows = WALLET_ROWS,
  total = 26,
  from = "From ticket sales, on each contract's milestones",
}: {
  t: number;
  x: number;
  y: number;
  appear: number;
  leave: number;
  paidAt: number[];
  paid: number;
  rowsOut?: number;
  event?: string;
  rows?: string[];
  total?: number;
  from?: string;
}) {
  const v = vis(t, appear, leave, 0.16);
  if (v.o <= 0.001) return null;
  const body = 1 - rowsOut;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: WALLET_CARD.w,
        padding: "20px 22px 10px",
        boxSizing: "border-box",
        borderRadius: 16,
        background: `rgba(255, 255, 255, ${body})`,
        boxShadow: body > 0.5 ? "0 18px 50px rgba(3, 7, 22, 0.55)" : undefined,
        opacity: v.o,
        filter: v.blur > 0.05 ? `blur(${v.blur}px)` : undefined,
        transform: `translateY(${v.dy}px)`,
      }}
    >
      <div style={{ opacity: body }}>
        <div style={{ font: `500 13px/18px ${FONT.text}`, color: C.muted }}>Wallet · {event}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 6 }}>
          <span style={{ font: `600 34px/40px ${FONT.numbers}`, color: C.night, fontVariantNumeric: "tabular-nums", minWidth: 44 }}>{paid}</span>
          <span style={{ font: `600 18px/24px ${FONT.text}`, color: C.night }}>of {total} suppliers paid</span>
        </div>
        <div style={{ font: `500 13px/18px ${FONT.text}`, color: C.muted, marginTop: 2 }}>{from}</div>
      </div>
      <div style={{ marginTop: 12 }}>
        {rows.map((name, i) => {
          const on = t >= paidAt[i];
          const k = easeOut(clamp((t - paidAt[i]) / 0.18));
          return (
            <div key={name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: WALLET_CARD.rowH, borderTop: `1px solid ${rowsOut > 0 ? `rgba(195, 211, 236, ${0.25 + 0.75 * rowsOut})` : "var(--grey-100)"}` }}>
              <span style={{ font: `600 15px/20px ${FONT.text}`, color: C.night, opacity: body }}>{name}</span>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  height: 24,
                  padding: "0 10px 0 6px",
                  borderRadius: 12,
                  background: on ? "var(--tint-teal)" : "var(--grey-50)",
                  font: `600 13px/24px ${FONT.text}`,
                  color: on ? C.night : C.muted,
                  opacity: body,
                  transform: `scale(${on ? 0.9 + 0.1 * k : 1})`,
                }}
              >
                {on ? <Check size={14} /> : <span style={{ width: 14 }} />}
                {on ? "Paid" : "Waiting"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
