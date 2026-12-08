import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ACTIVE_EVENT } from "../../data";
import { Link } from "react-router-dom";
import { featuresInCategory, marketplaceCategories } from "../../event-state/eventState";
import { formatDayMonth } from "../../dates";
import { useEventState } from "../../event-state/store";
import { CategoryPicture } from "../../visuals/SupplierPicture";
import { categoryPath } from "./links";

type Tile = ReturnType<typeof marketplaceCategories>[number] & { inEvent: number };

/**
 * The Marketplace: one tile per category, with how many suppliers it lists and how many the event already has.
 * The categories in the event lead; the rest fold under "More categories" (ticket 65 F9). Every tile's picture
 * is night blue: the line drawings as drawn, the photos graded to the same blue (marketplace.css).
 */
export default function MarketplaceHome() {
  const state = useEventState();
  const [showMore, setShowMore] = useState(false);
  const tiles: Tile[] = marketplaceCategories().map((entry) => ({
    ...entry,
    inEvent: featuresInCategory(state, entry.category.id).length,
  }));
  const inEvent = tiles.filter((tile) => tile.inEvent > 0);
  const more = tiles.filter((tile) => tile.inEvent === 0);
  return (
    <>
      <h1>Marketplace</h1>
      <p className="page-lead">
        Everything Bash lists, by category. For {ACTIVE_EVENT.name}: {ACTIVE_EVENT.guests} guests on {formatDayMonth(ACTIVE_EVENT.date)}{" "}
        in the {ACTIVE_EVENT.area}.
      </p>
      <h2 className="section-heading">In your event</h2>
      <CategoryTiles tiles={inEvent} />
      {more.length > 0 && (
        <>
          <button
            type="button"
            className="btn-small more-categories"
            aria-expanded={showMore}
            aria-controls="more-categories"
            onClick={() => setShowMore(!showMore)}
          >
            <ChevronDown size={14} aria-hidden="true" className={showMore ? "chevron-open" : undefined} />
            More categories <span className="numbers">({more.length})</span>
          </button>
          <div id="more-categories" hidden={!showMore}>
            <CategoryTiles tiles={more} />
          </div>
        </>
      )}
    </>
  );
}

function CategoryTiles({ tiles }: { tiles: Tile[] }) {
  return (
    <ul className="category-tiles">
      {tiles.map(({ category, supplierCount, inEvent }) => {
        const noun = category.id === "venue" ? "venues" : "suppliers";
        return (
          <li key={category.id}>
            <Link to={categoryPath(category.id)} className="category-tile card">
              <span className="category-tile-picture">
                <CategoryPicture category={category.id} name={category.name} />
              </span>
              <span className="category-tile-name">{category.name}</span>
              <span className="category-tile-meta">
                <span>
                  <span className="numbers">{supplierCount}</span> {noun}
                </span>
                {inEvent > 0 && (
                  <span className="badge badge-mist">
                    <span>
                      <span className="numbers">{inEvent}</span>&nbsp;in your event
                    </span>
                  </span>
                )}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
