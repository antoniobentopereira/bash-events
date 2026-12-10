/*
 * The whole film (BashFilm), 0 to 76.7 s (tickets 77a, 83 and 84):
 *   0 to 15 s, the opening (shots 1 to 3; opening/Opening.tsx), its line running off as the hats come in;
 *   14.8 to 30.4 s, the festa (shots 4 to 6; FestaShots.tsx): the swarm draws it, the 3D Studio, the pack;
 *   30.4 to 36.25 s, the riff drop (shots 7 to 9; Drop.tsx over TennisShots.tsx): "1,200", "Contract.", "Pay.";
 *   36.25 to 38.2 s, the open, live (shot 10): the club turns real onto clip C1's framing and C1 cuts in on B19.3;
 *     on B20.1 the red line sweeps across and wipes the clip away to the wedding (the bass goes out);
 *   38.2 to 46 s, the garden wedding (shots 11 and 12; WeddingShots.tsx), clip C2 from B23.1, then the dim to
 *     the Guardian's white dot;
 *   46 to 61.6 s, the quieter build (shots 13 to 15; GuardianShots.tsx): Marina answers for the tennis open at dusk,
 *     her ring spreads over the city at night, the Guardians' ticks, "110,000 events a year", the pack;
 *   61.6 to 67.5 s, the final drop (shots 16 to 18; FinalDrop.tsx): "10,000", the convention, Plan. See. Contract.
 *     Pay. Run., clip C3;
 *   67.5 to 76.7 s, the ending (shots 19 to 21; Finale.tsx): the four worlds on one stage, the festa's last build,
 *     clip C4 (the cake), the sparklers' light into the neon wordmark, held to the end of the track.
 * Every part is a pure function of the film's time `t`; each world's canvas is mounted only while it is on screen.
 */
import { Video } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, bar, toFrame } from "../beats";
import { clamp, easeIn, easeInOut } from "../motion";
import { OpeningSfx, Opening } from "../opening/Opening";
import { Music, Sfx, Voice, type SfxName } from "../sound";
import { C } from "../theme";
import { Title } from "../ui/Title";
import { Drop, DROP_TIMES } from "./Drop";
import { FESTA_FROM, FestaShots, FESTA_TO, STUDIO_CHECK_TIMES } from "./FestaShots";
import { C1_AT, LIVE, LiveOpen, Shot7Wire, SHOT7_WIRE } from "./TennisShots";
import { Finale, FINALE_FROM } from "./Finale";
import { FinalDrop, FINAL_FROM, FINAL_TIMES, FINAL_TO } from "./FinalDrop";
import { GuardianShots, GUARDIAN_FROM, GUARDIAN_TIMES, GUARDIAN_TO } from "./GuardianShots";
import { BOOKINGS, CITY_PACK_AT, FILM_END, GLOW_AT, MARINA, PACK_AT } from "./timeline";
import { C2_AT, WeddingShots, WEDDING_TO } from "./WeddingShots";


/** The line's sweep from clip C1 to the wedding, across B20.1. */
const SWEEP = { from: bar(20) - 0.2, to: bar(20) + 0.14 };
const sweepX = (t: number) => 1400 - 1520 * easeInOut(clamp((t - SWEEP.from) / (SWEEP.to - SWEEP.from)));

/** Clip C1 (shot 10) from B19.3, the camera pulling up and away as the bass goes out, wiped off by the line. */
function C1({ t }: { t: number }) {
  if (t < C1_AT - 0.01 || t > SWEEP.to + 0.05) return null;
  const pull = easeIn(clamp((t - bar(19, 4)) / (bar(20) - bar(19, 4) + 0.14)));
  const x = sweepX(t);
  const clip = t > SWEEP.from ? `polygon(0px 0px, ${x + 70}px 0px, ${x - 70}px 720px, 0px 720px)` : undefined;
  return (
    <AbsoluteFill style={{ clipPath: clip, background: C.night }}>
      <Sequence from={toFrame(C1_AT)} layout="none">
        <AbsoluteFill style={{ transform: `translateY(${pull * 36}px) scale(${1 - pull * 0.06})` }}>
          <Video src={staticFile("clips/c1-stand-take2.mp4")} muted />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
}

/** The red line crossing the frame from right to left on B20.1, carrying the film on to the next brief. */
function Sweep({ t }: { t: number }) {
  if (t < SWEEP.from || t > SWEEP.to) return null;
  const x = sweepX(t);
  return (
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      <line x1={x + 70} y1={0} x2={x - 70} y2={720} style={{ stroke: C.red, strokeWidth: 5, strokeLinecap: "round" }} />
    </svg>
  );
}

export function BashFilm() {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const shot7Out = 1 - clamp((t - SHOT7_WIRE.to) / 0.15);
  return (
    <AbsoluteFill style={{ background: C.night, overflow: "hidden" }}>
      {t >= FESTA_FROM && t < FESTA_TO && <FestaShots t={t} frame={frame} />}
      {t < FESTA_FROM + 0.5 && <Opening inFilm />}
      {t >= SHOT7_WIRE.from && shot7Out > 0 && (
        <AbsoluteFill style={{ opacity: shot7Out }}>
          <Shot7Wire t={t} frame={frame} />
        </AbsoluteFill>
      )}
      {t >= LIVE.from && t < LIVE.to + 0.04 && <LiveOpen t={t} frame={frame} />}
      {t >= SWEEP.from && t < WEDDING_TO && <WeddingShots t={t} frame={frame} />}
      {t >= GUARDIAN_FROM && t < GUARDIAN_TO && <GuardianShots t={t} frame={frame} />}
      {t >= FINAL_FROM && t < FINAL_TO && <FinalDrop t={t} frame={frame} />}
      {t >= FINALE_FROM && <Finale t={t} frame={frame} />}
      <C1 t={t} />
      {t >= DROP_TIMES.DROP && t < DROP_TIMES.OUT + 0.5 && <Drop t={t} />}
      <Title t={t} from={DROP_TIMES.WALLET_IN} to={bar(20)} text="Ticket money pays its 26 suppliers." />
      <Sweep t={t} />
      <FilmSound />
    </AbsoluteFill>
  );
}

/* ---------- The sound ---------- */

function FilmSound() {
  const checks = STUDIO_CHECK_TIMES;
  return (
    <>
      <Music hits={[DROP_TIMES.DROP, bar(17, 4), FINAL_FROM]} />
      <Voice until={FILM_END} />
      <OpeningSfx />
      {/* Shot 4: a drop for every supplier booked, a semitone higher each time (a bottle filling); the dive's whoosh. */}
      {BOOKINGS.map((at, i) => (
        <Sfx key={`b${i}`} name={`fill-${i + 1}` as SfxName} at={at} gain={0.5} />
      ))}
      <Sfx name="whoosh" at={bar(12)} gain={0.5} />
      {/* Shot 5: the Studio's checks, the amber chime, the green. */}
      <Sfx name="tick" at={checks.exits} gain={0.7} />
      <Sfx name="tick" at={checks.floor} gain={0.7} />
      <Sfx name="chime" at={checks.sound} gain={0.6} />
      <Sfx name="check" at={checks.soundFixed} gain={0.7} />
      {/* Shot 6 into the drop: the riser peaks on the pickup, the hit on the drop, a tick per beat cut. */}
      <Sfx name="riser" at={PACK_AT} gain={0.55} />
      <Sfx name="hit" at={DROP_TIMES.DROP} gain={0.8} />
      {[bar(16, 2), bar(16, 3), bar(16, 4)].map((at) => (
        <Sfx key={`c${at}`} name="tick" at={at} gain={0.6} />
      ))}
      {/* Shot 8: the card slides in, the stamp. Shot 9: the coin, then a coin click on each row paid. */}
      <Sfx name="slide" at={DROP_TIMES.CARD_FILL} gain={0.6} />
      <Sfx name="stamp" at={bar(17, 4)} gain={0.9} />
      <Sfx name="coin" at={DROP_TIMES.WALLET_IN} gain={0.7} />
      {DROP_TIMES.PAID_AT.map((at, i) => (
        <Sfx key={`p${i}`} name="coin" at={at + 0.01} gain={0.45} />
      ))}
      {/* Shot 10: the club's air as it turns real, the racket's pop as C1 cuts in; the line's whoosh out. */}
      <Sfx name="crowd" at={bar(19, 2)} gain={0.5} />
      <Sfx name="pop" at={C1_AT} gain={0.7} />
      <Sfx name="whoosh" at={bar(20)} gain={0.55} />
      {/* Shot 11: a soft drop for each Marketplace card. Shot 12: the string lights' shimmer as C2 cuts in. */}
      {[bar(20, 2), bar(20, 3), bar(20, 4), bar(21)].map((at) => (
        <Sfx key={`m${at}`} name="tap" at={at} gain={0.4} />
      ))}
      <Sfx name="sparkle" at={C2_AT} gain={0.25} />
      {/* Shot 13: the alert reaches Marina, her reply, solved, her ring. */}
      <Sfx name="alert" at={MARINA.alert} gain={0.7} />
      <Sfx name="tick-high" at={MARINA.reply} gain={0.6} />
      <Sfx name="check" at={MARINA.solved} gain={0.6} />
      <Sfx name="ring" at={MARINA.ring} gain={0.7} />
      {/* Shot 14: a soft tick for each Guardian's tick (quieter as they thicken), Juliana's check on the festa. */}
      {GUARDIAN_TIMES.ticks.map((k, i) =>
        k.juliana ? <Sfx key={`g${i}`} name="check" at={k.at} gain={0.8} /> : <Sfx key={`g${i}`} name={i % 2 ? "tick-high" : "tick"} at={k.at} gain={k.at < bar(29) ? 0.45 : k.at < bar(30) ? 0.35 : 0.25} />,
      )}
      {/* Shot 15: the dots lift as the hats come back; the riser peaks on the pickup. */}
      <Sfx name="whoosh" at={bar(31) + 0.1} gain={0.4} />
      <Sfx name="riser" at={CITY_PACK_AT} gain={0.55} />
      {/* Shots 16 to 18: the hit, a tick a beat cut, the rows, the contracts' slide and stamp, the Wallet's coins; the hall's air and the light-sweep. */}
      <Sfx name="hit" at={FINAL_FROM} gain={0.8} />
      {FINAL_TIMES.cuts.map((at) => (
        <Sfx key={`f${at}`} name="tick" at={at} gain={0.55} />
      ))}
      <Sfx name="tap" at={FINAL_TIMES.rows + 0.08} gain={0.5} />
      <Sfx name="slide" at={bar(33, 3) + 0.05} gain={0.5} />
      <Sfx name="stamp" at={FINAL_TIMES.stamp} gain={0.8} />
      {FINAL_TIMES.paid.map((at) => (
        <Sfx key={`w${at}`} name="coin" at={at} gain={0.4} />
      ))}
      <Sfx name="crowd" at={bar(34) + 0.5} gain={0.5} />
      <Sfx name="whoosh" at={bar(34, 3)} gain={0.5} />
      {/* Shot 19: the shimmer rising into the push, the build's click on B35.3. Shot 20: the sparklers' crackle, peaking on B37.1. */}
      <Sfx name="click" at={bar(35, 3)} gain={0.6} />
      <Sfx name="sparkle" at={bar(36)} gain={0.22} />
      <Sfx name="sparkle" at={GLOW_AT} gain={0.5} />
      {/* Shot 21: the neon's low hum under the tail. */}
      <Sfx name="hum" at={GLOW_AT + 0.9} gain={0.3} />
    </>
  );
}

