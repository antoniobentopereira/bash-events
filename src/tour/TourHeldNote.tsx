import { Compass } from "lucide-react";
import type { ReactNode } from "react";

/**
 * What a screen shows in place of an action the Tour does at a later step (critique 4c F1): a quiet line, so a
 * click ahead of the script cannot leave the caption contradicting the screen. Exit the tour to do it now.
 */
export function TourHeldNote({ step, children }: { step: number; children?: ReactNode }) {
  return (
    <p className="tour-held">
      <Compass size={16} aria-hidden="true" />
      <span>{children ?? <>The tour comes to this at step <span className="numbers">{step}</span>.</>}</span>
    </p>
  );
}
