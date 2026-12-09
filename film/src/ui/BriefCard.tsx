import { vis } from "../motion";
import { C, FONT } from "../theme";

export const CARD = { w: 380, h: 236 };

type Row = { at: number; node: React.ReactNode };

/**
 * The brief Ana's agent hands to Bash, as a Platform card: each row arrives on its own beat (`rows`'
 * times), and the Send button presses at `pressAt`.
 */
export function BriefCard({ t, x, y, appear, rows, buttonAt, pressAt }: { t: number; x: number; y: number; appear: number; rows: number[]; buttonAt: number; pressAt: number }) {
  const card = vis(t, appear);
  const press = Math.exp(-Math.pow((t - pressAt) / 0.07, 2));
  const sent = t >= pressAt;
  const content: Row[] = [
    { at: rows[0], node: <div style={{ font: `500 13px/18px ${FONT.text}`, color: C.muted }}>Brief from Ana's agent</div> },
    { at: rows[1], node: <div style={{ font: `600 27px/32px ${FONT.text}`, color: C.night, marginTop: 6 }}>Sofia's festa de 15 anos</div> },
    { at: rows[2], node: <div style={{ font: `500 17px/24px ${FONT.text}`, color: C.night, marginTop: 10 }}><span style={{ fontFamily: FONT.numbers }}>250</span> guests · Barra da Tijuca</div> },
    { at: rows[3], node: <div style={{ font: `500 17px/24px ${FONT.numbers}`, color: C.night, fontVariantNumeric: "tabular-nums" }}><span style={{ fontFamily: FONT.text }}>Budget</span> R$ 130.000</div> },
  ];
  const button = vis(t, buttonAt);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: CARD.w,
        height: CARD.h,
        padding: "22px 24px",
        boxSizing: "border-box",
        borderRadius: 16,
        background: C.white,
        boxShadow: "0 18px 50px rgba(3, 7, 22, 0.55)",
        opacity: card.o,
        filter: card.blur > 0.05 ? `blur(${card.blur}px)` : undefined,
        transform: `translateY(${card.dy}px) scale(${0.94 + 0.06 * card.e})`,
        transformOrigin: "0 50%",
      }}
    >
      {content.map((r, i) => {
        const v = vis(t, r.at);
        return (
          <div key={i} style={{ opacity: v.o, transform: `translateY(${v.dy * 0.6}px)`, filter: v.blur > 0.05 ? `blur(${v.blur * 0.6}px)` : undefined }}>
            {r.node}
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 24,
          bottom: 22,
          height: 36,
          padding: "0 18px",
          borderRadius: 18,
          background: sent ? "var(--action-hover)" : C.red,
          color: C.white,
          font: `600 15px/36px ${FONT.text}`,
          opacity: button.o,
          transform: `translateY(${button.dy * 0.6}px) scale(${1 - press * 0.06})`,
        }}
      >
        Send to Bash
      </div>
    </div>
  );
}
