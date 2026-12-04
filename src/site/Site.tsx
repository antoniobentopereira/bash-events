import { Link, NavLink, Outlet } from "react-router-dom";
import { Wordmark } from "../brand/Wordmark";

export const SITE_PAGES = [
  { path: "/", label: "Home" },
  { path: "/how-it-works", label: "How it works" },
  { path: "/pricing", label: "Pricing" },
  { path: "/our-story", label: "Our story" },
  { path: "/for-agents", label: "For agents" },
];

export function SiteLayout() {
  return (
    <div className="site">
      <header className="site-nav">
        {/* Light variant until ticket 12 puts the nav over the night blue hero (then: onDark). */}
        <Link to="/">
          <Wordmark />
        </Link>
        <nav>
          {SITE_PAGES.map((page) => (
            <NavLink key={page.path} to={page.path} end>
              {page.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/sign-in" className="open-bash">
          Open Bash
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <a href="../">← antoniobento.me</a>
      </footer>
    </div>
  );
}

export function SiteHome() {
  return (
    <section>
      <h1>Bash</h1>
      <p>Plan, see, contract, pay for and run real events, with AI agents and a human Guardian.</p>
    </section>
  );
}

export function ComingSoon({ title }: { title: string }) {
  return (
    <section>
      <h1>{title}</h1>
      <p>Coming soon.</p>
    </section>
  );
}
