import { Sparkles } from "lucide-react";
import type { BashsChoice } from "../../data";

/** The red sticker riding a card's top edge. No match score: its "why" is the reason line (critique 4c F23). */
export function BashsChoiceTag() {
  return (
    <p className="bashs-choice-tag">
      <Sparkles size={14} className="bashs-choice-spark" aria-hidden="true" />
      Bash's Choice
    </p>
  );
}

/**
 * "Why Bash picked it": the match reason, on a solid red tint with the Bash's Choice sparkle. Never dashed: a dashed
 * edge means demo (ticket 65 F10).
 */
export function BashsChoiceReason({ choice }: { choice: BashsChoice }) {
  return (
    <p className="bashs-choice-reason">
      <span className="bashs-choice-reason-label">
        <Sparkles size={14} aria-hidden="true" />
        Why Bash picked it
      </span>
      {choice.reason}
    </p>
  );
}
