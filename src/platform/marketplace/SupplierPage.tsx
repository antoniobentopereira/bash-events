import { Check, Plus, Trash2, TriangleAlert, Users } from "lucide-react";
import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { ACTIVE_EVENT, type Package, type Supplier } from "../../data";
import { CATEGORIES, MARKETPLACE } from "../../marketplace";
import { choiceName, featuresInCategory, canRemove, fitProblem, planTotal, type EventState, type Feature } from "../../event-state/eventState";
import { useEventState } from "../../event-state/store";
import { formatMoney } from "../../format";
import { BackLink } from "../../ui/BackLink";
import { PhotoView, SupplierPicture } from "../../visuals/SupplierPicture";
import { visualFor } from "../../visuals/visuals";
import { BashsChoiceReason, BashsChoiceTag } from "./BashsChoiceTag";
import { IncludeChips } from "./IncludeChips";
import { categoryPath, MARKETPLACE_PATH } from "./links";
import { Rating } from "./Rating";
import { supplierRating } from "./supplierFacts";
import { TargetNotice } from "./TargetNotice";
import { useShopping } from "./useShopping";

/** One supplier or venue: gallery, what is included, capacity and its Packages side by side. */
export default function SupplierPage() {
  const { categoryId = "", supplierId = "" } = useParams();
  const category = CATEGORIES.find((c) => c.id === categoryId);
  const supplier = MARKETPLACE.find((s) => s.id === supplierId && s.category === categoryId);
  if (!category || !supplier) {
    const back = category ? categoryPath(category.id) : MARKETPLACE_PATH;
    return (
      <>
        <BackLink to={back}>{category?.name ?? "Marketplace"}</BackLink>
        <h1>Marketplace</h1>
        <p>
          There is no such supplier.{" "}
          <Link to={back}>{category ? `See everyone in ${category.name}` : "See all categories"}</Link>
        </p>
      </>
    );
  }
  return <SupplierContent supplier={supplier} categoryName={category.name} />;
}

function SupplierContent({ supplier, categoryName }: { supplier: Supplier; categoryName: string }) {
  const state = useEventState();
  const shop = useShopping(supplier.category);
  const features = featuresInCategory(state, supplier.category);
  const visual = visualFor(supplier);
  const venue = supplier.venue;
  const recommended = shop.choice?.supplierId === supplier.id;
  const problem = fitProblem(supplier);
  // A drawing is capped, so the Packages show above the fold (critique F14); a venue's photos make a grid.
  const galleryKind = visual.kind === "blueprint" ? "gallery-drawing" : visual.photos.length > 1 ? "gallery-many" : "";

  // One filled action per screen: the Package Bash's Choice picked when it can be chosen or added, else the one left to choose.
  const pickable = supplier.packages.filter((p) => shop.canPick(supplier, p));
  const choicePackage = recommended ? shop.choice?.packageId : undefined;
  const choiceActionable = !!choicePackage && supplier.packages.some((p) => p.id === choicePackage && (shop.canPick(supplier, p) || (!shop.target && shop.canAdd(supplier, p))));
  const fillId = choiceActionable ? choicePackage : pickable.length === 1 ? pickable[0].id : undefined;

  return (
    <>
      <BackLink to={categoryPath(supplier.category, shop.from)}>{categoryName}</BackLink>
      <header className="supplier-header">
        <div>
          <h1>{supplier.name}</h1>
          <p className="supplier-meta">
            {venue ? `${venue.type}, ${venue.neighbourhood}` : categoryName}
            {" · "}
            <Rating value={supplierRating(supplier)} />
          </p>
          {venue && <p className="supplier-style">{venue.style}.</p>}
        </div>
        {venue && (
          <figure className="capacity">
            <Users size={16} aria-hidden="true" />
            <span className="numbers capacity-figure">{venue.capacity}</span>
            <span className="capacity-unit">guests at most</span>
            <span className="capacity-bar" aria-hidden="true">
              <span style={{ width: `${Math.min(100, (ACTIVE_EVENT.guests / venue.capacity) * 100)}%` }} />
            </span>
            <figcaption>
              {ACTIVE_EVENT.guests <= venue.capacity ? `Room for your ${ACTIVE_EVENT.guests} guests.` : `Too small for your ${ACTIVE_EVENT.guests} guests.`}
            </figcaption>
          </figure>
        )}
      </header>

      {problem && <p className="fit-note fit-note-block">{problem}, so it cannot be added to your event.</p>}

      <div className={`gallery ${galleryKind}`.trim()}>
        {visual.kind === "photo" ? (
          visual.photos.map((photo, i) => (
            <PhotoView key={photo.stem} photo={photo} priority={i === 0} sizes="(min-width: 60rem) 36rem, calc(100vw - 3rem)" />
          ))
        ) : (
          <SupplierPicture supplier={supplier} />
        )}
      </div>

      {recommended && shop.choice && (
        <div className="supplier-choice">
          <BashsChoiceTag />
          <BashsChoiceReason choice={shop.choice} />
        </div>
      )}

      <h2 className="section-heading">{supplier.packages.length > 1 ? "Packages" : "Package"}</h2>
      {/* What Choose and Add to event will do, beside them (critique F29). */}
      <TargetNotice category={supplier.category} target={shop.target} supplierId={supplier.id} />
      <ul className="package-cards">
        {supplier.packages.map((pkg) => (
          <PackageCard key={pkg.id} supplier={supplier} pkg={pkg} shop={shop} filled={fillId === pkg.id} inEvent={features.filter((f) => f.package.id === pkg.id)} />
        ))}
      </ul>
    </>
  );
}

function PackageCard({
  supplier,
  pkg,
  shop,
  filled,
  inEvent,
}: {
  supplier: Supplier;
  pkg: Package;
  shop: ReturnType<typeof useShopping>;
  filled: boolean;
  inEvent: ReturnType<typeof featuresInCategory>;
}) {
  const state = useEventState();
  const name = choiceName(supplier, pkg);
  const problem = fitProblem(supplier, pkg);
  const recommended = shop.choice?.packageId === pkg.id;
  const ring = shop.ringed && shop.canPick(supplier, pkg);
  // Adding or removing swaps the buttons, so focus moves to the Package's name.
  const title = useRef<HTMLHeadingElement>(null);
  const andStay = (action: () => void) => () => {
    action();
    title.current?.focus();
  };
  // Only Bash's Choice gets a border (critique F22); "In your event" is a badge inside the card.
  const classes = ["card", "package-card", recommended && "listing-bashs-choice"];
  const cls = (fill: boolean) => [fill && "btn-primary", ring && "choice-target"].filter(Boolean).join(" ") || undefined;

  return (
    <li className={classes.filter(Boolean).join(" ")}>
      <h3 ref={title} tabIndex={-1}>
        {pkg.name}
      </h3>
      <p className="package-price">
        <span className="numbers">{formatMoney(pkg.price)}</span>
        <Rating value={pkg.rating} />
      </p>
      <IncludeChips items={pkg.includes} />
      <ul className="package-facts">
        {pkg.maxGuests !== undefined && !supplier.venue && (
          <li>
            Up to <span className="numbers">{pkg.maxGuests}</span> guests
          </li>
        )}
        <li>{pkg.requiresSinal ? "Sinal required" : "No sinal"}</li>
        <li>Payment rule: {pkg.paymentRule}</li>
      </ul>
      {shop.target && shop.canPick(supplier, pkg) && (inEvent.length === 0 || shop.atChoicePoint) && (
        <ChooseCost state={state} target={shop.target} price={pkg.price} />
      )}
      <div className="package-actions">
        {problem ? (
          <p className="fit-note">{problem}</p>
        ) : (
          <>
            {inEvent.map((feature) => (
              <p key={feature.id} className="badge badge-mist">
                <Check size={14} aria-hidden="true" />
                In your event as {feature.name}
              </p>
            ))}
            {shop.canPick(supplier, pkg) && (inEvent.length === 0 || shop.atChoicePoint) && (
              <button type="button" className={cls(filled)} aria-label={`Choose ${name}`} onClick={() => shop.choose(supplier, pkg)}>
                Choose
              </button>
            )}
            {shop.canAdd(supplier, pkg) && inEvent.length === 0 && (
              <button type="button" aria-label={`Add ${name} to your event`} onClick={andStay(() => shop.add(supplier, pkg))}>
                <Plus size={16} aria-hidden="true" />
                Add to event
              </button>
            )}
            {inEvent
              .filter((f) => canRemove(state, f.id))
              .map((feature) => (
                <button key={feature.id} type="button" aria-label={`Remove ${feature.name} from your event`} onClick={andStay(() => shop.remove(feature.id, feature.name))}>
                  <Trash2 size={14} aria-hidden="true" />
                  Remove
                </button>
              ))}
          </>
        )}
      </div>
    </li>
  );
}

/**
 * What Choose would do to the money, before the visitor presses it (critique 4c F4): the difference from the
 * Package it replaces, and where the plan would land against the budget.
 */
function ChooseCost({ state, target, price }: { state: EventState; target: Feature; price: number }) {
  const difference = price - target.price;
  const gap = ACTIVE_EVENT.budget - (planTotal(state) - target.price + price);
  const money = (amount: number) => <span className="numbers">{formatMoney(amount)}</span>;
  return (
    <p className="choose-cost">
      {difference === 0 ? (
        <>Same price as {target.choiceName}</>
      ) : (
        <>
          {money(Math.abs(difference))} {difference > 0 ? "more" : "less"} than {target.choiceName}
        </>
      )}
      {" · "}
      {gap < 0 ? (
        <span className="choose-cost-over">
          <TriangleAlert size={14} aria-hidden="true" />
          <span>plan {money(-gap)} over budget</span>
        </span>
      ) : gap === 0 ? (
        "plan on budget"
      ) : (
        <>plan {money(gap)} under budget</>
      )}
    </p>
  );
}
