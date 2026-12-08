import { ChevronDown, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { DAYS_BEFORE_PARTY } from "../data";
import { formatLongDate } from "../dates";
import {
  PAYMENT_DATES,
  advanceTo,
  awaitingConfirmation,
  canJumpToPartyDay,
  confirmFeature,
  everySupplierConfirms,
  getToday,
} from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { startOver, useTour } from "../tour/tourStore";
import { announce } from "../ui/Announcer";
import { DemoButton } from "../ui/DemoButton";
import { scrollToAndFocus } from "../ui/useArrivalFocus";

/** The Demo control's panel and the phone Menu sheet, so other screens can open them (openDemoControl). */
export const DEMO_PANEL_ID = "demo-control-panel";
export const MENU_SHEET_ID = "platform-menu";
/** The idPrefix of the helpers in the top bar panel and in the phone Menu sheet. */
export const TOP_BAR_HELPERS = "top-bar";
export const SHEET_HELPERS = "sheet-demo";
const confirmHeadingId = (idPrefix: string) => `${idPrefix}-confirm`;

/**
 * Opens the demo's helpers where they live and moves focus to Supplier confirms: the top bar panel
 * on desktop, the Menu sheet on phones (where the pill is hidden).
 */
export function openDemoControl(): void {
  const panel = document.getElementById(DEMO_PANEL_ID);
  const pill = document.querySelector<HTMLElement>(".demo-control > button");
  if (panel && pill && pill.offsetParent !== null) {
    panel.showPopover();
    document.getElementById(confirmHeadingId(TOP_BAR_HELPERS))?.focus();
    return;
  }
  const sheet = document.getElementById(MENU_SHEET_ID);
  if (sheet instanceof HTMLDialogElement) {
    sheet.showModal();
    scrollToAndFocus(document.getElementById(confirmHeadingId(SHEET_HELPERS)));
  }
}

/** The dates "today" can jump to by hand (the Tour's time jump drives time on its own). */
const JUMP_DATES = [
  { date: PAYMENT_DATES.beforeParty, label: `${DAYS_BEFORE_PARTY} days before` },
  { date: PAYMENT_DATES.partyDay, label: "Party day" },
];
const startOverHeadingId = (idPrefix: string) => `${idPrefix}-start-over`;

/**
 * The Demo control in the top bar: a dashed "demo" pill that opens a small panel with the demo's
 * helpers (Jump to date, Supplier confirms). A native popover: Escape, a second press or a press
 * anywhere else closes it. Hidden on phones, where the same helpers sit at the bottom of the Menu.
 */
export function DemoControl() {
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
        popoverTarget={DEMO_PANEL_ID}
        aria-expanded={open}
        aria-controls={DEMO_PANEL_ID}
      >
        {/* The tag repeats the button's word, so it stays out of the name: the button is named "Demo", as it reads (WCAG 2.5.3). */}
        <span className="demo-tag" aria-hidden="true">
          demo
        </span>
        Demo
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div ref={panel} id={DEMO_PANEL_ID} popover="auto" className="demo-popover" role="group" aria-label="Demo helpers">
        <DemoHelpers idPrefix={TOP_BAR_HELPERS} />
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
  const touring = useTour().mode === "on";
  const today = getToday(state);
  const waiting = awaitingConfirmation(state);
  // Never a party with nothing planned (critique F12): Party day waits, with its reason under the buttons.
  const partyDayBlocked = today < PAYMENT_DATES.partyDay && !canJumpToPartyDay(state);
  const partyDayReasonId = `${idPrefix}-party-day-reason`;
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
      {/* The Tour and the visitor never pull the event in two directions (critique F14). */}
      {touring && <p className="demo-helpers-locked">The Tour is driving; exit it to use the Demo control.</p>}
      <fieldset className="demo-helpers-fields" disabled={touring}>
      <section aria-labelledby={`${idPrefix}-jump`}>
        <h2 id={`${idPrefix}-jump`} ref={jumpHeading} tabIndex={-1} className="demo-helpers-heading">
          Jump to date
        </h2>
        <div className="demo-helpers-row">
          {JUMP_DATES.map(({ date, label }) => {
            const blocked = date === PAYMENT_DATES.partyDay && partyDayBlocked;
            return (
              <DemoButton
              key={date}
              disabled={date <= today || blocked}
              aria-describedby={blocked ? partyDayReasonId : undefined}
              onClick={() => {
                act(advanceTo, date);
                announceAndRefocus(`Today is now ${formatLongDate(date)}.`, jumpHeading);
              }}
            >
              <span>
                {label}: {formatLongDate(date)}
              </span>
            </DemoButton>
            );
          })}
        </div>
        {partyDayBlocked && (
          <p id={partyDayReasonId} className="demo-helpers-empty">
            Party day opens once something is booked.
          </p>
        )}
        {/* Every date already passed: say why the buttons are off, and the way back (critique 4c F17). */}
        {JUMP_DATES.every(({ date }) => date <= today) && (
          <p className="demo-helpers-empty">The party has passed. Start over to plan it again.</p>
        )}
      </section>
      <section aria-labelledby={confirmHeadingId(idPrefix)}>
        <h2 id={confirmHeadingId(idPrefix)} ref={confirmHeading} tabIndex={-1} className="demo-helpers-heading">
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
      <StartOver idPrefix={idPrefix} />
      </fieldset>
    </div>
  );
}

/**
 * Start over (critique F12): back to the Agent's draft without reloading. One inline confirm in the
 * panel itself (a dialog would close the popover under it); focus moves to the confirm and back.
 */
function StartOver({ idPrefix }: { idPrefix: string }) {
  const [asking, setAsking] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const cancelButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (asking) cancelButton.current?.focus();
  }, [asking]);

  /** Back to the plain button, focus on it once it is rendered again. */
  function cancel() {
    setAsking(false);
    requestAnimationFrame(() => startButton.current?.focus());
  }

  return (
    <section aria-labelledby={startOverHeadingId(idPrefix)}>
      <h2 id={startOverHeadingId(idPrefix)} ref={heading} tabIndex={-1} className="demo-helpers-heading">
        Start over
      </h2>
      {asking ? (
        <div className="demo-helpers-confirm" role="group" aria-labelledby={`${idPrefix}-start-over-question`}>
          <p id={`${idPrefix}-start-over-question`}>Go back to the Agent's draft? Everything done since is undone.</p>
          <div className="demo-helpers-row demo-helpers-actions">
            <button ref={cancelButton} type="button" className="btn-small" onClick={cancel}>
              Cancel
            </button>
            <DemoButton
              onClick={() => {
                startOver();
                setAsking(false);
                announce("Back to the Agent's draft.");
                heading.current?.focus();
              }}
            >
              Start over
            </DemoButton>
          </div>
        </div>
      ) : (
        <DemoButton ref={startButton} onClick={() => setAsking(true)}>
          <RotateCcw size={14} aria-hidden="true" />
          Back to the Agent's draft
        </DemoButton>
      )}
    </section>
  );
}
