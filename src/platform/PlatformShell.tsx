import { Link, Outlet } from "react-router-dom";
import { ORGANISER_LABEL } from "../data";
import { formatLongDate } from "../dates";
import { getToday } from "../event-state/eventState";
import { useEventState } from "../event-state/store";

export default function PlatformShell() {
  const today = getToday(useEventState());
  return (
    <div className="platform">
      <header className="platform-top-bar">
        <Link to="/platform">
          <strong>Bash</strong>
        </Link>
        <span>{ORGANISER_LABEL}</span>
        <span className="today">
          Today: <time dateTime={today}>{formatLongDate(today)}</time>
        </span>
        <Link to="/">Sign out</Link>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
