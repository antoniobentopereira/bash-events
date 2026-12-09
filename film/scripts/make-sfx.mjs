/*
 * The film's coded sound kit: every sound is synthesised here (our own code, so no licence to check) and
 * written as a 16-bit mono WAV to public/sfx/, with the time of each sound's peak in public/sfx/peaks.json
 * so the film can place a sound by its peak on the beat (craft rule 9). Run: npm run sfx
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RATE = 44100;
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "sfx");

/** Seeded random, so the kit is the same on every run. */
function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const buffer = (seconds) => new Float32Array(Math.round(seconds * RATE));
const sine = (f, t) => Math.sin(2 * Math.PI * f * t);

/** Adds a decaying sine partial starting at `at` seconds. */
function partial(buf, { at = 0, freq, gain, decay, attack = 0.002, drop = 0 }) {
  let phase = 0;
  for (let i = Math.round(at * RATE); i < buf.length; i++) {
    const t = i / RATE - at;
    const f = freq * (1 - drop * Math.min(1, t / 0.05));
    phase += (2 * Math.PI * f) / RATE;
    const env = Math.min(1, t / attack) * Math.exp(-t / decay);
    if (env < 1e-5 && t > attack) break;
    buf[i] += gain * env * Math.sin(phase);
  }
}

/** A resonant band-pass (state-variable filter) over white noise, its centre moving with time. */
function filteredNoise(buf, rnd, { centre, q, env }) {
  let low = 0;
  let band = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / RATE;
    const f = 2 * Math.sin((Math.PI * Math.min(centre(t), RATE / 6)) / RATE);
    const input = rnd() * 2 - 1;
    low += f * band;
    const high = input - low - (1 / q) * band;
    band += f * high;
    buf[i] += band * env(t);
  }
}

/** Soft limit, then scale so the loudest sample sits at -1 dBFS. */
function finish(buf) {
  for (let i = 0; i < buf.length; i++) buf[i] = Math.tanh(buf[i]);
  let max = 0;
  for (const s of buf) max = Math.max(max, Math.abs(s));
  const k = max > 0 ? 0.891 / max : 1;
  for (let i = 0; i < buf.length; i++) buf[i] *= k;
  const fade = Math.round(0.004 * RATE); // no click at the end
  for (let i = 0; i < fade; i++) buf[buf.length - 1 - i] *= i / fade;
  return buf;
}

/** The peak: the loudest 10 ms window, in seconds from the start of the file. */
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
  head.writeUInt16LE(1, 20); // PCM
  head.writeUInt16LE(1, 22); // mono
  head.writeUInt32LE(RATE, 24);
  head.writeUInt32LE(RATE * 2, 28);
  head.writeUInt16LE(2, 32);
  head.writeUInt16LE(16, 34);
  head.write("data", 36);
  head.writeUInt32LE(data.length, 40);
  return Buffer.concat([head, data]);
}

/* ---------- The kit ---------- */

const SOUNDS = {
  /** A UI tick: a short, bright glass blip (messages arriving, checks ticking). */
  tick() {
    const b = buffer(0.12);
    partial(b, { freq: 2300, gain: 0.8, decay: 0.018, attack: 0.0015 });
    partial(b, { freq: 4600, gain: 0.25, decay: 0.008, attack: 0.001 });
    return b;
  },
  /** A second tick a step higher, so runs of ticks don't sound like a machine gun. */
  "tick-high"() {
    const b = buffer(0.12);
    partial(b, { freq: 2750, gain: 0.8, decay: 0.016, attack: 0.0015 });
    partial(b, { freq: 5500, gain: 0.22, decay: 0.007, attack: 0.001 });
    return b;
  },
  /** A tap: a soft, rounder pop (a screen waking, a card landing). */
  tap() {
    const b = buffer(0.2);
    partial(b, { freq: 1150, gain: 0.9, decay: 0.035, attack: 0.002, drop: 0.35 });
    partial(b, { freq: 420, gain: 0.4, decay: 0.05, attack: 0.003 });
    return b;
  },
  /** A click: a button pressed, with a short noise snap over a low thump. */
  click() {
    const b = buffer(0.18);
    const rnd = random(7);
    filteredNoise(b, rnd, { centre: () => 4200, q: 1.2, env: (t) => 0.9 * Math.exp(-t / 0.004) });
    partial(b, { freq: 190, gain: 0.8, decay: 0.03, attack: 0.002, drop: 0.3 });
    partial(b, { freq: 1600, gain: 0.25, decay: 0.012, attack: 0.001 });
    return b;
  },
  /** A whoosh: noise through a sweeping band-pass, swelling to its peak at about 0.6 s, then gone fast. */
  whoosh() {
    const b = buffer(1.0);
    const rnd = random(11);
    const env = (t) => (t < 0.6 ? Math.pow(t / 0.6, 2.2) : Math.exp(-(t - 0.6) / 0.09)) * 0.5;
    filteredNoise(b, rnd, { centre: (t) => 250 + 2600 * Math.pow(Math.min(t, 0.7) / 0.7, 1.6), q: 2.2, env });
    return b;
  },
  /** The Guardian's ring: a clear, warm two-note bell with inharmonic partials, ringing out. */
  ring() {
    const b = buffer(2.4);
    for (const [at, root] of [[0, 784], [0.11, 1175]]) {
      partial(b, { at, freq: root, gain: 0.7, decay: 0.75, attack: 0.003 });
      partial(b, { at, freq: root * 2.01, gain: 0.3, decay: 0.4, attack: 0.002 });
      partial(b, { at, freq: root * 2.76, gain: 0.18, decay: 0.25, attack: 0.002 });
      partial(b, { at, freq: root * 5.4, gain: 0.08, decay: 0.08, attack: 0.001 });
    }
    return b;
  },
  /** Sparkle: sparklers catching, tiny high pings and crackles that thicken to a peak near 1.2 s. */
  sparkle() {
    const b = buffer(1.8);
    const rnd = random(23);
    for (let i = 0; i < 140; i++) {
      const at = 1.25 * Math.pow(rnd(), 0.6); // denser towards the peak
      const loud = 0.15 + 0.5 * (at / 1.25);
      if (rnd() < 0.6) partial(b, { at, freq: 3000 + rnd() * 5000, gain: loud * 0.5, decay: 0.012 + rnd() * 0.02, attack: 0.0008 });
      else filteredNoise(b, random(i + 100), { centre: () => 6000, q: 0.9, env: (t) => (t >= at && t < at + 0.004 ? loud : 0) });
    }
    filteredNoise(b, rnd, { centre: () => 7000, q: 0.7, env: (t) => 0.04 * Math.min(1, t / 1.2) * (t > 1.25 ? Math.exp(-(t - 1.25) / 0.2) : 1) });
    return b;
  },
  /** A riser: noise sweeping up and swelling for two seconds into its peak at the end (the packs before the drops). */
  riser() {
    const b = buffer(2.05);
    const rnd = random(31);
    const env = (t) => (t < 1.95 ? Math.pow(t / 1.95, 2.6) : Math.exp(-(t - 1.95) / 0.02)) * 0.45;
    filteredNoise(b, rnd, { centre: (t) => 300 + 5200 * Math.pow(Math.min(t, 1.95) / 1.95, 2), q: 3, env });
    partial(b, { at: 1.2, freq: 220, gain: 0.15, decay: 0.6, attack: 0.7 });
    return b;
  },
  /** The hit on a drop: a deep sub thump with a short bright snap. */
  hit() {
    const b = buffer(0.9);
    const rnd = random(37);
    partial(b, { freq: 62, gain: 1, decay: 0.28, attack: 0.002, drop: 0.25 });
    partial(b, { freq: 124, gain: 0.35, decay: 0.12, attack: 0.002 });
    filteredNoise(b, rnd, { centre: () => 2600, q: 0.8, env: (t) => 0.6 * Math.exp(-t / 0.02) });
    return b;
  },
  /** A stamp: a firm, dry thud on paper. */
  stamp() {
    const b = buffer(0.3);
    const rnd = random(41);
    partial(b, { freq: 140, gain: 0.9, decay: 0.045, attack: 0.001, drop: 0.4 });
    filteredNoise(b, rnd, { centre: () => 1400, q: 1, env: (t) => 0.7 * Math.exp(-t / 0.012) });
    return b;
  },
  /** A coin: two bright, slightly detuned metal partials (money moving in the Wallet). */
  coin() {
    const b = buffer(0.35);
    partial(b, { freq: 3950, gain: 0.6, decay: 0.07, attack: 0.001 });
    partial(b, { freq: 5310, gain: 0.35, decay: 0.05, attack: 0.001 });
    partial(b, { at: 0.045, freq: 4120, gain: 0.4, decay: 0.08, attack: 0.001 });
    return b;
  },
  /** An amber chime: a soft two-note fall (a check that needs attention), gentler than the Guardian's ring. */
  chime() {
    const b = buffer(0.9);
    partial(b, { freq: 1046, gain: 0.6, decay: 0.22, attack: 0.004 });
    partial(b, { at: 0.12, freq: 880, gain: 0.6, decay: 0.3, attack: 0.004 });
    partial(b, { at: 0.12, freq: 1760, gain: 0.12, decay: 0.12, attack: 0.002 });
    return b;
  },
  /** A paper slide: a short brushed noise, rising then gone (a card sliding in). */
  slide() {
    const b = buffer(0.4);
    const rnd = random(43);
    const env = (t) => (t < 0.22 ? Math.pow(t / 0.22, 1.5) : Math.exp(-(t - 0.22) / 0.04)) * 0.5;
    filteredNoise(b, rnd, { centre: (t) => 1800 + 2400 * (t / 0.4), q: 0.9, env });
    return b;
  },
  /** Crowd air: two seconds of a murmuring crowd outdoors (a band of noise, slowly breathing), for a world's life. */
  crowd() {
    const b = buffer(2.2);
    const rnd = random(47);
    const env = (t) => 0.22 * Math.min(1, t / 0.4) * Math.min(1, (2.2 - t) / 0.5) * (0.8 + 0.2 * Math.sin(t * 7.3) * Math.sin(t * 2.1));
    filteredNoise(b, rnd, { centre: (t) => 650 + 120 * Math.sin(t * 3.1), q: 0.7, env });
    return b;
  },
  /** A racket's pop: a hollow, short knock. */
  pop() {
    const b = buffer(0.2);
    const rnd = random(53);
    partial(b, { freq: 520, gain: 0.8, decay: 0.022, attack: 0.001, drop: 0.2 });
    partial(b, { freq: 1300, gain: 0.3, decay: 0.012, attack: 0.001 });
    filteredNoise(b, rnd, { centre: () => 3000, q: 1.5, env: (t) => 0.4 * Math.exp(-t / 0.005) });
    return b;
  },
};

mkdirSync(OUT, { recursive: true });
const peaks = {};
for (const [name, make] of Object.entries(SOUNDS)) {
  const buf = finish(make());
  writeFileSync(join(OUT, `${name}.wav`), wav(buf));
  peaks[name] = Number(peakOf(buf).toFixed(4));
}
writeFileSync(join(OUT, "peaks.json"), JSON.stringify(peaks, null, 2) + "\n");
console.log(peaks);
