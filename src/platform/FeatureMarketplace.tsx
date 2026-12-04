import { Check, Info, Sparkles } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { FEATURES } from "../data";
import { bashsChoice, canChoose, choiceName, choosePackage, getFeature } from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { answersChoice } from "../tour/tourScript";
import { tourChosePackage, useRingedFeature, useTour, waitingChoice } from "../tour/tourStore";
import { BackLink } from "../ui/BackLink";
import { announce } from "../ui/Announcer";

/**
 * The marketplace for one feature category (venue, sound, ...): each supplier's Packages as cards,
 * with a Choose button per Package. Its full redesign comes in release 4b.
 */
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
  const canChange = canChoose(state, data.id);
  // At a Tour Choice point on this feature, even the Package already chosen can be picked.
  const waiting = waitingChoice(tour);
  const atChoicePoint = waiting?.kind === "supplier" && waiting.featureId === data.id;
  const canPick = (packageId: string) =>
    canChange && (atChoicePoint ? answersChoice(tour.step, data.id, packageId) : packageId !== feature.package.id);
  const offers = data.suppliers.flatMap((supplier) => supplier.packages.map((pkg) => ({ supplier, pkg })));
  // One filled action per screen: Bash's Choice when it can be picked, else the one Package left to pick.
  const pickable = offers.filter(({ pkg }) => canPick(pkg.id));
  const choice = bashsChoice(data.id);
  const primaryId =
    choice && canPick(choice.packageId) ? choice.packageId : pickable.length === 1 ? pickable[0].pkg.id : undefined;
  // While the Tour waits on this feature's Choice point, every Package that answers it gets the ring.
  const ringed = useRingedFeature() === data.id;
  const buttonClass = (packageId: string) =>
    [primaryId === packageId && "btn-primary", ringed && "choice-target"].filter(Boolean).join(" ") || undefined;

  function choose(name: string, packageId: string) {
    act(choosePackage, data!.id, packageId);
    announce(`${data!.name}: ${name} chosen.`);
    // A pick that answers the Tour's Choice point moves the Tour on, which shows the next screen.
    if (!tourChosePackage(data!.id, packageId)) navigate("/platform/event");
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
          Already requested from {feature.choiceName}: its contract is signed, so the choice can no longer change here.
        </p>
      )}
      <div className="listings">
        {offers.map(({ supplier, pkg }) => {
          const chosen = pkg.id === feature.package.id;
          const recommended = choice?.packageId === pkg.id;
          const name = choiceName(supplier, pkg);
          const classes = ["card", "listing", chosen && "listing-chosen", recommended && "listing-bashs-choice"];
          return (
            <section key={pkg.id} className={classes.filter(Boolean).join(" ")}>
              {recommended && choice && (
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
              {!data.includedWithVenue && <p className="listing-package">{pkg.name} package</p>}
              <p className="listing-price">
                {data.includedWithVenue ? "Included with venue" : <span className="numbers">{formatMoney(pkg.price)}</span>}
              </p>
              <ul className="listing-facts">
                {supplier.capacity !== undefined && (
                  <li>
                    Capacity: <span className="numbers">{supplier.capacity}</span> guests
                  </li>
                )}
                {pkg.includes && <li>Includes: {pkg.includes.join(", ")}</li>}
                {!data.includedWithVenue && (
                  <>
                    <li>{pkg.requiresSinal ? "Sinal required" : "No sinal"}</li>
                    <li>Payment rule: {pkg.paymentRule}</li>
                  </>
                )}
              </ul>
              {recommended && choice && (
                <p className="bashs-choice-reason">
                  <span className="bashs-choice-reason-label">Why Bash picked it</span>
                  {choice.reason}
                </p>
              )}
              {canPick(pkg.id) && (
                <button type="button" className={buttonClass(pkg.id)} onClick={() => choose(name, pkg.id)}>
                  Choose {name}
                </button>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
