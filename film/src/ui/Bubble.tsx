import { C, FONT } from "../theme";

export const BUBBLE_FONT = 15;
export const BUBBLE_LINE = 20;
export const BUBBLE_PAD = 9;
/** Wider than this many characters, a bubble wraps to two lines (the text box is 196 px). */
const CHARS_PER_LINE = 25;

export const bubbleLines = (text: string) => (text.length > CHARS_PER_LINE ? 2 : 1);
export const bubbleHeight = (text: string) => bubbleLines(text) * BUBBLE_LINE + BUBBLE_PAD * 2;

/** A chat bubble: theirs white on the left, Ana's mist on the right, Clash Grotesk text (Switzer only sets numbers). */
export function Bubble({ text, mine, style }: { text: string; mine?: boolean; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        maxWidth: 214,
        padding: `${BUBBLE_PAD}px 13px`,
        borderRadius: 18,
        borderBottomLeftRadius: mine ? 18 : 6,
        borderBottomRightRadius: mine ? 6 : 18,
        background: mine ? C.mist : C.white,
        color: C.night,
        font: `500 ${BUBBLE_FONT}px/${BUBBLE_LINE}px ${FONT.text}`,
        boxShadow: "0 4px 14px rgba(5, 10, 30, 0.35)",
        ...style,
      }}
    >
      {text}
    </div>
  );
}
