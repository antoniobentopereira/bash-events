/*
 * The Site's look, imported rather than copied: its tokens (night blue, Bash red, the cursors' teal and
 * yellow...), its self-hosted fonts and the Hero world's palette (--hw-*), straight from ../src/styles.
 * Colours are used as CSS variables, so a token changed on the Site changes the film too.
 */
import "../../src/styles/tokens.css";
import "../../src/styles/fonts.css";
import "../../src/styles/hero-world.css";
import { cancelRender, continueRender, delayRender } from "remotion";

// The render waits for the fonts, so no frame is ever drawn in a fallback face.
const fonts = delayRender("The Site's fonts");
Promise.all(
  ['600 20px "Clash Grotesk"', '500 20px "Clash Grotesk"', '500 20px "Switzer"', '600 20px "Switzer"', '800 20px "M PLUS Rounded 1c"'].map((f) =>
    document.fonts.load(f),
  ),
).then(
  () => continueRender(fonts),
  (err) => cancelRender(err),
);

export const C = {
  night: "var(--night-blue)",
  red: "var(--bash-red)",
  mist: "var(--mist)",
  world: "var(--world-blue)",
  teal: "var(--teal)",
  yellow: "var(--yellow)",
  pink: "var(--pink)",
  peach: "var(--peach)",
  white: "var(--white)",
  muted: "var(--grey-600)",
  /** The phone's glass: night blue a step lighter, with a breath of world blue. */
  glass: "color-mix(in srgb, var(--world-blue) 9%, color-mix(in srgb, var(--mist) 6%, var(--night-blue)))",
};

/** The crowd's colours (the Hero world's dots). */
export const CROWD = [C.teal, C.yellow, C.pink, C.peach, C.world];

export const FONT = {
  text: "var(--font-text)",
  numbers: "var(--font-numbers)",
  wordmark: "var(--font-wordmark)",
};
