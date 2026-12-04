import type { ButtonHTMLAttributes } from "react";

/**
 * A button that drives the demo rather than the product ("Supplier confirms", "move today to"):
 * dashed outline and a "demo" tag, never the filled action (DESIGN.md, Buttons).
 */
export function DemoButton({ children, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" {...props} className="btn-demo">
      <span className="demo-tag">demo</span>
      {children}
    </button>
  );
}
