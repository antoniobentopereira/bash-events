import { useEffect, useId, useRef, useState, type ReactNode, type Ref } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Hourglass } from "lucide-react";
import { TAKE_TOUR_STATE } from "../tour/siteEntry";

/*
 * Shared building blocks for the Site pages (ticket 49): full-bleed bands with asymmetric titles, the
 * arched card, the visual card, the coming-soon note, the Take the tour link and the reveal on scroll.
 * Styles in src/styles/site.css ("Bands" onwards).
 */

export type BandTone = "paper" | "mist" | "night" | "red";

/**
 * A full-bleed band. The title sits off-centre on a 12-column grid: `align="start"` takes the left
 * two-thirds, `align="end"` the right two-thirds; the lead follows it. The band's content eases in
 * as it enters the viewport.
 */
export function Band({
  tone = "paper",
  title,
  lead,
  align = "start",
  id,
  className,
  children,
}: {
  id?: string;
  tone?: BandTone;
  title?: ReactNode;
  lead?: ReactNode;
  align?: "start" | "end";
  className?: string;
  children?: ReactNode;
}) {
  const titleId = useId();
  const ref = useReveal<HTMLElement>("title");
  return (
    <section
      ref={ref}
      id={id}
      className={["band", `band-${tone}`, `band-align-${align}`, className].filter(Boolean).join(" ")}
      aria-labelledby={title ? titleId : undefined}
    >
      <div className="band-inner">
        {title && (
          <h2 id={titleId} className="band-title">
            {title}
          </h2>
        )}
        {lead && <p className="band-lead">{lead}</p>}
        {children && <div className="band-body">{children}</div>}
      </div>
    </section>
  );
}

/**
 * Short points on hairlines, beside or under a band's lead. `more` ends them with a quiet link to the page that
 * explains the band in full (critique F7), so a skimming reader can go deeper without recalling the nav.
 */
export function BandPoints({ points, more }: { points: string[]; more?: { to: string; label: string } }) {
  return (
    <ul className="band-points">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
      {more && (
        <li className="band-more">
          <Link to={more.to}>
            {more.label}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </li>
      )}
    </ul>
  );
}

/** The arched card: a doorway-shaped panel (round top, card corners below) for one idea told in a few lines. */
export function ArchedCard({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={["arched-card", className].filter(Boolean).join(" ")}>{children}</div>;
}

/** A contained card for a coded product visual (an idealised 2035 screen), with an optional caption. */
export function VisualCard({
  caption,
  className,
  ref,
  children,
}: {
  caption?: ReactNode;
  className?: string;
  ref?: Ref<HTMLElement>;
  children: ReactNode;
}) {
  return (
    <figure ref={ref} className={["visual-card", className].filter(Boolean).join(" ")}>
      <div className="visual-card-frame">{children}</div>
      {caption && <figcaption className="visual-card-caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * A button with nowhere to go yet (Read the docs, Get an API key, Talk to us...): pressing it shows a
 * short coming-soon note beside it instead of a dead end; pressing again hides it.
 */
export function ComingSoonNote({ label, note, className }: { label: string; note: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const noteId = useId();
  return (
    <span className={["soon-note", className].filter(Boolean).join(" ")}>
      <button type="button" className="site-pill soon-note-button" aria-expanded={open} aria-controls={noteId} onClick={() => setOpen(!open)}>
        {label}
      </button>
      <span id={noteId} className="soon-note-text" role="status">
        {open && (
          <>
            <Hourglass size={16} aria-hidden="true" />
            {note}
          </>
        )}
      </span>
    </span>
  );
}

/** Take the tour from the Site: opens the Platform signed in as Ana with the Tour running (ticket 49). */
export function TakeTourLink({ className, label = "Take the tour" }: { className?: string; label?: string }) {
  return (
    <Link to="/platform" state={TAKE_TOUR_STATE} className={["btn site-pill site-tour-link", className].filter(Boolean).join(" ")}>
      <Compass size={18} aria-hidden="true" />
      {label}
    </Link>
  );
}

/**
 * The ways in at the end of a red band, the same on every page (critique F21): Open Bash as a white pill first, the
 * one filled action (critique F16), then the page's own action when it has one (a coming-soon note) and Take the
 * tour, on one row. An opened note's line wraps under the row (site.css `.closing-actions`). The footer repeats
 * none of them.
 */
export function ClosingActions({ own, tourLabel, className }: { own?: ReactNode; tourLabel?: string; className?: string }) {
  return (
    <div className={["closing-actions", className].filter(Boolean).join(" ")}>
      <Link to="/sign-in" className="btn site-pill site-pill-light">
        Open Bash
      </Link>
      {own}
      <TakeTourLink className="btn-on-dark" label={tourLabel} />
    </div>
  );
}

/**
 * Runs `check` once a frame at most while the page scrolls or resizes, and once on mount; for the Site's
 * sticky-state reads (the nav's bar, How it works' phase strip). `deps` re-run it, e.g. on a page change.
 */
export function useScrollFrame(check: () => void, deps: unknown[] = []) {
  useEffect(() => {
    let frame = 0;
    const run = () => {
      frame = 0;
      check();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, deps);
}

/** Scrolls to a band's title and puts focus on it, so the keyboard continues from there (instant under reduced motion). */
export function goToBandTitle(bandSelector: string) {
  const title = document.querySelector<HTMLElement>(`${bandSelector} .band-title`);
  if (!title) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  title.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
}

/**
 * The reveal's two shared observers. A band's title rises once it is 12% into the viewport, so the rise is seen.
 * A coded visual starts its build just before its top reaches the fold (8% below it), so by the time the frame
 * is in view it is already filling, never an empty card (ticket 57, critique F9).
 */
const REVEAL_MARGIN = { title: "0px 0px -12% 0px", visual: "0px 0px 8% 0px" } as const;
type RevealAt = keyof typeof REVEAL_MARGIN;
const observers: Partial<Record<RevealAt, IntersectionObserver>> = {};

function revealObserver(at: RevealAt): IntersectionObserver {
  const observer = (observers[at] ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: REVEAL_MARGIN[at] },
  ));
  return observer;
}

/**
 * Eases an element's content in as it enters the viewport. Content is visible by default: only an element
 * still below the fold is held back, so nothing above it flashes, and nothing is held back without
 * IntersectionObserver or under reduced motion (instant). `at` picks when: a band's title or a visual's build.
 */
export function useReveal<T extends HTMLElement>(at: RevealAt = "visual") {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add("reveal");
    revealObserver(at).observe(element);
    return () => {
      revealObserver(at).unobserve(element);
      element.classList.remove("reveal", "is-revealed");
    };
  }, [at]);
  return ref;
}
