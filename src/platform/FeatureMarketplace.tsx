import { Link, useNavigate, useParams } from "react-router-dom";
import { FEATURES } from "../data";
import { canChooseSupplier, chooseSupplier, getFeature } from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { answersChoice } from "../tour/tourScript";
import { tourChoseSupplier, useTour, waitingChoice } from "../tour/tourStore";

/** The marketplace for one feature category (venue, sound, ...): its options and a Choose button each. */
export default function FeatureMarketplace() {
  const { featureId = "" } = useParams();
  const state = useEventState();
  const navigate = useNavigate();
  const tour = useTour();
  const data = FEATURES.find((f) => f.id === featureId);

  if (!data) {
    return (
      <>
        <p>
          <Link to="/platform/event">← Event overview</Link>
        </p>
        <h1>Feature marketplace</h1>
        <p>There is no such Event feature.</p>
      </>
    );
  }

  const feature = getFeature(state, data.id);
  const canChange = canChooseSupplier(state, data.id);
  // At a Tour Choice point on this feature, even the supplier already chosen can be picked.
  const waiting = waitingChoice(tour);
  const atChoicePoint = waiting?.kind === "supplier" && waiting.featureId === data.id;
  const canPick = (supplierId: string) =>
    canChange && (atChoicePoint ? answersChoice(tour.step, data.id, supplierId) : supplierId !== feature.supplier.id);

  function choose(supplierId: string) {
    act(chooseSupplier, data!.id, supplierId);
    // A pick that answers the Tour's Choice point moves the Tour on, which shows the next screen.
    if (!tourChoseSupplier(data!.id, supplierId)) navigate("/platform/event");
  }

  return (
    <>
      <p>
        <Link to="/platform/event">← Event overview</Link>
      </p>
      <h1>{data.name} marketplace</h1>
      {data.includedWithVenue && <p>This feature comes with the venue, so there is nothing to choose.</p>}
      {!data.includedWithVenue && !canChange && (
        <p>Already requested from {feature.supplier.name}: its contract is signed, so the choice can no longer change here.</p>
      )}
      {data.options.map((supplier) => {
        const chosen = supplier.id === feature.supplier.id;
        return (
          <section key={supplier.id} className="listing">
            <h2>
              {supplier.name} {chosen && "(chosen)"}
            </h2>
            <p>{data.includedWithVenue ? "Included with venue" : formatMoney(supplier.price)}</p>
            {supplier.capacity !== undefined && <p>Capacity: {supplier.capacity} guests</p>}
            {supplier.includes && <p>Includes: {supplier.includes.join(", ")}</p>}
            {!data.includedWithVenue && (
              <p>
                {supplier.requiresSinal ? "Sinal required" : "No sinal"} · Payment rule: {supplier.paymentRule}
              </p>
            )}
            {canPick(supplier.id) && (
              <button type="button" onClick={() => choose(supplier.id)}>
                Choose {supplier.name}
              </button>
            )}
          </section>
        );
      })}
    </>
  );
}
