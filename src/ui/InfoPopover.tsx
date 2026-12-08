import { Info } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { announce } from "./Announcer";

/** The Bash terms a small info popover explains, wherever they appear (spec: Info popovers). */
export const TERM_INFO = {
  Sinal:
    "The deposit that reserves a feature, asked by some suppliers once they confirm. It counts toward the price, and paying it makes the feature Ready.",
  "Payment rule":
    "When a supplier must be paid, set by the supplier: before the party, at the start, after it, or split in two halves.",
  "Payment mode":
    "How due payments leave your Wallet, and your choice: Automatic, Ask me first, or Pay everything now.",
  "Named Guardian":
    "The person accountable for your event. Events over about R$ 50.000 get a named Guardian, who knows your event, sends tips and takes your chat or call.",
} as const;

export type InfoTerm = keyof typeof TERM_INFO;

/**
 * A small "i" button after a term that opens a short explanation. A native popover: it opens by
 * click, tap, Enter or Space, and closes on Escape, a second press or a press anywhere else. Its text
 * follows the button in reading order and is also announced when it opens.
 */
export function InfoPopover({ term }: { term: InfoTerm }) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const popover = panel.current;
    if (!popover) return;
    // Sits under the button, kept inside the window; follows it while the page scrolls.
    function place() {
      const anchor = button.current?.getBoundingClientRect();
      if (!anchor || !popover) return;
      const width = popover.offsetWidth;
      const left = Math.min(Math.max(8, anchor.left - 12), window.innerWidth - width - 8);
      const below = anchor.bottom + 6;
      const fitsBelow = below + popover.offsetHeight < window.innerHeight - 8;
      popover.style.left = `${left}px`;
      popover.style.top = `${fitsBelow ? below : Math.max(8, anchor.top - popover.offsetHeight - 6)}px`;
    }
    // Scroll and resize are listened to only while it is open: a page has many of these buttons.
    function stopFollowing() {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    }
    function onToggle(event: Event) {
      const isOpen = (event as ToggleEvent).newState === "open";
      setOpen(isOpen);
      if (!isOpen) return stopFollowing();
      place();
      window.addEventListener("scroll", place, true);
      window.addEventListener("resize", place);
      announce(`${term}: ${TERM_INFO[term]}`);
    }
    popover.addEventListener("toggle", onToggle);
    return () => {
      popover.removeEventListener("toggle", onToggle);
      stopFollowing();
    };
  }, [term]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="info-button"
        popoverTarget={id}
        aria-expanded={open}
        aria-controls={id}
        aria-label={`What is ${term === "Named Guardian" ? "a named Guardian" : `a ${term.toLowerCase()}`}?`}
      >
        <Info size={14} aria-hidden="true" />
      </button>
      <span ref={panel} id={id} popover="auto" className="info-popover">
        <strong>{term}</strong> {TERM_INFO[term]}
      </span>
    </>
  );
}
