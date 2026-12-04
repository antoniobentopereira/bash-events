import { Link } from "react-router-dom";
import { OPENING_DATE, ORGANISER_LABEL } from "../data";
import { formatLongDate } from "../dates";

export default function PlatformShell() {
  return (
    <div className="platform">
      <header className="platform-top-bar">
        <strong>Bash</strong>
        <span>{ORGANISER_LABEL}</span>
        <span className="today">
          Today: <time dateTime={OPENING_DATE}>{formatLongDate(OPENING_DATE)}</time>
        </span>
        <Link to="/">Sign out</Link>
      </header>
      <main>
        <p>Your workspace is empty for now.</p>
      </main>
    </div>
  );
}
