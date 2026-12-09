/*
 * Ticket 80a's test of the garden wedding, its storyboard shots one after another at their real lengths:
 *   shot 11 (B20.1 to B22.1, 3.9 s), "Verified in person": the red line draws the garden for Clara and Rafael's
 *     brief while four Marketplace cards drop in on the beats, each pinned to what it supplies; then the camera
 *     comes down behind the last row as the garden turns real;
 *   shot 12 (B22.1 to B24.1, 3.9 s), "The aisle": the last guests sit as the couple come down the aisle, the rows
 *     turning to follow; on B23.1 the camera has landed on clip C2's start frame and the clip cuts in for the bar.
 * The world's clock runs so that the cut falls on C2's start frame (TIMES.c2Start).
 */
import { Video } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { bar, toFrame } from "../beats";
import { toScreen, type CameraKey } from "../festa/cameras";
import type { RevealTiming } from "../festa/reveal";
import { clamp } from "../motion";
import { C } from "../theme";
import { MARKET_CARD, MarketCard, type MarketSupplier } from "../ui/MarketCard";
import { shot11, shot12, SHOT12_CUT } from "./cameras";
import { ARCH, CEREMONY, GROUND, MARQUEE, TABLES, TIMES } from "./layout";
import { WeddingCanvas } from "./Wedding";

export const SHOT11 = { start: 0, length: bar(22) - bar(20) };
export const SHOT12 = { start: SHOT11.length, length: bar(24) - bar(22) };
export const WEDDING_TEST_SECONDS = SHOT12.start + SHOT12.length;
/** Where clip C2 cuts in (B23.1), in the test's seconds. */
export const CUT = SHOT12.start + SHOT12.length * SHOT12_CUT;
/** The world's clock is the test's plus this: the cut lands on C2's start frame. */
export const WORLD_OFFSET = TIMES.c2Start - CUT;

/** The camera at test time `s`. */
export function cameraAt(s: number): CameraKey {
  return s < SHOT12.start ? shot11((s - SHOT11.start) / SHOT11.length) : shot12(Math.min(1, (s - SHOT12.start) / SHOT12.length));
}

/**
 * Shot 11's reveal, in world time: a part of the garden a beat and a bit (the garden and the arch, the chairs, the
 * marquee and the tables) in the first bar, then the wipe through the second as the camera comes down.
 */
const BEAT = (bar(21) - bar(20)) / 4;
export const REVEAL: RevealTiming = { drawFrom: WORLD_OFFSET + 0.05, perPart: 0.62, parts: 3, wipeFrom: WORLD_OFFSET + 4 * BEAT, wipeFor: 1.8 };

/** The four cards, on the beats of the first bar, each pinned to what it supplies. */
const CARDS: { supplier: MarketSupplier; anchor: [number, number, number]; beat: number }[] = [
  { supplier: { category: "Decoration and scenography", name: "Casa Botânica Décor", rating: 4.9, choice: true }, anchor: [ARCH.x, ARCH.top + 0.2, (ARCH.y0 + ARCH.y1) / 2], beat: 1 },
  { supplier: { category: "Furniture and lounges", name: "Mobília Festa Locações", rating: 4.8 }, anchor: [(CEREMONY.firstRow + CEREMONY.lastRow) / 2, GROUND + 1, CEREMONY.aisleY - 3], beat: 2 },
  { supplier: { category: "Tents", name: "Tenda Forte", rating: 4.8 }, anchor: [(MARQUEE.x0 + MARQUEE.x1) / 2, MARQUEE.pole + MARQUEE.ridge, (MARQUEE.y0 + MARQUEE.y1) / 2], beat: 3 },
  { supplier: { category: "Buffet", name: "Sabor de Quintal", rating: 4.9 }, anchor: [(TABLES[1].x0 + TABLES[1].x1) / 2, TABLES[1].z1 + 0.3, (TABLES[1].y0 + TABLES[1].y1) / 2], beat: 4 },
];
/** The cards leave as the camera starts down, a little apart, so the view behind the last row is clear. */
const CARDS_LEAVE = 5.6 * BEAT;
const CARD_X = 52;
const CARD_Y = 150;
const CARD_GAP = 122;

/** When card `i` (on `beat`) drops in, and when it leaves. */
const cardTimes = (beat: number, i: number) => ({ appear: beat * BEAT - 0.08, leave: CARDS_LEAVE + i * 0.08 });

/** The cards and their pins at test time `s`. */
export function Cards({ s }: { s: number }) {
  const { width, height } = useVideoConfig();
  if (s > CARDS_LEAVE + 1) return null;
  const key = cameraAt(s);
  return (
    <>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {CARDS.map((c, i) => {
          const { appear, leave } = cardTimes(c.beat, i);
          const on = clamp((s - appear) / 0.25) * (1 - clamp((s - leave) / 0.2));
          const p = toScreen(key, c.anchor, width, height);
          if (on <= 0 || !p.front) return null;
          const from = { x: CARD_X + MARKET_CARD.w, y: CARD_Y + i * CARD_GAP + MARKET_CARD.h / 2 };
          return (
            <g key={i} opacity={on}>
              <line x1={from.x} y1={from.y} x2={from.x + (p.x - from.x) * on} y2={from.y + (p.y - from.y) * on} stroke={C.white} strokeOpacity={0.7} strokeWidth={1.5} />
              <circle cx={p.x} cy={p.y} r={5} fill={C.white} />
              <circle cx={p.x} cy={p.y} r={10} fill="none" stroke={C.white} strokeOpacity={0.5} strokeWidth={1.5} />
            </g>
          );
        })}
      </svg>
      {CARDS.map((c, i) => (
        <MarketCard key={i} t={s} x={CARD_X} y={CARD_Y + i * CARD_GAP} {...cardTimes(c.beat, i)} supplier={c.supplier} />
      ))}
    </>
  );
}

export const WeddingTest = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = frame / fps;
  return (
    <AbsoluteFill>
      <WeddingCanvas t={s + WORLD_OFFSET} frame={frame} camera={(w) => cameraAt(w - WORLD_OFFSET)} reveal={REVEAL} />
      <Cards s={s} />
      <Sequence from={toFrame(CUT)}>
        <Video src={staticFile("clips/c2-aisle.mp4")} muted />
      </Sequence>
    </AbsoluteFill>
  );
};
