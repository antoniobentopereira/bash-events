/*
 * The track's beat grid (docs/film-2.md, "Section by section"): bar 1 starts at 1.132 s, a bar is 1.951 s
 * (123 BPM, four beats). "B16.1" in the storyboard is bar(16, 1). Every time in the film comes from here.
 */
export const FPS = 30;
export const BAR_1 = 1.132;
export const BAR = 1.951;
export const BEAT = BAR / 4;

/** Seconds at bar `n`, beat `b` (1 to 4; 4.5 is the half-beat after beat 4). */
export const bar = (n: number, b = 1): number => BAR_1 + (n - 1) * BAR + (b - 1) * BEAT;

/** Seconds to the nearest frame. */
export const toFrame = (seconds: number): number => Math.round(seconds * FPS);

/** Frame at bar `n`, beat `b`. */
export const beatFrame = (n: number, b = 1): number => toFrame(bar(n, b));
