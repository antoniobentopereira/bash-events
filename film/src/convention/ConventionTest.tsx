/*
 * Ticket 81a's test of the convention, its storyboard shots one after another at their real lengths (one bar
 * each, from B32.1):
 *   shot 16 (B32.1 to B33.1), "10,000 a day": the drop's "10,000" on night blue for a beat (a stand-in: the drop
 *     graphic is ticket 84's), then the whole convention from high above while the red line draws the halls;
 *   shot 17 (B33.1 to B34.1), one cut a beat: "Plan." the line drawing the expo floor; "See." the main stage
 *     turning real as the wipe crosses it, the beams sweeping; "Contract." and "Pay." on night blue (stand-ins: their cards are 83's and 84's);
 *   shot 18 (B34.1 to B35.1), "Run.": clip C3 for two beats, then from the clip's framing the camera pulls back
 *     fast and out through the roof over the whole convention, alive; check-in counts up to 8,412 of 10,000.
 * The world's clock is 0 at B34.1 (clip C3's start frame).
 */
import { Video } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BAR, BEAT, toFrame } from "../beats";
import type { CameraKey } from "../festa/cameras";
import type { RevealTiming } from "../festa/reveal";
import { clamp, vis } from "../motion";
import { C, FONT } from "../theme";
import { CheckInCard } from "../ui/CheckInCard";
import { shot16, shot17plan, shot17see, shot18, SHOT18_CUT } from "./cameras";
import { ConventionCanvas } from "./Convention";

export const CONVENTION_TEST_SECONDS = 3 * BAR;
/** Test seconds to world seconds: the world's 0 is shot 18's start (B34.1). */
const WORLD = -2 * BAR;

/** The shots, in test seconds, each with its camera (0 to 1 across its own span) and what lies over it. */
type Passage = { from: number; to: number; camera?: (u: number) => CameraKey; word?: string; blue?: boolean };
const PASSAGES: Passage[] = [
  { from: 0, to: BEAT, blue: true },
  { from: BEAT, to: BAR, camera: shot16 },
  { from: BAR, to: BAR + BEAT, camera: shot17plan, word: "Plan." },
  { from: BAR + BEAT, to: BAR + 2 * BEAT, camera: shot17see, word: "See." },
  { from: BAR + 2 * BEAT, to: BAR + 3 * BEAT, blue: true, word: "Contract." },
  { from: BAR + 3 * BEAT, to: 2 * BAR, blue: true, word: "Pay." },
  { from: 2 * BAR, to: 3 * BAR, camera: shot18 },
];
const passageAt = (s: number) => PASSAGES.find((p) => s >= p.from && s < p.to) ?? PASSAGES[PASSAGES.length - 1];

/**
 * The reveal in world time: the line draws the halls over shot 16's last three beats and the expo floor through
 * "Plan."; on "See." the wipe crosses from the stage's back corner and the Studio's view turns real in the beat
 * (the film's other reveals take a bar; here the storyboard gives it one beat).
 */
const REVEAL: RevealTiming = { drawFrom: BEAT + WORLD, perPart: BAR / 2, parts: 2, wipeFrom: BAR + BEAT + WORLD, wipeFor: BEAT * 0.85 };
/** Where C3 cuts out (two beats into shot 18), in test seconds. */
const CLIP_OUT = 2 * BAR + SHOT18_CUT * BAR;

/** A single word low on the picture (Clash, sentence case), landing on its beat. */
function Word({ s, from, to, text, right }: { s: number; from: number; to: number; text: string; right?: boolean }) {
  if (s < from || s >= to) return null;
  const v = vis(s, from);
  return (
    <div
      style={{
        position: "absolute",
        ...(right ? { right: 96 } : { left: 72 }),
        bottom: 56,
        font: `600 88px/1 ${FONT.text}`,
        color: C.white,
        opacity: v.o,
        transform: `translateY(${v.dy}px)`,
        textShadow: "0 2px 22px rgba(8, 12, 30, 0.6)",
      }}
    >
      {text}
    </div>
  );
}

export const ConventionTest = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = frame / fps;
  const shot = passageAt(s);
  // The camera belongs to this frame's shot, so motion blur never smears across a cut.
  const camera = (w: number) => {
    const p = shot.camera ? shot : PASSAGES[1];
    return p.camera!(clamp((w - WORLD - p.from) / (p.to - p.from)));
  };
  return (
    <AbsoluteFill style={{ background: C.night }}>
      <ConventionCanvas t={s + WORLD} frame={frame} camera={camera} reveal={REVEAL} />
      {shot.blue && <AbsoluteFill style={{ background: C.night }} />}
      {s < BEAT && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", color: C.white, font: `800 300px/1 ${FONT.numbers}`, letterSpacing: -8 }}>
          10,000
          <div style={{ font: `600 40px/1 ${FONT.numbers}`, letterSpacing: 0, marginTop: 12 }}>a day</div>
        </AbsoluteFill>
      )}
      <Sequence from={toFrame(2 * BAR)} durationInFrames={toFrame(CLIP_OUT) - toFrame(2 * BAR)}>
        <Video src={staticFile("clips/c3-stage.mp4")} muted />
      </Sequence>
      {PASSAGES.filter((p) => p.word).map((p) => (
        <Word key={p.word} s={s} from={p.from} to={p.to} text={p.word!} />
      ))}
      <Word s={s} from={2 * BAR} to={3 * BAR + 1} text="Run." right />
      {s >= 2 * BAR && <CheckInCard t={s} x={40} y={720 - 160} appear={2 * BAR} count={BAR} from={8236} to={8412} of={10000} />}
    </AbsoluteFill>
  );
};
