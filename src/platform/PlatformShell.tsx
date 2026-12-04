import { Link, NavLink, Outlet } from "react-router-dom";
import { Wordmark } from "../brand/Wordmark";
import { ORGANISER_LABEL } from "../data";
import { formatLongDate } from "../dates";
import { getToday } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { TourButton, TourController } from "../tour/Tour";

/** The event's modules; layout and navigation are designed in stage 4. */
const MODULES = [
  ["/platform/event", "Event overview"],
  ["/platform/contracts", "Contracts"],
  ["/platform/wallet", "Wallet"],
  ["/platform/guests", "Guests and run sheet"],
  ["/platform/financials", "Financials"],
  ["/platform/ticketing", "Ticketing"],
  ["/platform/agents", "Agents"],
];

export default function PlatformShell() {
  const today = getToday(useEventState());
  return (
    <div className="platform">
      <header className="platform-top-bar">
        {/* Light variant until ticket 09 turns the top bar night blue (then: onDark). */}
        <Link to="/platform">
          <Wordmark />
        </Link>
        <span>{ORGANISER_LABEL}</span>
        <span className="today">
          Today: <time dateTime={today}>{formatLongDate(today)}</time>
        </span>
        <TourButton />
        <Link to="/">Sign out</Link>
      </header>
      <nav className="platform-modules">
        {MODULES.map(([path, label]) => (
          <NavLink key={path} to={path} end>
            {label}
          </NavLink>
        ))}
      </nav>
      <main>
        <Outlet />
      </main>
      <TourController />
    </div>
  );
}
