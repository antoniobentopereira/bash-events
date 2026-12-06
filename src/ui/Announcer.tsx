import { useSyncExternalStore } from "react";

// One polite status message for screen readers: screens call `announce` after an action that changes
// the event state (a contract requested, the Wallet funded), so the change is heard as well as seen.

let message = "";
const listeners = new Set<() => void>();

/** Say one short sentence to screen readers, e.g. `announce("Wallet funded.")`. */
export function announce(text: string): void {
  // Repeating the same sentence still has to be heard: clear first, then set it on the next frame.
  message = "";
  listeners.forEach((listener) => listener());
  requestAnimationFrame(() => {
    message = text;
    listeners.forEach((listener) => listener());
  });
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The hidden live region; rendered once, at the root of the app (the Site and the Platform share it). */
export function Announcer() {
  const text = useSyncExternalStore(subscribe, () => message);
  return (
    <p className="visually-hidden" role="status" aria-live="polite">
      {text}
    </p>
  );
}
