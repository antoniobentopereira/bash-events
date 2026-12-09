/*
 * The film's recurring reveal: the red line draws a world in wireframe, part by part, then a wipe crosses it from
 * the back corner to the front and the wireframe becomes the realistic room behind it, in about one bar.
 * Pure functions of time in seconds.
 */
import { clamp, easeInOut } from "../motion.ts";

export type RevealTiming = {
  /** When the line starts drawing, and how long each part takes (the storyboard: a part a bar). */
  drawFrom: number;
  perPart: number;
  /** How many parts are drawn one after another. */
  parts: number;
  /** When the wipe starts, and how long it takes to cross (about one bar). */
  wipeFrom: number;
  wipeFor: number;
};

/** How much of part `i` the line has drawn, 0 to 1. */
export const drawn = (r: RevealTiming, i: number, t: number) => easeInOut(clamp((t - r.drawFrom - i * r.perPart) / r.perPart));

/**
 * Where the wipe is: the realistic room shows where X + Z (three.js metres) is below this, the wireframe above it.
 * Before the wipe it sits behind the hall's back corner; after it, past its front (another world gives its own
 * `from` and `to`).
 */
export const WIPE_FROM = 2;
export const WIPE_TO = 58;
export const wipe = (r: RevealTiming, t: number, from = WIPE_FROM, to = WIPE_TO) => from + (to - from) * easeInOut(clamp((t - r.wipeFrom) / r.wipeFor));
