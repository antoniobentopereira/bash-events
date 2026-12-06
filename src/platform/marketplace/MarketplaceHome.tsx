import { ACTIVE_EVENT } from "../../data";
import { Link } from "react-router-dom";
import { featuresInCategory, marketplaceCategories } from "../../event-state/eventState";
import { formatDayMonth } from "../../dates";
import { useEventState } from "../../event-state/store";
import { CategoryPicture } from "../../visuals/SupplierPicture";
import { categoryPath } from "./links";

/** The Marketplace: one tile per category, with how many suppliers it lists and how many the event already has. */
export default function MarketplaceHome() {
  const state = useEventState();
  return (
    <>
      <h1>Marketplace</h1>
      <p className="page-lead">
        Everything Bash lists, by category. For {ACTIVE_EVENT.name}: {ACTIVE_EVENT.guests} guests on {formatDayMonth(ACTIVE_EVENT.date)}{" "}
        in the {ACTIVE_EVENT.area}.
      </p>
      <ul className="category-tiles">
        {marketplaceCategories().map(({ category, supplierCount }) => {
          const inEvent = featuresInCategory(state, category.id).length;
          const noun = category.id === "venue" ? "venues" : "suppliers";
          return (
            <li key={category.id}>
              <Link to={categoryPath(category.id)} className="category-tile card">
                <CategoryPicture category={category.id} name={category.name} />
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
    </>
  );
}
