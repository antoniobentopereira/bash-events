/*
 * Shots 11 and 12, B20.1 to B24.1 (38.2 to 46 s): the garden wedding of ticket 80a as its test plays it (the line
 * draws the garden for Clara and Rafael's brief, the Marketplace cards drop in on the beats, the garden turns real
 * as the camera comes down behind the last row; the aisle, and clip C2 from B23.1), plus what the film adds: the
 * brief the line carries in, the line of type, and the way out (B23.3 to B24.1): the camera rises into dusk and the
 * picture dims to night blue around one white dot, the Guardian, which shot 13 (ticket 84) picks up.
 */
import { Video } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { bar, toFrame } from "../beats";
import { clamp, easeInOut, easeOut, vis } from "../motion";
import { C, FONT } from "../theme";
import { Title } from "../ui/Title";
import { WeddingCanvas } from "../wedding/Wedding";
import { Cards, cameraAt, CUT, REVEAL, WORLD_OFFSET } from "../wedding/WeddingTest";

export const WEDDING_FROM = bar(20);
export const WEDDING_TO = bar(24);
/** Clip C2 cuts in on B23.1, as in the test. */
export const C2_AT = WEDDING_FROM + CUT;

/** The way out: from B23.3 the picture rises and dims; the dot is alone on night blue by B24.1. */
const DIM = { from: bar(23, 3), to: bar(24) };
/** Where the one white dot stays (screen px): in the front rows on the aisle's left, where shot 13 (84) picks it up. */
export const GUARDIAN_DOT = { x: 520, y: 438, at: bar(23, 4) - 0.1 };

/** Clara and Rafael's brief, carried in by the line (it leaves before the camera comes down). */
function Brief({ t }: { t: number }) {
  const v = vis(t, WEDDING_FROM + 0.12, bar(21, 3), 0.2);
  if (v.o <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute",
        right: 40,
        top: 40,
        width: 300,
        padding: "14px 18px",
        boxSizing: "border-box",
        borderRadius: 14,
        background: C.white,
        boxShadow: "0 14px 40px rgba(3, 7, 22, 0.5)",
        opacity: v.o,
        filter: v.blur > 0.05 ? `blur(${v.blur}px)` : undefined,
        transform: `translateY(${v.dy}px)`,
      }}
    >
      <div style={{ font: `500 12px/16px ${FONT.text}`, color: C.muted }}>Brief from Clara and Rafael's agent</div>
      <div style={{ font: `600 20px/26px ${FONT.text}`, color: C.night, marginTop: 4 }}>Garden wedding</div>
      <div style={{ font: `500 15px/22px ${FONT.text}`, color: C.night, marginTop: 4 }}>
        <span style={{ fontFamily: FONT.numbers }}>150</span> guests · Santa Teresa
      </div>
    </div>
  );
}

/** The rise into dusk and the dim, over clip C2 (a 2D rise: the picture sinks and grows a little as it darkens). */
function Dusk({ t }: { t: number }) {
  const d = easeInOut(clamp((t - DIM.from) / (DIM.to - DIM.from)));
  const dot = easeOut(clamp((t - GUARDIAN_DOT.at) / 0.25));
  if (d <= 0 && dot <= 0) return null;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, #2a2448 0%, ${C.night} 70%)`, opacity: d * 0.96 }} />
      {dot > 0 && (
        <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
          <circle cx={GUARDIAN_DOT.x} cy={GUARDIAN_DOT.y} r={6 * dot} style={{ fill: C.white }} />
        </svg>
      )}
    </AbsoluteFill>
  );
}

/**
 * `t` is the picture's clock; `filmTime` places clip C2 on the film's (pace.ts), where it plays at its own speed
 * (the WeddingTest composition has one clock, so the default changes nothing).
 */
export function WeddingShots({ t, frame, filmTime = (p) => p }: { t: number; frame: number; filmTime?: (p: number) => number }) {
  const s = t - WEDDING_FROM;
  const rise = easeInOut(clamp((t - DIM.from) / (DIM.to - DIM.from)));
  return (
    <AbsoluteFill>
      {t < C2_AT + 0.05 && <WeddingCanvas t={s + WORLD_OFFSET} frame={frame} camera={(w) => cameraAt(w - WORLD_OFFSET)} reveal={REVEAL} />}
      <Cards s={s} />
      <Brief t={t} />
      <Title t={t} from={WEDDING_FROM} to={bar(22)} text="Verified in person." bottom={36} />
      <Sequence from={toFrame(filmTime(C2_AT))} layout="none">
        <AbsoluteFill style={{ transform: `translateY(${rise * 40}px) scale(${1 + rise * 0.06})` }}>
          <Video src={staticFile("clips/c2-aisle.mp4")} muted />
        </AbsoluteFill>
      </Sequence>
      <Dusk t={t} />
    </AbsoluteFill>
  );
}
