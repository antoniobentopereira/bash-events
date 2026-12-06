import type { CategoryId } from "../../data";

export const MARKETPLACE_PATH = "/platform/marketplace";

/**
 * A category's page. `featureId` says which Event feature the visitor came from, so "Choose" there
 * replaces that feature's choice (the Event overview, the contract drawer and the Guardian's tip pass it).
 */
export function categoryPath(category: CategoryId, featureId?: string): string {
  return `${MARKETPLACE_PATH}/${category}${featureId ? `?feature=${featureId}` : ""}`;
}

export function supplierPath(category: CategoryId, supplierId: string, featureId?: string): string {
  return `${MARKETPLACE_PATH}/${category}/${supplierId}${featureId ? `?feature=${featureId}` : ""}`;
}

/** Where an Event feature's supplier link goes: its category, with the feature remembered. */
export function featureMarketplacePath(feature: { id: string; category: CategoryId }): string {
  return categoryPath(feature.category, feature.id);
}
