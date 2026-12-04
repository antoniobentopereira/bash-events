import {
  Bot,
  CalendarDays,
  ChartColumn,
  FilePenLine,
  LayoutDashboard,
  ListChecks,
  Ticket,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Wordmark } from "../brand/Wordmark";
import { ORGANISER_LABEL } from "../data";
import { formatLongDate } from "../dates";
import { getToday } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { TourButton, TourController } from "../tour/Tour";

/** The event's modules; layout and navigation are designed in stage 4. */
const MODULES: { path: string; label: string; Icon: LucideIcon }[] = [
  { path: "/platform/event", label: "Event overview", Icon: LayoutDashboard },
  { path: "/platform/contracts", label: "Contracts", Icon: FilePenLine },
  { path: "/platform/wallet", label: "Wallet", Icon: Wallet },
  { path: "/platform/guests", label: "Guests and run sheet", Icon: ListChecks },
  { path: "/platform/financials", label: "Financials", Icon: ChartColumn },
  { path: "/platform/ticketing", label: "Ticketing", Icon: Ticket },
  { path: "/platform/agents", label: "Agents", Icon: Bot },
];

export default function PlatformShell() {
  const today = getToday(useEventState());
  return (
    <div className="platform">
      <header className="platform-top-bar">
        <Link to="/platform">
          <Wordmark onDark />
        </Link>
        <span className="top-bar-user">
          <Users size={16} aria-hidden="true" />
          {ORGANISER_LABEL}
        </span>
        <span className="today">
          <CalendarDays size={16} aria-hidden="true" />
          Today: <time dateTime={today}>{formatLongDate(today)}</time>
        </span>
        <TourButton />
        <Link to="/" className="top-bar-link">
          Sign out
        </Link>
      </header>
      <nav className="platform-modules" aria-label="Modules">
        {MODULES.map(({ path, label, Icon }) => (
          <NavLink key={path} to={path} end>
            <Icon size={16} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
      <main className="platform-main">
        <Outlet />
      </main>
      <TourController />
    </div>
  );
}
