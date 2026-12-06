import { useSearchParams, useNavigate } from "react-router-dom";
import type { CategoryId, Package, Supplier } from "../../data";
import {
  addFeature,
  bashsChoice,
  bashsChoiceToAdd,
  canAddFeature,
  choiceName,
  choosePackage,
  featureToChange,
  fitProblem,
  getFeature,
  removeFeature,
} from "../../event-state/eventState";
import { act, useEventState } from "../../event-state/store";
import { answersChoice } from "../../tour/tourScript";
import { tourChosePackage, useRingedFeature, useTour, waitingChoice } from "../../tour/tourStore";
import { announce } from "../../ui/Announcer";

/**
 * What Ana can do in one category's pages: the feature "Choose" would replace (the one she came
 * from, else the first she can still change), which Packages she can pick or add, and Bash's Choice
 * for it. Both the category page and the supplier page read it, so they never disagree. While the
 * Tour waits on this feature's Choice point, only the Packages that answer it can be picked and the
 * ring marks them.
 */
export function useShopping(category: CategoryId) {
  const state = useEventState();
  const tour = useTour();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const from = params.get("feature") ?? undefined;

  const targetId = featureToChange(state, category, from);
  const target = targetId ? getFeature(state, targetId) : undefined;
  const waiting = waitingChoice(tour);
  const atChoicePoint = !!targetId && waiting?.kind === "supplier" && waiting.featureId === targetId;
  const ringed = useRingedFeature() === targetId && !!targetId;
  const choice = targetId ? bashsChoice(state, targetId) : bashsChoiceToAdd(state, category);

  /** Choose is offered for this Package: it fits, there is a feature to change, and it is not already that feature's pick. */
  function canPick(supplier: Supplier, pkg: Package): boolean {
    if (!target || fitProblem(supplier, pkg)) return false;
    return atChoicePoint ? answersChoice(tour.step, target.id, pkg.id) : target.package.id !== pkg.id;
  }

  /** "Add to event" is offered for this Package (not while the Tour waits on a Choice point here). */
  function canAdd(supplier: Supplier, pkg: Package): boolean {
    return !atChoicePoint && canAddFeature(state, category) && !fitProblem(supplier, pkg);
  }

  function choose(supplier: Supplier, pkg: Package) {
    if (!target) return;
    act(choosePackage, target.id, pkg.id);
    announce(`${target.name}: ${choiceName(supplier, pkg)} chosen.`);
    // A pick that answers the Tour's Choice point moves the Tour on, which shows the next screen.
    if (!tourChosePackage(target.id, pkg.id)) navigate("/platform/event");
  }

  function add(supplier: Supplier, pkg: Package) {
    act(addFeature, pkg.id);
    announce(`${choiceName(supplier, pkg)} added to your event.`);
  }

  function remove(featureId: string, name: string) {
    act(removeFeature, featureId);
    announce(`${name} removed from your event.`);
  }

  return { from, target, atChoicePoint, ringed, choice, canPick, canAdd, choose, add, remove };
}
