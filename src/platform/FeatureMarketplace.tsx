import { Check, Info, Sparkles } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { bashsChoice, canChoose, choiceName, choosePackage, getFeatures, suppliersThatFit } from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { answersChoice } from "../tour/tourScript";
import { tourChosePackage, useRingedFeature, useTour, waitingChoice } from "../tour/tourStore";
import { BackLink } from "../ui/BackLink";
import { announce } from "../ui/Announcer";
import { SupplierPicture } from "../visuals/SupplierPicture";

/**
 * The marketplace for one feature category (venue, sound, ...): each supplier's Packages as cards,
 * with a Choose button per Package: the current choice on top, the other options below. Its full
 * redesign is ticket 27.
 */
export default function FeatureMarketplace() {
  const { featureId = "" } = useParams();
  const state = useEventState();
  const navigate = useNavigate();
  const tour = useTour();
  const feature = getFeatures(state).find((f) => f.id === featureId);

  if (!feature) {
    return (
      <>
        <BackLink />
        <h1>Feature marketplace</h1>
        <p>There is no such Event feature.</p>
      </>
    );
  }

  const canChange = canChoose(state, feature.id);
  // At a Tour Choice point on this feature, even the Package already chosen can be picked.
  const waiting = waitingChoice(tour);
  const atChoicePoint = waiting?.kind === "supplier" && waiting.featureId === feature.id;
  const canPick = (packageId: string) =>
    canChange && (atChoicePoint ? answersChoice(tour.step, feature.id, packageId) : packageId !== feature.package.id);
  // Included with venue features have nothing to choose: the card shows what the venue provides.
  // Otherwise the suppliers that fit the event, plus the current choice if it does not ("Show all" comes with ticket 27).
  const fitting = suppliersThatFit(feature.category);
  const suppliers = feature.includedWithVenue ? [feature.supplier] : fitting.includes(feature.supplier) ? fitting : [feature.supplier, ...fitting];
  const offers = suppliers.flatMap((supplier) => supplier.packages.map((pkg) => ({ supplier, pkg })));
  // One filled action per screen: Bash's Choice when it can be picked, else the one Package left to pick.
  const pickable = offers.filter(({ pkg }) => canPick(pkg.id));
  const choice = bashsChoice(state, feature.id);
  const primaryId =
    choice && canPick(choice.packageId) ? choice.packageId : pickable.length === 1 ? pickable[0].pkg.id : undefined;
  // While the Tour waits on this feature's Choice point, every Package that answers it gets the ring.
  const ringed = useRingedFeature() === feature.id;
  const buttonClass = (packageId: string) =>
    [primaryId === packageId && "btn-primary", ringed && "choice-target"].filter(Boolean).join(" ") || undefined;

  // The chosen Package gets its own section at the top; every other Package is an option below.
  const current = offers.find(({ pkg }) => pkg.id === feature.package.id);
  const others = offers.filter(({ pkg }) => pkg.id !== feature.package.id);

  const included = feature.includedWithVenue;

  function listing({ supplier, pkg }: (typeof offers)[number], isCurrent: boolean) {
    const recommended = choice?.packageId === pkg.id;
    const name = choiceName(supplier, pkg);
    const classes = ["card", "listing", isCurrent && "listing-chosen listing-current", recommended && "listing-bashs-choice"];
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
        <div className="listing-main">
          <SupplierPicture supplier={supplier} pkg={pkg} />
          <div className="listing-head">
            <h3>{supplier.name}</h3>
            {isCurrent && (
              <span className="badge badge-mist">
                <Check size={14} aria-hidden="true" />
                Chosen
              </span>
            )}
          </div>
          {!included && <p className="listing-package">{pkg.name} package</p>}
          <p className="listing-price">
            {included ? "Included with venue" : <span className="numbers">{formatMoney(pkg.price)}</span>}
          </p>
        </div>
        <ul className="listing-facts">
          {supplier.venue && (
            <li>
              Capacity: <span className="numbers">{supplier.venue.capacity}</span> guests
            </li>
          )}
          {pkg.includes.length > 0 && <li>Includes: {pkg.includes.join(", ")}</li>}
          {!included && (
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
          // The card already names the supplier; screen readers still hear which one.
          <button type="button" className={buttonClass(pkg.id)} aria-label={`Choose ${name}`} onClick={() => choose(name, pkg.id)}>
            Choose this one
          </button>
        )}
      </section>
    );
  }

  function choose(name: string, packageId: string) {
    act(choosePackage, feature!.id, packageId);
    announce(`${feature!.name}: ${name} chosen.`);
    // A pick that answers the Tour's Choice point moves the Tour on, which shows the next screen.
    if (!tourChosePackage(feature!.id, packageId)) navigate("/platform/event");
  }

  return (
    <>
      <BackLink />
      <h1>{feature.name} marketplace</h1>
      {feature.includedWithVenue && (
        <p className="notice">
          <Info size={16} aria-hidden="true" />
          This feature comes with the venue, so there is nothing to choose.
        </p>
      )}
      {!feature.includedWithVenue && !canChange && (
        <p className="notice">
          <Info size={16} aria-hidden="true" />
          Already requested from {feature.choiceName}: its contract is signed, so the choice can no longer change here.
        </p>
      )}
      <h2 className="section-heading">Current {feature.name}</h2>
      {current && listing(current, true)}
      {others.length > 0 && (
        <>
          <h2 className="section-heading">Other options</h2>
          <div className="listings">{others.map((offer) => listing(offer, false))}</div>
        </>
      )}
    </>
  );
}
