/*
 * The voice-over (docs/film-2.md, "Voice-over script"): where each line starts and how long its take is.
 * Until Antonio's ElevenLabs takes arrive, the film uses a stand-in from Windows' speech engine
 * (scripts/make-scratch-voice.ps1), never released. When the takes arrive: save them as
 * public/voice/line-<n>.mp3, set TAKES to "elevenlabs", and update each line's `length` (and `at`, if the
 * take sits better elsewhere); the music's ducking follows these numbers.
 */
export const TAKES: "scratch" | "elevenlabs" = "scratch";

export const voiceFile = (n: number) => (TAKES === "scratch" ? `voice/scratch/line-${n}.wav` : `voice/line-${n}.mp3`);

export const VOICE = [
  { n: 1, at: 1.3, length: 2.3, text: "Sofia is turning fifteen." },
  { n: 2, at: 3.6, length: 7.06, text: "Her mother, Ana, has two hundred and fifty guests, a budget, a phone full of quotes, and nobody to call." },
  { n: 3, at: 11.2, length: 2.61, text: "So her agent hands it all to Bash." },
];
