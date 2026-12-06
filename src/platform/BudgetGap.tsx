import { TriangleExclamationPoint } from "lucide-react";
import { formatMoney } from "../format";

/** How far the plan is under or over the budget, in words (a warning icon when over). */
export function BudgetGap({ amount }: { amount: number }) {
  if (amount >= 0) {
    return (
      <>
        <span className="numbers">{formatMoney(amount)}</span> under the budget
      </>
    );
  }
  return (
    <span className="over-budget">
      <TriangleExclamationPoint size={16} aria-hidden="true" />
      <span className="numbers">{formatMoney(-amount)}</span> over the budget
    </span>
  );
}
