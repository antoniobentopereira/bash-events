import type { ReactNode } from "react";

/**
 * The frame a wide table scrolls sideways in on narrow screens. Focusable and named, so a keyboard
 * can scroll it with the arrow keys and a screen reader hears what it holds (audit B6).
 */
export function TableScroll({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={label}>
      {children}
    </div>
  );
}
