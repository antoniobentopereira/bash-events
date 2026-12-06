import { CalendarDays, Menu, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, type MouseEvent } from "react";
import { canTransition, withViewTransition } from "./viewTransition";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Wordmark } from "../brand/Wordmark";
import { ORGANISER_LABEL } from "../data";
import { formatLongDate } from "../dates";
import { getToday } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { TourButton, TourController } from "../tour/Tour";
import { DemoControl, DemoHelpers, MENU_SHEET_ID, SHEET_HELPERS } from "./DemoControl";
import { GuardianPanelProvider } from "./GuardianPanel";
import { Sidebar } from "./Sidebar";
import { WelcomeCard } from "./WelcomeCard";
import { PortraitAvatar } from "../visuals/SupplierPicture";

/** The Guardian panel is available from every Platform screen, so its provider wraps the whole shell. */
export default function PlatformShell() {
  return (
    <GuardianPanelProvider>
      <Shell />
    </GuardianPanelProvider>
  );
}

function Shell() {
  const today = getToday(useEventState());
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const sheet = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);

  // Choosing a screen in the phone sheet closes it; the dialog then returns focus to the menu button.
  useEffect(() => {
    sheet.current?.close();
  }, [pathname]);

  // A new screen opens at its top. A layout effect, so it runs before a screen's own arrival focus
  // (useArrivalFocus) and the Tour's ring scroll, which land on a part of the screen afterwards.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  /**
   * Screen changes inside the Platform use the browser's native View Transitions: a click on a
   * Platform link starts one and renders the new screen inside it. Instant under reduced motion,
   * in browsers without View Transitions, and for modified clicks (new tab and the like).
   */
  function onClick(event: MouseEvent) {
    const link = (event.target as HTMLElement).closest("a");
    const href = link?.getAttribute("href");
    if (!href?.startsWith("#/platform") || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!canTransition()) return;
    event.preventDefault();
    const to = href.slice(1);
    const state = link?.dataset.focus ? { focus: link.dataset.focus } : undefined;
    // A click on the current page replaces it, as a plain link would, instead of stacking history.
    withViewTransition(() => navigate(to, { state, replace: to === pathname }));
  }

  return (
    <div className="platform" onClick={onClick}>
      {/* A button, not an #anchor: hash routes would read the anchor as a page (audit N5). */}
      <button type="button" className="skip-link" onClick={() => main.current?.focus()}>
        Skip to content
      </button>
      <header className="platform-top-bar">
        <button
          type="button"
          className="btn btn-on-dark sidebar-menu-button"
          onClick={() => sheet.current?.showModal()}
          aria-haspopup="dialog"
        >
          <Menu size={16} aria-hidden="true" />
          Menu
        </button>
        <Link to="/platform">
          <Wordmark onDark small />
        </Link>
        <span className="top-bar-user">
          <PortraitAvatar id="ana" initials="AR" className="avatar-small" />
          {ORGANISER_LABEL}
        </span>
        <span className="today">
          <CalendarDays size={16} aria-hidden="true" />
          Today: <time dateTime={today}>{formatLongDate(today)}</time>
        </span>
        <DemoControl />
        <span className="tour-button-anchor">
          <TourButton />
          <WelcomeCard />
        </span>
        <Link to="/" className="top-bar-link">
          Sign out
        </Link>
      </header>
      <div className="platform-body">
        <aside className="platform-sidebar">
          <Sidebar idPrefix="sidebar" />
        </aside>
        <main ref={main} tabIndex={-1} className="platform-main">
          <Outlet />
        </main>
      </div>
      <dialog
        ref={sheet}
        id={MENU_SHEET_ID}
        className="sidebar-sheet"
        aria-label="Menu"
        // A click on the backdrop (the dialog itself, outside its panel) closes the sheet.
        onClick={(event) => event.target === event.currentTarget && sheet.current?.close()}
      >
        <div className="sidebar-sheet-panel">
          <button type="button" className="btn btn-small sidebar-sheet-close" onClick={() => sheet.current?.close()}>
            <X size={16} aria-hidden="true" />
            Close
          </button>
          <Sidebar idPrefix="sheet" />
          <div className="sidebar-sheet-demo">
            <DemoHelpers idPrefix={SHEET_HELPERS} />
          </div>
        </div>
      </dialog>
      <TourController />
    </div>
  );
}
