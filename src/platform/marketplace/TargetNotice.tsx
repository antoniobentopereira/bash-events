import { Info } from "lucide-react";
import type { CategoryId } from "../../data";
import { canAddFeature, featuresInCategory } from "../../event-state/eventState";
import { useEventState } from "../../event-state/store";
import type { Feature } from "../../event-state/eventState";

/** One quiet line saying what "Choose" will do here (or why it is not offered), when the event has features in this category. */
export function TargetNotice({ category, target, supplierId }: { category: CategoryId; target: Feature | undefined; supplierId?: string }) {
  const state = useEventState();
  const features = featuresInCategory(state, category);
  if (features.length === 0) return null;
  const canAdd = canAddFeature(state, category);
  let text: string;
  if (target && target.supplier.id === supplierId) {
    // On the page of the supplier it already has, the notice says so instead of naming itself (critique 4c F14).
    const others = target.supplier.packages.length > 1 ? " Choose another Package to switch." : "";
    text = `This is your ${target.name} (${target.choiceName}).${others}`;
  } else if (target) {
    text = `Choose replaces your ${target.name} (${target.choiceName}).${canAdd ? " Add to event keeps it and adds another." : ""}`;
  } else if (features.every((f) => f.includedWithVenue)) {
    text = `${features[0].name} comes with the venue, so there is nothing to choose.${canAdd ? " You can still add your own." : ""}`;
  } else {
    const f = features.find((x) => !x.includedWithVenue) ?? features[0];
    text = `${f.name} is already requested from ${f.choiceName}: its contract is signed, so the choice can no longer change here.${canAdd ? " You can still add another." : ""}`;
  }
  return (
    <p className="notice">
      <Info size={16} aria-hidden="true" />
      {text}
    </p>
  );
}
