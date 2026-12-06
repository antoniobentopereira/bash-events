import type { ReactNode } from "react";

/**
 * The name of a stacked table's status cell, for screen readers only and only in the stacked phone layout
 * (where the header row is not shown), so a row's two statuses each say which they are (audit 4c N7).
 */
export function StackLabel({ children }: { children: ReactNode }) {
  return <span className="stack-label">{children}: </span>;
}
