import { useEffect, useState } from "react";

/**
 * TEMPORARY: a review panel for Antonio to compare hero layouts (desktop) that leave room for the Hero world.
 * Delete this folder, src/styles/review.css and their imports (App.tsx, styles.css) once he has chosen.
 * The choice is remembered in localStorage and shows as :root[data-hero-layout].
 */
const LAYOUTS = [
  { id: "corner", label: "A Corner" },
  { id: "top", label: "B Top left" },
  { id: "split", label: "C Side column" },
  { id: "centre", label: "D Top centre" },
];

export function ReviewSwitcher() {
  const [layout, setLayout] = useState(() => localStorage.getItem("review-hero-layout") ?? "corner");

  useEffect(() => {
    localStorage.setItem("review-hero-layout", layout);
    document.documentElement.dataset.heroLayout = layout;
  }, [layout]);

  return (
    <details className="review-switcher" open>
      <summary>Review</summary>
      <fieldset>
        <legend>Hero layout (desktop)</legend>
        {LAYOUTS.map((l) => (
          <button key={l.id} type="button" aria-pressed={layout === l.id} onClick={() => setLayout(l.id)}>
            {l.label}
          </button>
        ))}
      </fieldset>
    </details>
  );
}
