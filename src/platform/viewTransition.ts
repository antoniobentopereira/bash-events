import { flushSync } from "react-dom";

/** Whether screen changes can use the browser's native View Transitions (not under reduced motion). */
export function canTransition(): boolean {
  return !!document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Runs a screen change (a `navigate()` call) inside a native View Transition, so the old content fades
 * out and the new one eases in, the same for a click and for a move the code makes (the Tour's Next
 * and Back). The change renders synchronously inside it. Instant where View Transitions are not
 * available and under reduced motion.
 */
export function withViewTransition(change: () => void): void {
  if (!canTransition()) {
    change();
    return;
  }
  document.startViewTransition(() => flushSync(change));
}
