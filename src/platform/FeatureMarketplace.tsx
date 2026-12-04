import { Check, Info, Sparkles } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { FEATURES } from "../data";
import { canChooseSupplier, chooseSupplier, getFeature } from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { answersChoice } from "../tour/tourScript";
import { tourChoseSupplier, useRingedFeature, useTour, waitingChoice } from "../tour/tourStore";
import { BackLink } from "../ui/BackLink";
import { announce } from "../ui/Announcer";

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
        <BackLink />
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
  // One filled action per screen: Bash's Choice when it can be picked, else the one option left to pick.
  const pickable = data.options.filter((supplier) => canPick(supplier.id));
  const choice = data.bashsChoice;
  const primaryId =
    choice && canPick(choice.supplierId) ? choice.supplierId : pickable.length === 1 ? pickable[0].id : undefined;
  // While the Tour waits on this feature's Choice point, every option that answers it gets the ring.
  const ringed = useRingedFeature() === data.id;
  const buttonClass = (supplierId: string) =>
    [primaryId === supplierId && "btn-primary", ringed && "choice-target"].filter(Boolean).join(" ") || undefined;

  function choose(supplierId: string) {
    act(chooseSupplier, data!.id, supplierId);
    const supplier = data!.options.find((option) => option.id === supplierId);
    announce(`${data!.name}: ${supplier?.name} chosen.`);
    // A pick that answers the Tour's Choice point moves the Tour on, which shows the next screen.
    if (!tourChoseSupplier(data!.id, supplierId)) navigate("/platform/event");
  }

  return (
    <>
      <BackLink />
      <h1>{data.name} marketplace</h1>
      {data.includedWithVenue && (
        <p className="notice">
          <Info size={16} aria-hidden="true" />
          This feature comes with the venue, so there is nothing to choose.
        </p>
      )}
      {!data.includedWithVenue && !canChange && (
        <p className="notice">
          <Info size={16} aria-hidden="true" />
          Already requested from {feature.supplier.name}: its contract is signed, so the choice can no longer change here.
        </p>
      )}
      <div className="listings">
        {data.options.map((supplier) => {
          const chosen = supplier.id === feature.supplier.id;
          const recommended = choice?.supplierId === supplier.id;
          const classes = ["card", "listing", chosen && "listing-chosen", recommended && "listing-bashs-choice"];
          return (
            <section key={supplier.id} className={classes.filter(Boolean).join(" ")}>
              {recommended && (
                <p className="bashs-choice-tag">
                  <Sparkles size={14} className="bashs-choice-spark" aria-hidden="true" />
                  Bash's Choice
                  <span className="bashs-choice-match">
                    <span className="numbers">{choice.match}%</span> match
                  </span>
                </p>
              )}
              <div className="listing-head">
                <h2>{supplier.name}</h2>
                {chosen && (
                  <span className="badge badge-mist">
                    <Check size={14} aria-hidden="true" />
                    Chosen
                  </span>
                )}
              </div>
              <p className="listing-price">
                {data.includedWithVenue ? "Included with venue" : <span className="numbers">{formatMoney(supplier.price)}</span>}
              </p>
              <ul className="listing-facts">
                {supplier.capacity !== undefined && (
                  <li>
                    Capacity: <span className="numbers">{supplier.capacity}</span> guests
                  </li>
                )}
                {supplier.includes && <li>Includes: {supplier.includes.join(", ")}</li>}
                {!data.includedWithVenue && (
                  <>
                    <li>{supplier.requiresSinal ? "Sinal required" : "No sinal"}</li>
                    <li>Payment rule: {supplier.paymentRule}</li>
                  </>
                )}
              </ul>
              {recommended && (
                <p className="bashs-choice-reason">
                  <span className="bashs-choice-reason-label">Why Bash picked it</span>
                  {choice.reason}
                </p>
              )}
              {canPick(supplier.id) && (
                <button
                  type="button"
                  className={buttonClass(supplier.id)}
                  onClick={() => choose(supplier.id)}
                >
                  Choose {supplier.name}
                </button>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
