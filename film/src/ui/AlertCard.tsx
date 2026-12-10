import { clamp, easeOut, vis } from "../motion";
import { C, FONT } from "../theme";
import { Check, Warn } from "./icons";

export const ALERT_CARD = { w: 380 };

/** A row that opens into the card at `at` (its height grows, then it fades up), so the card never jumps. */
function Row({ t, at, height, children }: { t: number; at: number; height: number; children: React.ReactNode }) {
  const open = easeOut(clamp((t - at) / 0.22));
  const v = vis(t, at + 0.05);
  return (
    <div style={{ height: open * height, overflow: "hidden" }}>
      <div style={{ opacity: v.o, transform: `translateY(${v.dy}px)` }}>{children}</div>
    </div>
  );
}

/**
 * A Guardian's alert as the Platform shows it (storyboard shot 13): the rain alert on the tennis open's final day
 * reaches Marina (`alert`), her reply goes out (`reply`), and the alert closes, solved (`solved`).
 */
export function AlertCard({ t, x, y, alert, reply, solved, leave }: { t: number; x: number; y: number; alert: number; reply: number; solved: number; leave: number }) {
  const v = vis(t, alert, leave, 0.2);
  if (v.o <= 0.001) return null;
  const done = t >= solved;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: ALERT_CARD.w,
        padding: "16px 18px 12px",
        boxSizing: "border-box",
        borderRadius: 14,
        background: C.white,
        boxShadow: "0 14px 40px rgba(3, 7, 22, 0.5)",
        opacity: v.o,
        filter: v.blur > 0.05 ? `blur(${v.blur}px)` : undefined,
        transform: `translateY(${v.dy}px)`,
      }}
    >
      <div style={{ font: `500 12px/16px ${FONT.text}`, color: C.muted }}>Amateur tennis open · Final day · Guardian: Marina</div>
      <div
        style={{
          display: "flex",
          gap: 10,
          alignItems: "center",
          marginTop: 8,
          padding: "8px 10px",
          borderRadius: 8,
          background: done ? "var(--tint-teal)" : "var(--tint-yellow)",
        }}
      >
        {done ? <Check size={18} /> : <Warn size={18} />}
        <div>
          <div style={{ font: `600 17px/22px ${FONT.text}`, color: C.night }}>
            Rain from <span style={{ fontFamily: FONT.numbers }}>16:40</span>, <span style={{ fontFamily: FONT.numbers }}>80%</span>
          </div>
          <div style={{ font: `500 12px/16px ${FONT.text}`, color: C.muted }}>{done ? "Solved, organiser told" : "Weather alert"}</div>
        </div>
      </div>
      <Row t={t} at={reply} height={76}>
        <div style={{ display: "flex", gap: 10, paddingTop: 12 }}>
          <div style={{ width: 22, height: 22, borderRadius: 11, background: C.night, flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 8, height: 8, borderRadius: 4, background: C.white }} />
          </div>
          <div>
            <div style={{ font: `600 12px/16px ${FONT.text}`, color: C.night }}>Marina · Guardian</div>
            <div style={{ font: `500 14px/19px ${FONT.text}`, color: C.night, marginTop: 2 }}>Trophy ceremony moves under the clubhouse roof; tent crew on the way.</div>
          </div>
        </div>
      </Row>
    </div>
  );
}
