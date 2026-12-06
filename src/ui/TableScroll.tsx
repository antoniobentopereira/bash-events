import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The frame a wide table scrolls sideways in on narrow screens. Named, so a screen reader hears what it
 * holds (audit B6); focusable only while it actually scrolls, so a keyboard can scroll it with the arrow
 * keys without an empty Tab stop before every table that fits (audit 4c N8).
 */
export function TableScroll({ label, children }: { label: string; children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const measure = () => setScrolls(element.scrollWidth > element.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    if (element.firstElementChild) observer.observe(element.firstElementChild);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frame} className="table-scroll" tabIndex={scrolls ? 0 : undefined} role="region" aria-label={label}>
      {children}
    </div>
  );
}
