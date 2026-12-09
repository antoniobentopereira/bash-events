import { vis } from "../motion";
import { C, FONT } from "../theme";

/**
 * A line of the film's type (craft rule 6): Clash, sentence case, small and low on the left; it arrives on a spring
 * at `from` and leaves short and early at `to`. `size` is in px; `bottom` is the line's distance from the frame's bottom edge.
 */
export function Title({ t, from, to, text, size = 40, x = 72, bottom = 64, colour = C.white }: { t: number; from: number; to: number; text: string; size?: number; x?: number; bottom?: number; colour?: string }) {
  if (t < from - 0.01 || t > to + 0.2) return null;
  const v = vis(t, from, to - 0.14, 0.14);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        bottom,
        font: `600 ${size}px/1.1 ${FONT.text}`,
        color: colour,
        whiteSpace: "nowrap",
        opacity: v.o,
        filter: v.blur > 0.05 ? `blur(${v.blur}px)` : undefined,
        transform: `translateY(${v.dy}px)`,
        // A soft shadow so the line reads over a lit world (not a glow: rule 6 keeps the glow to the wordmark).
        textShadow: "0 2px 18px rgba(8, 12, 30, 0.55)",
      }}
    >
      {text}
    </div>
  );
}
