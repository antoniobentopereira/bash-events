import { TriangleExclamationPoint } from "lucide-react";
import { formatMoney } from "../format";

/** A key money figure: a white card with a small label and the amount in Switzer. */
export function Stat({
  label,
  amount,
  large = false,
  warning = false,
}: {
  label: string;
  amount: number;
  /** The one figure a screen is about (the Wallet balance). */
  large?: boolean;
  /** Adds a red warning icon to the label, e.g. over the budget. */
  warning?: boolean;
}) {
  return (
    <div className={`card stat${large ? " stat-large" : ""}`}>
      <span className="stat-label">
        {warning && <TriangleExclamationPoint size={14} className="stat-warning" aria-hidden="true" />}
        {label}
      </span>
      <span className="stat-value numbers">{formatMoney(amount)}</span>
    </div>
  );
}
