/*
 * The ending, shots 19 to 21, B35.1 to the end (67.5 to 76.7 s).
 *   19, "All at once": from where shot 18's pull back leaves the convention, up and back until the four worlds lie on
 *       their night stage (ticket 82a), Ana's festa a wireframe in the middle; on B35.3 the camera pushes down into it
 *       as it turns real (the film's last build) and lands on shot 20's first framing, which is clip C4's first frame;
 *   20, "Sofia's party": clip C4 (the cake) cuts in on B36.1 and runs on at a little over its speed, so the sparklers
 *       catch on B36.4 and blaze on B37.1;
 *   21, the wordmark: the sparklers' coral light gathers and settles into the neon wordmark on night blue (colour and
 *       position), which breathes as on the Site; "Every size, one place." from B38.1, "Voice: ElevenLabs" small; held
 *       to the end of the track (craft rule 12).
 * The wordmark is the Site's own: its class names and src/styles/wordmark.css (M PLUS Rounded 1c ExtraBold, the
 * --neon-* tokens), with its breath driven by the film's clock instead of a CSS animation.
 */
import "../../../src/styles/wordmark.css";
import { Video } from "@remotion/media";
import { AbsoluteFill, Freeze, staticFile } from "remotion";
import { BEAT, bar, FPS } from "../beats";
import { clamp, easeInOut, easeOut, lerp, vis } from "../motion";
import { shot19, tiltAt } from "../stage/cameras";
import { StageCanvas, type StageClocks } from "../stage/Stage";
import { C, FONT } from "../theme";
import { TIMES as WEDDING_TIMES } from "../wedding/layout";
import { PICTURE_END } from "./pace";
import { C4, c4Time, END_LINE_AT, GLOW_AT } from "./timeline";

export const FINALE_FROM = bar(35);
const SHOT19 = { from: bar(35), to: bar(36) };

/* ---------- Shot 19: the four worlds ---------- */

const stageCamera = (t: number) => shot19(clamp((t - SHOT19.from) / (SHOT19.to - SHOT19.from)));
/** Each world on its own clock, as the film left it: the festa on the film's, the convention's 0 on B34.1, the open at dusk from B24.1, the wedding after its aisle. */
const CLOCKS: StageClocks = {
  festa: (t) => t,
  convention: (t) => t - bar(34),
  tennis: (t) => t - bar(24),
  wedding: (t) => WEDDING_TIMES.afterC2 + (t - bar(24)),
};
/** The festa: drawn long ago, turned real from B35.3 in two beats (the push lands on B36.1). */
const FESTA = { reveal: { drawFrom: 0, perPart: 0.1, parts: 4, wipeFrom: bar(35, 3), wipeFor: 2 * BEAT }, cakeAt: bar(36, 3) };

/* ---------- Shot 20 into 21: the sparklers' light becomes the wordmark ---------- */

/** Where the sparklers burn in C4's frame (the cake's top, by B37.1), and where the wordmark sits. */
const SPARKS: [number, number] = [632, 222];
const MARK: [number, number] = [640, 322];
/** The clip dims to night blue as its light gathers (from B37.1). */
const DIM = { from: GLOW_AT - 0.05, to: GLOW_AT + 0.45 };

function C4Clip({ t }: { t: number }) {
  if (t < C4.at || t > DIM.to + 0.05) return null;
  const frame = Math.min(Math.round(c4Time(t) * FPS), Math.round(3.96 * FPS));
  return (
    <AbsoluteFill>
      <Freeze frame={frame}>
        <Video src={staticFile("clips/c4-cake.mp4")} muted />
      </Freeze>
    </AbsoluteFill>
  );
}

/** The coral light gathering at the sparklers and moving down into the wordmark, which it becomes. */
function Gather({ t }: { t: number }) {
  if (t < DIM.from || t > GLOW_AT + 1) return null;
  const grow = easeOut(clamp((t - DIM.from) / 0.3));
  const move = easeInOut(clamp((t - GLOW_AT) / 0.5));
  const fade = clamp((t - GLOW_AT - 0.35) / 0.5);
  const x = lerp(SPARKS[0], MARK[0], move);
  const y = lerp(SPARKS[1], MARK[1], move);
  const r = lerp(60, 240, move) * grow;
  return (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r * 0.6,
        width: 2 * r,
        height: 1.2 * r,
        borderRadius: "50%",
        background: "radial-gradient(closest-side, var(--neon-core) 0%, var(--neon-coral) 35%, color-mix(in srgb, var(--neon-coral-deep) 40%, transparent) 70%, transparent 100%)",
        opacity: grow * (1 - fade) * lerp(0.95, 0.5, move),
        mixBlendMode: "screen",
      }}
    />
  );
}

/** The Site's breath (3.6 s): 0 at the full glow, 1 at the softer low. */
const breath = (t: number) => 0.5 - 0.5 * Math.cos((2 * Math.PI * (t - GLOW_AT)) / 3.6);

/** The neon wordmark, the Site's own, breathing on the film's clock. */
function Wordmark({ t }: { t: number }) {
  if (t < GLOW_AT) return null;
  const on = easeOut(clamp((t - GLOW_AT - 0.12) / 0.5));
  const b = breath(t) * on;
  const halo = [lerp(0.02, 0.015, b), lerp(0.1, 0.06, b), lerp(0.3, 0.17, b)];
  return (
    <div style={{ position: "absolute", left: 0, width: 1280, top: MARK[1] - 84, textAlign: "center", opacity: on, transform: `scale(${lerp(0.94, 1, on)})`, transformOrigin: `${MARK[0]}px 84px` }}>
      <span className="wordmark wordmark-on-dark" role="img" aria-label="Bash" style={{ ["--wordmark-size" as string]: "168px" }}>
        <span
          className="wordmark-fill"
          aria-hidden="true"
          style={{
            WebkitTextStrokeColor: `color-mix(in srgb, #ffc4cf ${(b * 100).toFixed(1)}%, var(--neon-core))`,
            filter: `drop-shadow(0 0 ${halo[0]}em var(--neon-coral)) drop-shadow(0 0 ${halo[1]}em var(--neon-coral)) drop-shadow(0 0 ${halo[2]}em var(--neon-coral-deep))`,
          }}
        >
          bash
        </span>
      </span>
    </div>
  );
}

/** "Every size, one place." under the wordmark from B38.1, and the voice's credit, small. */
function EndLine({ t }: { t: number }) {
  if (t < END_LINE_AT) return null;
  const v = vis(t, END_LINE_AT);
  const credit = clamp((t - END_LINE_AT - 0.6) / 0.6);
  return (
    <>
      <div style={{ position: "absolute", left: 0, width: 1280, top: MARK[1] + 120, textAlign: "center", font: `500 40px/1.1 ${FONT.text}`, color: C.white, opacity: v.o, transform: `translateY(${v.dy}px)` }}>
        Every size, one place.
      </div>
      <div style={{ position: "absolute", right: 40, bottom: 32, font: `500 14px/18px ${FONT.text}`, color: C.mist, opacity: credit * 0.8 }}>Voice: ElevenLabs</div>
    </>
  );
}

export function Finale({ t, frame }: { t: number; frame: number }) {
  const u = (t - SHOT19.from) / (SHOT19.to - SHOT19.from);
  const dim = easeInOut(clamp((t - DIM.from) / (DIM.to - DIM.from)));
  // The last seconds: the picture fades only with the track's tail (the low end ringing out).
  const tail = 1 - clamp((t - (PICTURE_END - 0.5)) / 0.5) * 0.35;
  return (
    <AbsoluteFill style={{ background: C.night }}>
      {t < SHOT19.to + 0.02 && <StageCanvas t={t} frame={frame} camera={stageCamera} clocks={CLOCKS} festa={FESTA} tilt={tiltAt(u)} />}
      <C4Clip t={t} />
      {dim > 0 && <AbsoluteFill style={{ background: C.night, opacity: dim }} />}
      <AbsoluteFill style={{ opacity: tail }}>
        <Gather t={t} />
        <Wordmark t={t} />
        <EndLine t={t} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
