/*
 * Sound: the music with its ducking, the voice-over and the sound effects (real UI sounds from Antonio's packs and
 * our own coded ones; scripts/make-kit.mjs and make-sfx.mjs), each placed by its peak (craft rule 9). Times are seconds; the composition's frame rate turns them into frames.
 */
import { Audio } from "@remotion/media";
import { Sequence, staticFile } from "remotion";
import { FPS, toFrame } from "./beats";
import { clamp } from "./motion";
import peaks from "../public/sfx/peaks.json";
import local from "../public/sfx/local.json";
import { VOICE, voiceFile } from "./voice";

export type SfxName = keyof typeof peaks;

/** The real sounds from packs that may not be redistributed sit in sfx/local/ (git-ignored; scripts/make-kit.mjs). */
const LOCAL = new Set<string>(local);
const sfxFile = (name: SfxName) => `sfx/${LOCAL.has(name) ? "local/" : ""}${name}.wav`;

/** About -3 dB under full scale for the effects. */
const SFX_GAIN = 0.7;
const MUSIC = 0.9;
/** The music under the voice: about -8 dB below its own level. */
const MUSIC_UNDER_VOICE = 0.36;
const RAMP = 0.25;

/** One sound effect whose loudest moment lands at `at` seconds. */
export function Sfx({ name, at, gain = 1 }: { name: SfxName; at: number; gain?: number }) {
  const from = toFrame(at - peaks[name]);
  return (
    <Sequence from={from} layout="none" name={`${name} @ ${at.toFixed(2)} s`}>
      <Audio src={staticFile(sfxFile(name))} volume={SFX_GAIN * gain} />
    </Sequence>
  );
}

/** How far the music is ducked at time t: 1 in the clear, 0 fully under a voice line. */
function underVoice(t: number): number {
  let d = 0;
  for (const line of VOICE) {
    const end = line.at + line.length;
    const inRamp = clamp((t - (line.at - RAMP)) / RAMP);
    const outRamp = clamp((end + RAMP - t) / RAMP);
    d = Math.max(d, Math.min(inRamp, outRamp));
  }
  return d;
}

/** How far the music dips under a hit (craft rule 9): about -3 dB at the hit, back within 0.35 s. */
const HIT_DIP = 0.3;
const HIT_FOR = 0.35;
const underHits = (t: number, hits: number[]) => hits.reduce((d, at) => Math.max(d, t >= at - 0.02 && t < at + HIT_FOR ? 1 - Math.max(0, t - at) / HIT_FOR : 0), 0);

/**
 * Antonio's track from the start, ducked under the voice and dipped under the `hits` (seconds); `fadeOutAt` ends a
 * partial render cleanly.
 */
export function Music({ fadeOutAt, hits = [] }: { fadeOutAt?: number; hits?: number[] }) {
  return (
    <Audio
      src={staticFile("music/bash-launch-edit.mp3")}
      volume={(f) => {
        const t = f / FPS;
        const level = (MUSIC - (MUSIC - MUSIC_UNDER_VOICE) * underVoice(t)) * (1 - HIT_DIP * underHits(t, hits));
        return fadeOutAt === undefined ? level : level * clamp((fadeOutAt + 0.4 - t) / 0.4);
      }}
    />
  );
}

/** The voice-over lines that start before `until` seconds. */
export function Voice({ until = Infinity }: { until?: number }) {
  return (
    <>
      {VOICE.filter((l) => l.at < until).map((l) => (
        <Sequence key={l.n} from={toFrame(l.at)} layout="none" name={`voice ${l.n}`}>
          <Audio src={staticFile(voiceFile(l.n))} />
        </Sequence>
      ))}
    </>
  );
}
