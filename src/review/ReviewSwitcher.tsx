import { useEffect, useState } from "react";

/**
 * TEMPORARY: a review panel for Antonio to compare landing directions and night blue shades.
 * Delete this folder, src/styles/review.css and their two imports once he has chosen.
 * Landing variants are CSS under :root[data-landing]; the blue overrides --night-blue on :root,
 * which every surface, text colour and grey derives from.
 */
const LANDINGS = [
  { id: "poster", label: "1 Poster" },
  { id: "editorial", label: "2 Editorial" },
  { id: "product", label: "3 Product" },
];

const BLUES = [
  { id: "current", label: "Current", hex: "#1b2a57" },
  { id: "midnight", label: "Midnight", hex: "#141e42" },
  { id: "navy", label: "Deep navy", hex: "#0e1632" },
  { id: "ink", label: "Ink", hex: "#090f24" },
];

function useStored(key: string, fallback: string) {
  const [value, setValue] = useState(() => localStorage.getItem(key) ?? fallback);
  useEffect(() => localStorage.setItem(key, value), [key, value]);
  return [value, setValue] as const;
}

export function ReviewSwitcher() {
  const [landing, setLanding] = useStored("review-landing", "poster");
  const [blue, setBlue] = useStored("review-blue", "current");

  useEffect(() => {
    document.documentElement.dataset.landing = landing;
  }, [landing]);

  useEffect(() => {
    const hex = BLUES.find((b) => b.id === blue)?.hex ?? BLUES[0].hex;
    document.documentElement.style.setProperty("--night-blue", hex);
  }, [blue]);

  return (
    <details className="review-switcher" open>
      <summary>Review</summary>
      <fieldset>
        <legend>Landing</legend>
        {LANDINGS.map((l) => (
          <button key={l.id} type="button" aria-pressed={landing === l.id} onClick={() => setLanding(l.id)}>
            {l.label}
          </button>
        ))}
      </fieldset>
      <fieldset>
        <legend>Night blue</legend>
        {BLUES.map((b) => (
          <button key={b.id} type="button" aria-pressed={blue === b.id} onClick={() => setBlue(b.id)}>
            <span className="review-swatch" style={{ background: b.hex }} aria-hidden="true" />
            {b.label}
          </button>
        ))}
      </fieldset>
    </details>
  );
}
