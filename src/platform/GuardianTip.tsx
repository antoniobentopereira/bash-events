import { ArrowRight, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { GUARDIAN_TIP, type CategoryId } from "../data";
import { applyGuardianTip, budgetGap, getFeature, guardianTipSaving, guardianTipStatus } from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { useRingedFeature } from "../tour/tourStore";
import { announce } from "../ui/Announcer";
import { BudgetGap } from "./BudgetGap";
import { categoryPath } from "./marketplace/links";

/**
 * The Guardian's tip and what Ana can do about it, by status (Open, Applied, Done, Kept). The Guardian
 * card and the Guardian panel both render this, so they always read the same. `afterApply` runs when
 * Apply is pressed (the panel closes itself there).
 */
export function GuardianTip({ afterApply }: { afterApply?: () => void }) {
  const state = useEventState();
  const navigate = useNavigate();
  const status = guardianTipStatus(state);
  const marketplace = categoryPath(GUARDIAN_TIP.featureId as CategoryId, GUARDIAN_TIP.featureId);
  const ring = useRingedFeature() === GUARDIAN_TIP.featureId ? " choice-target" : "";

  // Kept reads as a plain fact, never as a reproach: no tip text, no Apply.
  if (status === "Kept") {
    const sound = getFeature(state, GUARDIAN_TIP.featureId);
    return (
      <div className="guardian-tip">
        <p className="guardian-tip-text">
          <Sparkles size={16} aria-hidden="true" />
          <span>
            You kept the {sound.package.name}. {sound.name} is booked.
          </span>
        </p>
      </div>
    );
  }

  return (
    <div className="guardian-tip">
      <p className="guardian-tip-text">
        <Sparkles size={16} aria-hidden="true" />
        <span>
          <strong>Tip:</strong> {GUARDIAN_TIP.text}
        </span>
      </p>
      {status === "Open" && (
        <button
          type="button"
          className={ring.trim() || undefined}
          onClick={() => {
            act(applyGuardianTip);
            announce("Tip applied. Pick the smaller sound system.");
            afterApply?.();
            navigate(marketplace);
          }}
        >
          Apply
        </button>
      )}
      {status === "Applied" && (
        <Link to={marketplace} className={`btn${ring}`} onClick={afterApply}>
          Pick the smaller sound system
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
      {status === "Done" && (
        <p>
          Applied: the smaller sound system saves <span className="numbers">{formatMoney(guardianTipSaving())}</span>.
          The plan is now <BudgetGap amount={budgetGap(state)} />.
        </p>
      )}
    </div>
  );
}
