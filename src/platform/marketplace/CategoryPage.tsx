import { CircleCheck, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ACTIVE_EVENT, type Supplier } from "../../data";
import { formatDayMonth } from "../../dates";
import { MARKETPLACE_PATH, supplierPath } from "./links";
import { CATEGORIES } from "../../marketplace";
import { allSuppliers, canRemove, featuresInCategory, fitProblem, suppliersThatFit } from "../../event-state/eventState";
import { useEventState } from "../../event-state/store";
import { formatMoney } from "../../format";
import { BackLink } from "../../ui/BackLink";
import { announce } from "../../ui/Announcer";
import { SupplierPicture } from "../../visuals/SupplierPicture";
import { StatusBadge } from "../../ui/StatusBadge";
import { BashsChoiceReason, BashsChoiceTag } from "./BashsChoiceTag";
import { Rating } from "./Rating";
import { lowestPrice, supplierRating } from "./supplierFacts";
import { useShopping } from "./useShopping";

/**
 * One category: what the event already has there, then the suppliers that fit as cards (Show all
 * lists the rest with why they do not fit). A card opens the supplier's page, where Packages are picked
 * and where the notice says what Choose will do (critique F29: the buttons are there, not here).
 */
export default function CategoryPage() {
  const { categoryId = "" } = useParams();
  const category = CATEGORIES.find((c) => c.id === categoryId);
  if (!category) {
    return (
      <>
        <BackLink to={MARKETPLACE_PATH}>Marketplace</BackLink>
        <h1>Marketplace</h1>
        {/* Not a dead end (critique F30): the way back to every category. */}
        <p>
          There is no such category. <Link to={MARKETPLACE_PATH}>See all categories</Link>
        </p>
      </>
    );
  }
  return <Category categoryId={category.id} />;
}

function Category({ categoryId }: { categoryId: (typeof CATEGORIES)[number]["id"] }) {
  const category = CATEGORIES.find((c) => c.id === categoryId)!;
  const state = useEventState();
  const shop = useShopping(categoryId);
  const [showAll, setShowAll] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  // A new category starts on the suppliers that fit.
  useEffect(() => setShowAll(false), [categoryId]);
  useEffect(() => {
    if (first.current) first.current = false;
    else announce(showAll ? "Showing every supplier." : "Showing the suppliers that fit.");
  }, [showAll]);

  const fitting = suppliersThatFit(categoryId);
  const all = allSuppliers(categoryId);
  const features = featuresInCategory(state, categoryId);
  const noun = categoryId === "venue" ? "venues" : "suppliers";
  const choiceId = shop.choice?.supplierId;
  const shown = (showAll ? all : fitting).slice().sort((a, b) => {
    const rank = (s: Supplier) => (s.id === choiceId ? 0 : 1);
    return rank(a) - rank(b) || supplierRating(b) - supplierRating(a) || lowestPrice(a) - lowestPrice(b);
  });

  const choiceIsPickable = shown.some((s) => s.id === choiceId && s.packages.some((p) => shop.canPick(s, p)));

  return (
    <>
      <BackLink to={MARKETPLACE_PATH}>Marketplace</BackLink>
      <h1 ref={heading} tabIndex={-1}>
        {category.name}
      </h1>

      {features.length > 0 && (
        <section className="in-event card" aria-labelledby="in-event-heading">
          <h2 id="in-event-heading">In your event</h2>
          <ul>
            {features.map((feature) => (
              <li key={feature.id}>
                <span className="in-event-name">{feature.name}</span>
                {feature.includedWithVenue ? (
                  <span>Included with venue</span>
                ) : (
                  <Link to={supplierPath(categoryId, feature.supplier.id, feature.id)}>{feature.choiceName}</Link>
                )}
                <StatusBadge status={feature.status} />
                {canRemove(state, feature.id) && (
                  <button
                    type="button"
                    className="btn-small"
                    aria-label={`Remove ${feature.name} from your event`}
                    onClick={() => {
                      shop.remove(feature.id, feature.name);
                      heading.current?.focus();
                    }}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    Remove
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="fit-line">
        <p>
          {showAll ? (
            <>
              Showing all <span className="numbers">{all.length}</span> {noun}.
            </>
          ) : (
            <>
              Showing <span className="numbers">{fitting.length}</span> of <span className="numbers">{all.length}</span> {noun} that fit{" "}
              <span className="numbers">{ACTIVE_EVENT.guests}</span> guests on {formatDayMonth(ACTIVE_EVENT.date)} in the {ACTIVE_EVENT.area}.
            </>
          )}
        </p>
        <button type="button" aria-pressed={showAll} onClick={() => setShowAll(!showAll)}>
          {showAll ? "Only those that fit" : "Show all"}
        </button>
      </div>

      <ul className="supplier-cards">
        {shown.map((supplier) => {
          const recommended = shop.choice?.supplierId === supplier.id;
          const problem = fitProblem(supplier);
          const mine = features.filter((f) => f.supplier.id === supplier.id);
          // At the Tour's Choice point every venue that answers it is in the spotlight, but only Bash's Choice wears
          // the red ring, so the grid is not a wall of red (critique 4c F7).
          const pickable = shop.ringed && supplier.packages.some((p) => shop.canPick(supplier, p));
          const ring = pickable && (recommended || !choiceIsPickable);
          const classes = [
            "card",
            "supplier-card",
            recommended && "listing-bashs-choice",
            ring ? "choice-target" : pickable && "choice-option",
            problem && "supplier-card-unfit",
          ];
          return (
            <li key={supplier.id} className={classes.filter(Boolean).join(" ")}>
              {recommended && shop.choice && <BashsChoiceTag />}
              <SupplierPicture supplier={supplier} />
              <h3>
                <Link to={supplierPath(categoryId, supplier.id, shop.from)} className="card-link">
                  {supplier.name}
                </Link>
              </h3>
              <p className="supplier-meta">
                {supplier.venue ? (
                  <>
                    {supplier.venue.type}, {supplier.venue.neighbourhood}. Up to <span className="numbers">{supplier.venue.capacity}</span> guests.
                  </>
                ) : (
                  <>
                    <span className="numbers">{supplier.packages.length}</span> Packages
                  </>
                )}
              </p>
              {problem && <p className="fit-note">{problem}</p>}
              {recommended && shop.choice && <BashsChoiceReason choice={shop.choice} />}
              {/* The card's footer: rating, price and, once booked, "In your event" in the same line (ticket 65 F10). */}
              <p className="supplier-line">
                <Rating value={supplierRating(supplier)} />
                <span>
                  from <span className="numbers">{formatMoney(lowestPrice(supplier))}</span>
                </span>
                {mine.length > 0 && (
                  <span className="supplier-in-event">
                    <CircleCheck size={14} aria-hidden="true" />
                    In your event as {mine.map((f) => f.name).join(", ")}
                  </span>
                )}
              </p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
