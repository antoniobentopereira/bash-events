/*
 * Ticket 82a's test: its two pulled-back shots at their real lengths, one after the other.
 *   Shot 14 (B28.1 to B31.1, three bars), "Every one": from where shot 13 leaves the tennis open at dusk, the camera
 *     pulls back and up over the city at night; the Guardians' white ticks land on the lit venues on the beats,
 *     more each bar; on B30.1 Ana's festa, a wireframe in the middle, gets Juliana's ("Checked by Juliana ·
 *     Guardian"). The "110,000 events a year" figure and shot 15's pack are ticket 84's.
 *   Shot 19 (B35.1 to B36.1, one bar), "All at once": from where shot 18 leaves the convention, up and back until
 *     the four worlds lie on their night stage, the festa a wireframe in the middle; on B35.3 the push down into
 *     it as it turns real, landing on shot 20's first framing.
 * Between them the test cuts (shots 15 to 18 are the film's); both run on the film's clock.
 */
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { BAR, bar, BEAT } from "../beats";
import { toScreen } from "../festa/cameras";
import { clamp } from "../motion";
import { shot19, tiltAt } from "../stage/cameras";
import { StageCanvas, type StageClocks } from "../stage/Stage";
import { TIMES as WEDDING_TIMES } from "../wedding/layout";
import { C } from "../theme";
import { GuardianTick } from "../ui/GuardianTick";
import { shot14 } from "./cameras";
import { CityCanvas } from "./City";
import { VENUES, type Venue } from "./plan";
import { JULIANA_UNTIL, placeTicks, type Tick } from "./ticks";

const SHOT14 = { from: bar(28), to: bar(31) };
const SHOT19 = { from: bar(35), to: bar(36) };
export const CITY_TEST_SECONDS = SHOT14.to - SHOT14.from + (SHOT19.to - SHOT19.from);

/** Test seconds to film seconds. */
const filmTime = (s: number) => (s < SHOT14.to - SHOT14.from ? SHOT14.from + s : SHOT19.from + s - (SHOT14.to - SHOT14.from));

const cityCamera = (t: number) => shot14(clamp((t - SHOT14.from) / (SHOT14.to - SHOT14.from)));
const stageCamera = (t: number) => shot19(clamp((t - SHOT19.from) / (SHOT19.to - SHOT19.from)));

/** The tennis crew set off in shot 13 (its world clock is the film's from B24.1). */
const TENNIS_ZERO = bar(24);
const CITY_CLOCKS = { tennis: (t: number) => t - TENNIS_ZERO };
const STAGE_CLOCKS: StageClocks = {
  festa: (t) => t,
  convention: (t) => t - bar(34),
  tennis: (t) => t - TENNIS_ZERO,
  wedding: (t) => WEDDING_TIMES.afterC2 + (t - bar(24)),
};
/** The festa on the stage: drawn long ago, turned real from B35.3 in two beats; the cake on B36.3 (shot 20). */
const STAGE_FESTA = { reveal: { drawFrom: 0, perPart: 0.1, parts: 4, wipeFrom: bar(35, 3), wipeFor: 2 * BEAT }, cakeAt: bar(36, 3) };

const W = 1280;
const H = 720;
const onScreen = (v: Venue, t: number) => {
  const p = toScreen(cityCamera(t), [v.x, v.y, v.z], W, H);
  return { ...p, inside: p.front && p.x > 60 && p.x < W - 60 && p.y > 60 && p.y < H - 140 };
};
const TICKS: Tick[] = placeTicks(onScreen);

export const CityTest = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = frame / fps;
  const t = filmTime(s);
  if (t >= SHOT19.from) {
    const u = (t - SHOT19.from) / (SHOT19.to - SHOT19.from);
    return (
      <AbsoluteFill style={{ background: C.night }}>
        <StageCanvas t={t} frame={frame} camera={stageCamera} clocks={STAGE_CLOCKS} festa={STAGE_FESTA} tilt={tiltAt(u)} />
      </AbsoluteFill>
    );
  }
  const key = cityCamera(t);
  return (
    <AbsoluteFill style={{ background: C.night }}>
      <CityCanvas t={t} frame={frame} camera={cityCamera} clocks={CITY_CLOCKS} crewFrom={0} />
      {TICKS.map((k) => {
        const v = VENUES[k.venue];
        const p = toScreen(key, [v.x, v.y, v.z], W, H);
        if (!p.front) return null;
        const juliana = v.kind === "festa";
        return <GuardianTick key={k.venue} t={t} at={k.at} x={p.x} y={p.y} scale={juliana ? 1 : 0.62} label={juliana && t < JULIANA_UNTIL ? "Checked by Juliana · Guardian" : undefined} />;
      })}
    </AbsoluteFill>
  );
};
