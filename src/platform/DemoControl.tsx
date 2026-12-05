import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { DAYS_BEFORE_PARTY } from "../data";
import { formatLongDate } from "../dates";
import {
  PAYMENT_DATES,
  advanceTo,
  awaitingConfirmation,
  confirmFeature,
  everySupplierConfirms,
  getToday,
} from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { announce } from "../ui/Announcer";
import { DemoButton } from "../ui/DemoButton";

/** The dates "today" can jump to, until the Tour's time jump drives time (4c). */
const JUMP_DATES = [
  { date: PAYMENT_DATES.beforeParty, label: `${DAYS_BEFORE_PARTY} days before` },
  { date: PAYMENT_DATES.partyDay, label: "Party day" },
];

/**
 * The Demo control in the top bar: a dashed "demo" pill that opens a small panel with the demo's
 * helpers (Jump to date, Supplier confirms). A native popover: Escape, a second press or a press
 * anywhere else closes it. Hidden on phones, where the same helpers sit at the bottom of the Menu.
 */
export function DemoControl() {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const popover = panel.current;
    if (!popover) return;
    // Hangs under the pill, its right edge lined up with the pill's, kept inside the window.
    function place() {
      const anchor = button.current?.getBoundingClientRect();
      if (!anchor || !popover) return;
      const left = Math.min(Math.max(8, anchor.right - popover.offsetWidth), window.innerWidth - popover.offsetWidth - 8);
      popover.style.left = `${left}px`;
      popover.style.top = `${anchor.bottom + 8}px`;
    }
    function onToggle(event: Event) {
      const isOpen = (event as ToggleEvent).newState === "open";
      setOpen(isOpen);
      if (isOpen) place();
    }
    popover.addEventListener("toggle", onToggle);
    window.addEventListener("resize", place);
    return () => {
      popover.removeEventListener("toggle", onToggle);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <div className="demo-control">
      <button
        ref={button}
        type="button"
        className="btn-demo btn-demo-on-dark"
        popoverTarget={id}
        aria-expanded={open}
        aria-controls={id}
      >
        <span className="demo-tag">demo</span>
        Demo
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div ref={panel} id={id} popover="auto" className="demo-popover" role="group" aria-label="Demo helpers">
        <DemoHelpers idPrefix="top-bar" />
      </div>
    </div>
  );
}

/**
 * The demo's helpers, in the top bar panel and in the phone Menu: they drive the demo, standing in
 * for time passing and for suppliers answering on their side of the Platform.
 */
export function DemoHelpers({ idPrefix }: { idPrefix: string }) {
  const state = useEventState();
  const today = getToday(state);
  const waiting = awaitingConfirmation(state);
  const jumpHeading = useRef<HTMLHeadingElement>(null);
  const confirmHeading = useRef<HTMLHeadingElement>(null);

  /** The pressed button leaves the list or turns disabled, so focus moves to its group's heading. */
  function announceAndRefocus(message: string, heading: RefObject<HTMLHeadingElement | null>) {
    announce(message);
    heading.current?.focus();
  }

  return (
    <div className="demo-helpers">
      <p className="demo-helpers-note">
        <span className="demo-tag">demo</span>
        Stand-ins that drive the demo, not part of Bash.
      </p>
      <section aria-labelledby={`${idPrefix}-jump`}>
        <h2 id={`${idPrefix}-jump`} ref={jumpHeading} tabIndex={-1} className="demo-helpers-heading">
          Jump to date
        </h2>
        <div className="demo-helpers-row">
          {JUMP_DATES.map(({ date, label }) => (
            <DemoButton
              key={date}
              disabled={date <= today}
              onClick={() => {
                act(advanceTo, date);
                announceAndRefocus(`Today is now ${formatLongDate(date)}.`, jumpHeading);
              }}
            >
              <span>
                {label}: {formatLongDate(date)}
              </span>
            </DemoButton>
          ))}
        </div>
      </section>
      <section aria-labelledby={`${idPrefix}-confirm`}>
        <h2 id={`${idPrefix}-confirm`} ref={confirmHeading} tabIndex={-1} className="demo-helpers-heading">
          Supplier confirms
        </h2>
        {waiting.length === 0 ? (
          <p className="demo-helpers-empty">No contract is awaiting confirmation.</p>
        ) : (
          <>
            {waiting.length > 1 && (
              <DemoButton
                  onClick={() => {
                  act(everySupplierConfirms);
                  announceAndRefocus(`${waiting.length} suppliers confirmed.`, confirmHeading);
                }}
              >
                <span>
                  All <span className="numbers">{waiting.length}</span> confirm
                </span>
              </DemoButton>
            )}
            <ul className="demo-helpers-list">
              {waiting.map((feature) => (
                <li key={feature.id}>
                  <span>
                    <span className="demo-helpers-feature">{feature.name}</span>
                    <span className="demo-helpers-supplier">{feature.choiceName}</span>
                  </span>
                  <DemoButton
                          aria-label={`${feature.name}: supplier confirms`}
                    onClick={() => {
                      act(confirmFeature, feature.id);
                      announceAndRefocus(`${feature.name}: the supplier confirmed.`, confirmHeading);
                    }}
                  >
                    confirms
                  </DemoButton>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}
