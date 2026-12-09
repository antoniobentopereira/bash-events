/*
 * Motion helpers, all pure functions of time in seconds (no state between frames). Springs are closed-form
 * damped step responses, at most a slight overshoot (craft rule 5); the content swap blurs in and leaves
 * short and early (product-launch-motion's technique).
 */
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const easeInOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
export const easeOut = (u: number) => 1 - Math.pow(1 - u, 3);
export const easeIn = (u: number) => u * u * u;

/** A damped spring from 0 to 1, starting at time 0. `w` is its speed, `z` its damping (1: no overshoot). */
export function spring(tau: number, w = 14, z = 1): number {
  if (tau <= 0) return 0;
  if (z >= 1) {
    const x = w * tau;
    return 1 - Math.exp(-x) * (1 + x);
  }
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * tau) * (Math.cos(wd * tau) + ((z * w) / wd) * Math.sin(wd * tau));
}

/** Enter on a spring at `tin`, leave short and early at `tout`: opacity, blur (px) and a small lift. */
export function vis(t: number, tin: number, tout?: number, out = 0.14) {
  const e = spring(t - tin, 22, 1);
  const x = tout === undefined ? 0 : clamp((t - tout) / out);
  const xo = x * x;
  return { o: e * (1 - xo), blur: (1 - e) * 8 + xo * 8, dy: (1 - e) * 14 - xo * 10, e };
}

/** Piecewise keys [time, value], eased in and out between each pair; held before the first and after the last. */
export function keys(t: number, k: [number, number][], ease = easeInOut): number {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    const [t1, v1] = k[i];
    if (t <= t1) {
      const [t0, v0] = k[i - 1];
      return lerp(v0, v1, ease((t - t0) / (t1 - t0)));
    }
  }
  return k[k.length - 1][1];
}

/** A slow, smooth wander in [-1, 1] (sums of sines), so held frames stay alive (craft rule 8). */
export const drift = (t: number, seed = 0) => (Math.sin(t * 0.7 + seed) + Math.sin(t * 1.13 + seed * 2.1) * 0.6) / 1.6;

/**
 * Smooth keys [time, value]: a monotone cubic through every key (Fritsch-Carlson), so a camera passes
 * through its marks without stopping at each one; held before the first and after the last.
 */
export function smooth(t: number, k: [number, number][]): number {
  const n = k.length;
  if (t <= k[0][0]) return k[0][1];
  if (t >= k[n - 1][0]) return k[n - 1][1];
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) d.push((k[i + 1][1] - k[i][1]) / (k[i + 1][0] - k[i][0]));
  const m = k.map((_, i) => (i === 0 || i === n - 1 ? 0 : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2));
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const h = a * a + b * b;
    if (h > 9) {
      const s = 3 / Math.sqrt(h);
      m[i] = s * a * d[i];
      m[i + 1] = s * b * d[i];
    }
  }
  let i = 0;
  while (t > k[i + 1][0]) i++;
  const [t0, v0] = k[i];
  const [t1, v1] = k[i + 1];
  const hgt = t1 - t0;
  const u = (t - t0) / hgt;
  const u2 = u * u;
  const u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * v0 + (u3 - 2 * u2 + u) * hgt * m[i] + (-2 * u3 + 3 * u2) * v1 + (u3 - u2) * hgt * m[i + 1];
}
