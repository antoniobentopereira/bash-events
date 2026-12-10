import { clamp, easeOut, spring, vis } from "../motion";
import { C, FONT } from "../theme";
import { Check } from "./icons";

export const CONTRACT_CARD = { w: 420, h: 250 };

/**
 * A standard contract as the Platform shows one (storyboard shot 8: the food stalls at the tennis open, signed by the
 * club's agent and confirmed by the supplier; shot 17 stacks three of the convention's); the stamp lands at `stampAt`. `t` is the film's time. The card's edge
 * is drawn first (the outline it grew from), then it fills.
 */
export function ContractCard({
  t,
  x,
  y,
  appear,
  signAt,
  confirmAt,
  stampAt,
  fill = 1,
  event = "Amateur tennis open",
  supplier = "Food stalls",
  signer = "the club's agent",
}: {
  t: number;
  x: number;
  y: number;
  appear: number;
  signAt: number;
  confirmAt: number;
  stampAt: number;
  fill?: number;
  event?: string;
  supplier?: string;
  signer?: string;
}) {
  const v = vis(t, appear);
  const stamp = spring(t - stampAt, 26, 0.75);
  const rows = [
    { text: `Signed by ${signer}`, at: signAt },
    { text: "Confirmed by the supplier", at: confirmAt },
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: CONTRACT_CARD.w,
        height: CONTRACT_CARD.h,
        padding: "22px 24px",
        boxSizing: "border-box",
        borderRadius: 16,
        background: `rgba(255, 255, 255, ${fill})`,
        boxShadow: fill > 0.5 ? "0 18px 50px rgba(3, 7, 22, 0.55)" : undefined,
      }}
    >
      <div style={{ opacity: v.o * fill, transform: `translateY(${v.dy * 0.6}px)` }}>
        <div style={{ font: `500 13px/18px ${FONT.text}`, color: C.muted }}>Standard contract · {event}</div>
        <div style={{ font: `600 27px/32px ${FONT.text}`, color: C.night, marginTop: 6 }}>{supplier}</div>
        <div style={{ font: `500 14px/20px ${FONT.text}`, color: C.muted, marginTop: 4 }}>Same terms for every supplier · milestones in the Wallet</div>
        <div style={{ marginTop: 16 }}>
          {rows.map((r) => {
            const on = t >= r.at;
            const k = easeOut(clamp((t - r.at) / 0.2));
            return (
              <div key={r.text} style={{ display: "flex", alignItems: "center", gap: 10, height: 30, font: `600 15px/20px ${FONT.text}`, color: on ? C.night : "var(--grey-300)" }}>
                <div style={{ transform: `scale(${on ? 0.7 + 0.3 * k : 1})` }}>{on ? <Check size={18} /> : <div style={{ width: 18, height: 18, borderRadius: 9, border: "2px solid var(--grey-200)", boxSizing: "border-box" }} />}</div>
                {r.text}
              </div>
            );
          })}
        </div>
      </div>
      {t >= stampAt && (
        <div
          style={{
            position: "absolute",
            right: 26,
            bottom: 30,
            padding: "4px 14px",
            border: `3px solid ${C.red}`,
            borderRadius: 8,
            color: C.red,
            font: `600 22px/30px ${FONT.text}`,
            transform: `rotate(-8deg) scale(${1.6 - 0.6 * stamp})`,
            opacity: clamp(stamp * 1.4),
          }}
        >
          Signed
        </div>
      )}
    </div>
  );
}
