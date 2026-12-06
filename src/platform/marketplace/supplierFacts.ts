import type { Supplier } from "../../data";

/** The average rating of a supplier's Packages, to one decimal. */
export const supplierRating = (supplier: Supplier): number =>
  Math.round((supplier.packages.reduce((sum, p) => sum + p.rating, 0) / supplier.packages.length) * 10) / 10;

/** What its cheapest Package costs ("from R$..."). */
export const lowestPrice = (supplier: Supplier): number => Math.min(...supplier.packages.map((p) => p.price));
