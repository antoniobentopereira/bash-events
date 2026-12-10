/*
 * The film's real UI sounds (ticket 84, Antonio's note from 83: the coded beeps were too high and too thin). Each
 * sound below is taken from one of the three packs Antonio downloaded, converted to a 44.1 kHz mono WAV, its
 * leading silence cut, levelled like the coded kit (loudest sample at -1 dBFS), and its peak measured into
 * public/sfx/peaks.json, so the film places it by its peak on the beat (craft rule 9).
 *
 * Licences (read 2026-12-09; the list is also in docs/film-2.md, "The sound kit"):
 *   kenney: Kenney, Interface Sounds 1.0, CC0. Written to public/sfx/ and committed.
 *   modern: Romain Raynal, Open Sounds, Modern UI Vol.1: free in films, no credit needed, the files must not be
 *           redistributed. Written to public/sfx/local/, which git ignores.
 *   swish:  Swish Swoosh, Free UI Click Sound Effects Pack: Antonio has agreement to use it; not shared either,
 *           so also public/sfx/local/.
 * A render therefore needs this script run once on the machine (as the music needs its file).
 *
 * Run: npm run kit   (the packs are looked for in ~/Downloads, or in the folder named by SOUND_PACKS)
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RATE = 44100;
const HERE = dirname(fileURLToPath(import.meta.url));
const SFX = join(HERE, "..", "public", "sfx");
const LOCAL = join(SFX, "local");
const DOWNLOADS = process.env.SOUND_PACKS ?? join(homedir(), "Downloads");

const PACKS = {
  kenney: { dir: "kenney_interface-sounds/Audio", committed: true },
  modern: { dir: "Modern UI Vol.1/Modern UI Vol.1", committed: false },
  swish: { dir: "Free UI Click Sound Effects Pack/Free UI Click Sound Effects Pack/AUDIO", committed: false },
};

/**
 * The kit: the film's name for each sound, its pack and file, and how many semitones it is moved (by resampling,
 * so a sound pitched up is also a little shorter, as a real one would be).
 */
const KIT = [
  // Messages arriving, checks ticking, beat cuts: a warm liquid pop (about 0.9 kHz, where the old tick was 2.3).
  { name: "tick", pack: "swish", file: "Pop/SFX_UI_Click_Organic_Pop_Liquid_Thick_Generic_1.wav" },
  // Its partner, so runs of ticks are not a machine gun (Ana's own messages): a mallet pop.
  { name: "tick-high", pack: "swish", file: "Pop/SFX_UI_Click_Designed_Pop_Mallet_Open_1.wav" },
  // A screen waking, a card landing, a Marketplace card dropping in.
  { name: "tap", pack: "kenney", file: "drop_003.ogg" },
  // The Send button.
  { name: "click", pack: "swish", file: "Pop/SFX_UI_Click_Designed_Pop_Open_2.wav" },
  // Money moving in the Wallet: a round bubble click.
  { name: "coin", pack: "modern", file: "UI_Click_Bubble-001.wav" },
  // A check that needs attention (the Studio's amber sound check).
  { name: "chime", pack: "modern", file: "UI_Notif_Soft_Modern-004.wav" },
  // A check passing, a problem solved, Juliana's tick.
  { name: "check", pack: "kenney", file: "confirmation_001.ogg" },
  // The rain alert reaching Marina (shot 13).
  { name: "alert", pack: "modern", file: "UI_Notif_Soft_Modern-001.wav" },
  // Shot 4's bottle filling: one water drop, a semitone higher for each supplier booked (14).
  ...Array.from({ length: 14 }, (_, i) => ({ name: `fill-${i + 1}`, pack: "kenney", file: "drop_002.ogg", semitones: i - 3 })),
];

/** Remotion's own ffmpeg (installed with @remotion/cli), so nothing else is needed. */
function ffmpeg() {
  const base = join(HERE, "..", "node_modules", "@remotion");
  for (const d of readdirSync(base)) {
    if (!d.startsWith("compositor-")) continue;
    for (const exe of ["ffmpeg.exe", "ffmpeg"]) if (existsSync(join(base, d, exe))) return join(base, d, exe);
  }
  throw new Error("Remotion's ffmpeg was not found: run npm install in film/");
}

/**
 * A pack file as 44.1 kHz mono floats, pitched by `semitones`, its leading silence cut (below -50 dBFS). Remotion's
 * ffmpeg writes only WAV, so it is read back from the WAV's data chunk.
 */
function decode(bin, path, semitones = 0) {
  const k = Math.pow(2, semitones / 12);
  const filters = [`aresample=${RATE}`, ...(semitones ? [`asetrate=${Math.round(RATE * k)}`, `aresample=${RATE}`] : [])];
  const out = execFileSync(bin, ["-v", "error", "-i", path, "-af", filters.join(","), "-ac", "1", "-c:a", "pcm_s16le", "-f", "wav", "-"], { maxBuffer: 64 << 20 });
  let at = 12;
  while (out.toString("latin1", at, at + 4) !== "data") {
    if (at + 8 > out.length) throw new Error(`No audio data in ffmpeg's output for ${path}`);
    at += 8 + out.readUInt32LE(at + 4);
  }
  const data = out.subarray(at + 8);
  const n = Math.floor(data.length / 2);
  const all = new Float32Array(n);
  for (let i = 0; i < n; i++) all[i] = data.readInt16LE(i * 2) / 32768;
  const floor = Math.pow(10, -50 / 20);
  const first = all.findIndex((s) => Math.abs(s) > floor);
  return all.subarray(Math.max(0, first));
}

/** Level as the coded kit: the loudest sample at -1 dBFS, a 4 ms fade at the end. */
function level(src) {
  const buf = Float32Array.from(src);
  let max = 0;
  for (const s of buf) max = Math.max(max, Math.abs(s));
  const k = max > 0 ? 0.891 / max : 1;
  for (let i = 0; i < buf.length; i++) buf[i] *= k;
  const fade = Math.min(buf.length, Math.round(0.004 * RATE));
  for (let i = 0; i < fade; i++) buf[buf.length - 1 - i] *= i / fade;
  return buf;
}

/** The peak: the loudest 10 ms window, in seconds from the start (as make-sfx.mjs measures). */
function peakOf(buf) {
  const win = Math.round(0.01 * RATE);
  let best = 0;
  let at = 0;
  let sum = 0;
  for (let i = 0; i < buf.length; i++) {
    sum += buf[i] * buf[i];
    if (i >= win) sum -= buf[i - win] * buf[i - win];
    if (sum > best) {
      best = sum;
      at = i - win / 2;
    }
  }
  return Math.max(0, at) / RATE;
}

function wav(buf) {
  const data = Buffer.alloc(buf.length * 2);
  buf.forEach((s, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s)) * 32767), i * 2));
  const head = Buffer.alloc(44);
  head.write("RIFF", 0);
  head.writeUInt32LE(36 + data.length, 4);
  head.write("WAVEfmt ", 8);
  head.writeUInt32LE(16, 16);
  head.writeUInt16LE(1, 20);
  head.writeUInt16LE(1, 22);
  head.writeUInt32LE(RATE, 24);
  head.writeUInt32LE(RATE * 2, 28);
  head.writeUInt16LE(2, 32);
  head.writeUInt16LE(16, 34);
  head.write("data", 36);
  head.writeUInt32LE(data.length, 40);
  return Buffer.concat([head, data]);
}

const bin = ffmpeg();
mkdirSync(LOCAL, { recursive: true });
const peaksFile = join(SFX, "peaks.json");
const peaks = existsSync(peaksFile) ? JSON.parse(readFileSync(peaksFile, "utf8")) : {};
const local = [];
for (const s of KIT) {
  const pack = PACKS[s.pack];
  const src = join(DOWNLOADS, pack.dir, s.file);
  if (!existsSync(src)) throw new Error(`Missing ${src}: download the pack, or set SOUND_PACKS to the folder that holds it`);
  const buf = level(decode(bin, src, s.semitones));
  writeFileSync(join(pack.committed ? SFX : LOCAL, `${s.name}.wav`), wav(buf));
  peaks[s.name] = Number(peakOf(buf).toFixed(4));
  if (!pack.committed) local.push(s.name);
}
writeFileSync(peaksFile, JSON.stringify(peaks, null, 2) + "\n");
// Which sounds live in local/ (the film's <Sfx> looks there for them).
writeFileSync(join(SFX, "local.json"), JSON.stringify(local, null, 2) + "\n");
console.log(Object.fromEntries(KIT.map((s) => [s.name, peaks[s.name]])));
