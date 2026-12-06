import { useEffect, useId, useRef, useState, type ReactNode, type Ref } from "react";
import { Link } from "react-router-dom";
import { Compass, Hourglass } from "lucide-react";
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
  const ref = useReveal<HTMLElement>();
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

/** Short points on hairlines, beside or under a band's lead. */
export function BandPoints({ points }: { points: string[] }) {
  return (
    <ul className="band-points">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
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

/** The reveal: one shared observer for every band. */
let observer: IntersectionObserver | null = null;

function revealObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  return observer;
}

/**
 * Eases an element's content in as it enters the viewport. Content is visible by default: only an element
 * still below the fold is held back, so nothing above it flashes, and nothing is held back without
 * IntersectionObserver or under reduced motion (instant).
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add("reveal");
    revealObserver().observe(element);
    return () => {
      revealObserver().unobserve(element);
      element.classList.remove("reveal", "is-revealed");
    };
  }, []);
  return ref;
}
