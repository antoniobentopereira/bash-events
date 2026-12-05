import type { ButtonHTMLAttributes } from "react";

/**
 * A button that drives the demo rather than the product (the Demo control's Jump to date and
 * Supplier confirms): dashed outline, never the filled action (DESIGN.md, Buttons). The "demo" tag
 * is carried once by the group around it, not by each button.
 */
export function DemoButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} className="btn-demo" />;
}
