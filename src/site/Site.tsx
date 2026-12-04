import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowLeft, Hourglass, Menu, X } from "lucide-react";
import { Wordmark } from "../brand/Wordmark";
import { HeroStage } from "./HeroStage";
import { LEAD_OPTIONS, useReviewChoice } from "../review/ReviewSwitcher"; // TEMPORARY

export const SITE_PAGES = [
  { path: "/", label: "Home" },
  { path: "/how-it-works", label: "How it works" },
  { path: "/pricing", label: "Pricing" },
  { path: "/our-story", label: "Our story" },
  { path: "/for-agents", label: "For agents" },
];

/** Site shell: the floating pill nav, the page, and the small link back to antoniobento.me. Styles in src/styles/site.css. */
export function SiteLayout() {
  return (
    <div className="site">
      <SiteNav />
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <a href="../">
          <ArrowLeft size={14} aria-hidden="true" />
          antoniobento.me
        </a>
      </footer>
    </div>
  );
}

function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const location = useLocation();

  // The sheet is a native modal dialog: it keeps focus inside, closes on Escape and returns focus to the menu pill.
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    if (menuOpen && !sheet.open) sheet.showModal();
    if (!menuOpen && sheet.open) sheet.close();
  }, [menuOpen]);

  // Any page change closes the sheet.
  useEffect(() => setMenuOpen(false), [location.pathname]);

  const close = () => setMenuOpen(false);

  return (
    <header className="site-nav">
      <Link to="/" className="site-nav-home">
        <Wordmark onDark />
      </Link>

      <nav className="site-links" aria-label="Site">
        {SITE_PAGES.map((page) => (
          <NavLink key={page.path} to={page.path} end>
            {page.label}
          </NavLink>
        ))}
      </nav>

      <div className="site-nav-actions">
        <Link to="/sign-in" className="btn btn-primary site-pill">
          Open Bash
        </Link>
        <button
          type="button"
          className="site-pill site-menu-button"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={18} aria-hidden="true" />
          Menu
        </button>
      </div>

      <dialog ref={sheetRef} className="site-sheet" aria-label="Site menu" onClose={close}>
        <div className="site-sheet-top">
          <Link to="/" className="site-nav-home" onClick={close}>
            <Wordmark onDark />
          </Link>
          <button type="button" className="btn-on-dark site-pill" onClick={close}>
            <X size={18} aria-hidden="true" />
            Close
          </button>
        </div>
        <nav className="site-sheet-links" aria-label="Site">
          {SITE_PAGES.map((page) => (
            <NavLink key={page.path} to={page.path} end onClick={close}>
              {page.label}
            </NavLink>
          ))}
        </nav>
      </dialog>
    </header>
  );
}

/** Static Site Home hero (stage 3). Placeholder copy until stage 6; stage 4 puts the Hero world in `.hero-world`. */
export function SiteHome() {
  // TEMPORARY: the lead line comes from the review panel until Antonio picks one.
  const [leadId] = useReviewChoice("lead", "a");
  const lead = (LEAD_OPTIONS.find((o) => o.id === leadId) ?? LEAD_OPTIONS[0]).text;
  return (
    <section className="site-hero">
      <div className="hero-world" aria-hidden="true">
        <HeroStage />
      </div>
      <div className="hero-copy">
        <h1 className="site-display hero-headline">
          <span>AI plans.</span> <span>Bash makes it real.</span>
        </h1>
        <p className="hero-lead">{lead}</p>
      </div>
    </section>
  );
}

export function ComingSoon({ title }: { title: string }) {
  return (
    <section className="site-coming-soon">
      <h1 className="site-display">{title}</h1>
      <p className="site-coming-soon-text">
        <span className="site-soon-pill">
          <Hourglass size={16} aria-hidden="true" />
          Coming soon
        </span>
        Meanwhile, the whole Platform is open: Open Bash and take the Tour.
      </p>
      <Link to="/" className="btn btn-on-dark site-pill">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to Home
      </Link>
    </section>
  );
}
