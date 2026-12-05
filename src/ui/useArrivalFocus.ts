import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * A link can land on part of a screen: `<Link to=... state={{ focus: key }} data-focus={key}>`. The
 * screen gives that part's heading this ref (with tabIndex={-1}); on arrival it scrolls into view
 * and takes focus. Smooth scroll, instant under reduced motion.
 */
export function useArrivalFocus<T extends HTMLElement>(key: string) {
  const target = useRef<T>(null);
  const { state: arrival } = useLocation();
  useEffect(() => {
    if (arrival?.focus === key) scrollToAndFocus(target.current, "center");
  }, [arrival, key]);
  return target;
}

/** Scroll a part of the screen into view and move focus to it: smooth, instant under reduced motion. */
export function scrollToAndFocus(element: HTMLElement | null, block: ScrollLogicalPosition = "start"): void {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  element?.scrollIntoView({ block, behavior: reduce ? "auto" : "smooth" });
  element?.focus({ preventScroll: true });
}
