import { useEffect, useRef, useState, type RefObject } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowLeft, Hourglass, Menu, X } from "lucide-react";
import { Wordmark } from "../brand/Wordmark";
import { TakeTourLink, useScrollFrame } from "./blocks";

export const SITE_PAGES = [
  { path: "/", label: "Home" },
  { path: "/how-it-works", label: "How it works" },
  { path: "/pricing", label: "Pricing" },
  { path: "/our-story", label: "Our story" },
  { path: "/for-agents", label: "For agents" },
];

/** Site shell: the floating pill nav, the page and the footer. Styles in src/styles/site.css. */
export function SiteLayout() {
  return (
    <div className="site">
      <SiteNav />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}

/** The cities Bash runs in, in 2035 (docs/site-copy.md, "Footer"). */
const CITIES = ["Rio de Janeiro", "São Paulo", "Every Brazilian state capital", "Buenos Aires", "Santiago", "Bogotá", "Mexico City", "Lisbon"];

/** The footer on every Site page: wordmark and the two ways in, the pages, the cities, the fiction note and the way back. */
function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <Link to="/" className="site-footer-home">
            <Wordmark onDark />
          </Link>
          <div className="site-footer-actions">
            <Link to="/sign-in" className="btn site-pill site-pill-light">
              Open Bash
            </Link>
            <TakeTourLink className="btn-on-dark" />
          </div>
        </div>

        <nav className="site-footer-column" aria-labelledby="site-footer-pages">
          <h2 id="site-footer-pages" className="site-footer-heading">
            Pages
          </h2>
          <ul className="site-footer-links">
            {SITE_PAGES.map((page) => (
              <li key={page.path}>
                <NavLink to={page.path} end>
                  {page.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer-column">
          <h2 className="site-footer-heading">Where Bash runs</h2>
          <ul className="site-footer-cities">
            {CITIES.map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
          <p className="site-footer-later">Madrid, Paris and London later in 2035.</p>
        </div>
      </div>

      <div className="site-footer-base">
        <p className="site-footer-fiction">
          Bash is a fictional company imagined for 2035, a case study by Antonio Bento for Norte Ventures Compass.
        </p>
        <a href="../" className="site-footer-back">
          <ArrowLeft size={16} aria-hidden="true" />
          antoniobento.me
        </a>
      </div>
    </footer>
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
  const navRef = useRef<HTMLElement>(null);
  const { scrolled, onRed } = useNavSurface(navRef, location.pathname);

  return (
    <header ref={navRef} className={scrolled ? "site-nav site-nav-scrolled" : "site-nav"}>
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
        <Link to="/sign-in" className={onRed ? "btn site-pill site-pill-light" : "btn btn-primary site-pill"}>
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
          <span className="site-menu-label">Menu</span>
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

/**
 * The nav's surface (ticket 57, Antonio's pick after the Site critique): bare over the night hero at the top of
 * the page; once the page scrolls, one night blue bar behind the whole nav, so nothing slides under bare links.
 * Over a red band (`.band-red`) its Open Bash turns white, as DESIGN.md asks for Open Bash on red surfaces.
 */
function useNavSurface(navRef: RefObject<HTMLElement | null>, pathname: string): { scrolled: boolean; onRed: boolean } {
  const [surface, setSurface] = useState({ scrolled: false, onRed: false });
  useScrollFrame(() => {
    const nav = navRef.current;
    if (!nav) return;
    const box = nav.getBoundingClientRect();
    const y = box.top + box.height / 2;
    const onRed = document.elementsFromPoint(box.right - 8, y).some((el) => !nav.contains(el) && el.closest(".band-red"));
    const scrolled = window.scrollY > 40;
    setSurface((last) => (last.scrolled === scrolled && last.onRed === onRed ? last : { scrolled, onRed }));
  }, [pathname]);
  return surface;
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
