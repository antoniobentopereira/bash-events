import { Compass, X } from "lucide-react";
import { useState } from "react";
import { useTour } from "../tour/tourStore";

/** Closed once, it stays closed until the page is loaded again (no storage: the Demo keeps nothing). */
let dismissed = false;

/**
 * A short welcome when the Platform opens: it points up at Take the tour and says this is a demo.
 * Its only button is the close circle. It steps aside for good once the Tour starts.
 */
export function WelcomeCard() {
  const tour = useTour();
  const [open, setOpen] = useState(!dismissed);

  if (tour.mode !== "off") dismissed = true;
  if (!open || dismissed) return null;

  function close() {
    dismissed = true;
    setOpen(false);
  }

  return (
    <aside className="welcome-card" aria-labelledby="welcome-card-title">
      <button type="button" className="welcome-card-close" onClick={close} aria-label="Close the welcome note">
        <X size={16} strokeWidth={2.5} aria-hidden="true" />
      </button>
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
