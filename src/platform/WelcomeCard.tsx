import { Compass, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTour } from "../tour/tourStore";

/** Closed once, it stays closed until the page is loaded again (no storage: the Demo keeps nothing). */
let dismissed = false;
/** Shrunk to its pill once, it stays a pill across screens until the page is loaded again. */
let shrunk = false;

/** How long the full card shows before it shrinks to a pill by itself (critique F21). */
const SHRINK_AFTER_MS = 8000;

/**
 * A short welcome when the Platform opens: it points up at Take the tour and says this is a demo. So it never
 * covers a screen opened from a link (the 3D Studio), it shrinks to a small pill under Take the tour after about
 * 8 s or the visitor's first click elsewhere; the pill opens it again (critique F21). The grey close circle closes
 * it. It steps aside for good once the Tour starts.
 */
export function WelcomeCard() {
  const tour = useTour();
  const [open, setOpen] = useState(!dismissed);
  const [compact, setCompact] = useState(shrunk);
  const card = useRef<HTMLElement>(null);

  if (tour.mode !== "off") dismissed = true;
  const showing = open && !dismissed;

  function shrink() {
    shrunk = true;
    setCompact(true);
  }

  // The full card shrinks by itself after a while (only the first time), or on a click anywhere else.
  useEffect(() => {
    if (!showing || compact) return;
    const timer = shrunk ? 0 : window.setTimeout(shrink, SHRINK_AFTER_MS);
    const onPress = (event: PointerEvent) => {
      if (!card.current?.contains(event.target as Node)) shrink();
    };
    document.addEventListener("pointerdown", onPress, true);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("pointerdown", onPress, true);
    };
  }, [showing, compact]);

  if (!showing) return null;

  function close() {
    dismissed = true;
    setOpen(false);
  }

  const closeButton = (
    <button type="button" className="welcome-card-close" onClick={close} aria-label="Close the welcome note">
      <X size={16} strokeWidth={2.5} aria-hidden="true" />
    </button>
  );

  if (compact)
    return (
      <aside ref={card} className="welcome-pill" aria-label="Welcome to Bash">
        <button type="button" className="welcome-pill-open" onClick={() => setCompact(false)} aria-expanded="false">
          <Compass size={16} aria-hidden="true" className="welcome-card-icon" />
          Welcome to Bash
        </button>
        {closeButton}
      </aside>
    );

  return (
    <aside ref={card} className="welcome-card" aria-labelledby="welcome-card-title">
      {closeButton}
      <h2 id="welcome-card-title" className="welcome-card-title">
        Welcome to Bash
      </h2>
      <p>
        <Compass size={16} aria-hidden="true" className="welcome-card-icon" />
        <span>
          New here? Click <strong>Take the tour</strong>, up in the top bar: it follows Ana as she plans her daughter's 15th birthday party, step by step.
        </span>
      </p>
      <p className="welcome-card-note">
        This is a demo. Some features are here only to illustrate the idea. Feel free to click around and explore. We hope you like it!
      </p>
    </aside>
  );
}
