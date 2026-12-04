import { useEffect, useSyncExternalStore } from "react";
import { Wordmark } from "../brand/Wordmark";

/**
 * TEMPORARY: a review panel for Antonio to compare hero copy and wordmark candidates.
 * Delete this folder, src/styles/review.css and their imports (App.tsx, styles.css, Site.tsx) once he has chosen.
 * Choices are remembered in localStorage; the logo shows as :root[data-logo], the copy through useReviewChoice.
 */

export const LEAD_OPTIONS = [
  { id: "a", text: "Your agent plans it. Bash books, pays and runs it. A real person answers for every event." },
  {
    id: "b",
    text: "From your agent's first idea to the last song of the night: suppliers, contracts and payments in one place, with a human Guardian on call.",
  },
  { id: "c", text: "The event platform where AI does the planning and a named human answers for the night." },
  {
    id: "d",
    text: "Agents draft the plan. Bash turns it into signed contracts, paid suppliers and a party that actually happens.",
  },
  { id: "e", text: "Real venues, real suppliers, real money, all set up by your agent and backed by a human Guardian." },
];

const LOGO_OPTIONS = [
  { id: "current", label: "Current" },
  { id: "smooth", label: "Smooth neon" },
  { id: "smooth-pulse", label: "Smooth, pulsing" },
  { id: "edge", label: "Electric edge" },
  { id: "edge-sparks", label: "Edge + sparks" },
];

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useReviewChoice(key: string, fallback: string) {
  const value = useSyncExternalStore(subscribe, () => localStorage.getItem(`review-${key}`) ?? fallback);
  const set = (next: string) => {
    localStorage.setItem(`review-${key}`, next);
    listeners.forEach((l) => l());
  };
  return [value, set] as const;
}

export function ReviewSwitcher() {
  const [lead, setLead] = useReviewChoice("lead", "a");
  const [logo, setLogo] = useReviewChoice("logo", "smooth");

  useEffect(() => {
    document.documentElement.dataset.logo = logo;
  }, [logo]);

  return (
    <details className="review-switcher" open>
      <summary>Review</summary>
      <fieldset>
        <legend>Hero line (Home)</legend>
        {LEAD_OPTIONS.map((o) => (
          <button key={o.id} type="button" aria-pressed={lead === o.id} title={o.text} onClick={() => setLead(o.id)}>
            {o.id.toUpperCase()}
          </button>
        ))}
      </fieldset>
      <fieldset>
        <legend>Logo</legend>
        <div className="review-logo-preview">
          <Wordmark onDark />
        </div>
        {LOGO_OPTIONS.map((o) => (
          <button key={o.id} type="button" aria-pressed={logo === o.id} onClick={() => setLogo(o.id)}>
            {o.label}
          </button>
        ))}
      </fieldset>
    </details>
  );
}
