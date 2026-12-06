import { Sparkles } from "lucide-react";
import { GUARDIAN, GUARDIAN_TIP } from "../data";
import { applyGuardianTip, budgetGap, getFeature, guardianTipSaving, guardianTipStatus, partyMoment } from "../event-state/eventState";
import { act, getEventState, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { tourChosePackage, useRingedFeature } from "../tour/tourStore";
import { announce } from "../ui/Announcer";
import { BudgetGap } from "./BudgetGap";

/**
 * The Guardian's tip and what Ana can do about it, by status (Open, Done, Kept). The Guardian card and
 * the Guardian panel both render this, so they always read the same. Apply switches Sound to the
 * smaller system in one press (critique F7). From party day on the tip is history, so the line speaks
 * of the night instead (critique F6). `afterApply` runs when Apply is pressed.
 */
export function GuardianTip({ afterApply }: { afterApply?: () => void }) {
  const state = useEventState();
  const status = guardianTipStatus(state);
  const ring = useRingedFeature() === GUARDIAN_TIP.featureId ? "choice-target" : undefined;
  const moment = partyMoment(state);
  const firstName = GUARDIAN.name.split(" ")[0];

  if (moment !== "before") {
    return (
      <div className="guardian-tip">
        <p className="guardian-tip-text">
          <Sparkles size={16} aria-hidden="true" />
          <span>
            {moment === "night"
              ? `${firstName} is on call tonight with Bash's Ops centre: alerts go to them before they reach you.`
              : `The party is over. ${firstName} is here if anything about the wrap up needs a person.`}
          </span>
        </p>
      </div>
    );
  }

  // Kept reads as a plain fact, never as a reproach: no tip text, no Apply.
  if (status === "Kept") {
    const sound = getFeature(state, GUARDIAN_TIP.featureId);
    return (
      <div className="guardian-tip">
        <p className="guardian-tip-text">
          <Sparkles size={16} aria-hidden="true" />
          <span>You kept the {sound.package.name}.</span>
        </p>
      </div>
    );
  }

  // Done shows only the result: the tip's reasoning is behind her now.
  if (status === "Done") {
    return (
      <div className="guardian-tip">
        <p className="guardian-tip-text">
          <Sparkles size={16} aria-hidden="true" />
          <span>
            Applied: the smaller sound system saves <span className="numbers">{formatMoney(guardianTipSaving())}</span>.
            The plan is now <BudgetGap amount={budgetGap(state)} />.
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
      <button
        type="button"
        className={ring}
        onClick={() => {
          act(applyGuardianTip);
          const after = getEventState();
          const gap = budgetGap(after);
          announce(
            `Tip applied: ${getFeature(after, GUARDIAN_TIP.featureId).choiceName}. The plan is now ${formatMoney(Math.abs(gap))} ${gap >= 0 ? "under" : "over"} the budget.`,
          );
          // At the Tour's sound Choice point, Apply is the visitor's pick.
          tourChosePackage(GUARDIAN_TIP.featureId, GUARDIAN_TIP.packageId);
          afterApply?.();
        }}
      >
        Apply
      </button>
    </div>
  );
}
