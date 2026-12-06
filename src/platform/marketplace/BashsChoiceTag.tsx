import { Sparkles } from "lucide-react";
import type { BashsChoice } from "../../data";

/** The red sticker riding a card's top edge: Bash's Choice and its match score. */
export function BashsChoiceTag({ choice }: { choice: BashsChoice }) {
  return (
    <p className="bashs-choice-tag">
      <Sparkles size={14} className="bashs-choice-spark" aria-hidden="true" />
      Bash's Choice
      <span className="bashs-choice-match">
        <span className="numbers">{choice.match}%</span> match
      </span>
    </p>
  );
}

/** "Why Bash picked it": the match reason. */
export function BashsChoiceReason({ choice }: { choice: BashsChoice }) {
  return (
    <p className="bashs-choice-reason">
      <span className="bashs-choice-reason-label">Why Bash picked it</span>
      {choice.reason}
    </p>
  );
}
