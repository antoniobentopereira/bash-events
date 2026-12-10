import { vis } from "../motion";
import { C, FONT } from "../theme";
import { Check, Pending, Warn } from "./icons";

export const STUDIO_CHECKS = { w: 360 };

type Row = { label: string; detail: string; at: number; warn?: { at: number; fixedAt: number; label: string; detail: string; fixed: string } };

/**
 * The 3D Studio's feasibility checks for Ana's festa (storyboard shot 5; the Site's Plan visual and the Platform's
 * Studio): each row waits, then ticks green on its beat; the sound row turns amber (52 dB at the neighbours after
 * 22:00), the speakers turn 15° and it goes green.
 */
export function StudioChecks({ t, x, y, appear, leave, exits, floor, sound, soundFixed }: { t: number; x: number; y: number; appear: number; leave: number; exits: number; floor: number; sound: number; soundFixed: number }) {
  const v = vis(t, appear, leave, 0.2);
  if (v.o <= 0.001) return null;
  const rows: Row[] = [
    { label: "Exits: 4 of 4 clear", detail: "Crowd flow at 250 guests", at: exits },
    { label: "Floor load OK", detail: "Stage and dance floor, 3.1 of 5 kN/m²", at: floor },
    { label: "Sound after 22:00", detail: "Checking the neighbours", at: Infinity, warn: { at: sound, fixedAt: soundFixed, label: "Sound reaches the neighbours at 52 dB after 22:00", detail: "Turn the speakers 15°", fixed: "Speakers turned 15°" } },
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: STUDIO_CHECKS.w,
        padding: "16px 18px 6px",
        boxSizing: "border-box",
        borderRadius: 14,
        background: C.white,
        boxShadow: "0 14px 40px rgba(3, 7, 22, 0.5)",
        opacity: v.o,
        filter: v.blur > 0.05 ? `blur(${v.blur}px)` : undefined,
        transform: `translateY(${v.dy}px)`,
      }}
    >
      <div style={{ font: `600 15px/20px ${FONT.text}`, color: C.night }}>Ana's 15 anos · Casa Amendoeira</div>
      <div style={{ font: `500 12px/16px ${FONT.text}`, color: C.muted, marginTop: 2 }}>Feasibility · 250 guests</div>
      <div style={{ marginTop: 10 }}>
        {rows.map((r, i) => {
          const amber = r.warn && t >= r.warn.at && t < r.warn.fixedAt;
          const fixed = r.warn && t >= r.warn.fixedAt;
          const done = t >= r.at || fixed;
          const changed = r.warn ? (fixed ? r.warn.fixedAt : amber ? r.warn.at : -1) : r.at;
          // The row pulses a little as it changes (a tick, the amber, the green).
          const pulse = changed >= 0 ? Math.exp(-Math.pow((t - changed - 0.08) / 0.12, 2)) * 0.06 : 0;
          const label = amber || fixed ? r.warn!.label : r.label;
          const detail = fixed ? r.warn!.fixed : amber ? r.warn!.detail : r.detail;
          const bg = amber ? "var(--tint-yellow)" : "transparent";
          return (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 10,
                alignItems: "flex-start",
                padding: "8px 8px",
                margin: "0 -8px",
                borderRadius: 8,
                background: bg,
                borderTop: i > 0 ? "1px solid var(--grey-100)" : undefined,
                transform: `scale(${1 + pulse})`,
                transformOrigin: "0 50%",
              }}
            >
              <div style={{ marginTop: 2 }}>{amber ? <Warn /> : done ? <Check /> : <Pending />}</div>
              <div>
                <div style={{ font: `600 14px/19px ${FONT.text}`, color: done || amber ? C.night : C.muted }}>{label}</div>
                <div style={{ font: `500 12px/17px ${FONT.text}`, color: C.muted }}>{detail}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** The 3D Studio's own small label over its view (where the Platform shows the Studio's name and the venue). */
export function StudioLabel({ t, appear, leave, place = "Casa Amendoeira · walk-through" }: { t: number; appear: number; leave: number; place?: string }) {
  const v = vis(t, appear, leave, 0.2);
  if (v.o <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: 40, top: 36, display: "flex", gap: 8, alignItems: "center", opacity: v.o, transform: `translateY(${v.dy}px)` }}>
      <div style={{ height: 28, padding: "0 12px", borderRadius: 14, background: C.night, color: C.white, font: `600 13px/28px ${FONT.text}` }}>3D Studio</div>
      <div style={{ height: 28, padding: "0 12px", borderRadius: 14, background: "rgba(14, 22, 50, 0.6)", color: C.mist, font: `500 13px/28px ${FONT.text}` }}>{place}</div>
    </div>
  );
}
