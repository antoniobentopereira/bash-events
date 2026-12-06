// What picture each supplier and venue in the Marketplace shows: a photo (venues, food, drink,
// decoration, cake, photography and the other things guests see) or a blueprint line drawing
// (the technical things). Photos are bundled WebP files in src/assets/photos, named after the
// supplier: <supplier id>-640.webp and -1280.webp, or <venue id>-<n>-... for a venue's gallery.
// A photo not bundled yet shows a placeholder, so the screens never wait on the pictures.

import type { CategoryId, Package, Supplier } from "../data";
import { MARKETPLACE } from "../marketplace";
import { PHOTO_CREDITS } from "./credits";

/** Categories drawn as blueprints: what you get, at the event's scale. */
export const BLUEPRINT_CATEGORIES = ["sound", "lighting", "generator", "security", "cleaning", "valet", "tents", "transport"] as const;
export type BlueprintKind = (typeof BLUEPRINT_CATEGORIES)[number];

/** Photos in each venue's gallery. */
export const VENUE_GALLERY_SIZE = 3;

export interface Photo {
  stem: string;
  alt: string;
  /** Undefined until the photo is bundled: the screen shows a placeholder. */
  small?: string;
  large?: string;
}

export type Visual = { kind: "photo"; category: CategoryId; photos: Photo[] } | { kind: "blueprint"; drawing: BlueprintKind };

// Every bundled photo, as built URLs keyed by file name.
const FILES = import.meta.glob<string>("../assets/photos/*.webp", { eager: true, query: "?url", import: "default" });
const url = (file: string) => FILES[`../assets/photos/${file}`];

function isBlueprint(category: CategoryId): category is BlueprintKind {
  return (BLUEPRINT_CATEGORIES as readonly string[]).includes(category);
}

/** The photo file stems a supplier shows: one, or a venue's gallery. */
export function photoStems(supplier: Supplier): string[] {
  if (isBlueprint(supplier.category)) return [];
  if (supplier.category !== "venue") return [supplier.id];
  return Array.from({ length: VENUE_GALLERY_SIZE }, (_, i) => `${supplier.id}-${i + 1}`);
}

/** One bundled photo by its file stem (a past event's cover). */
export function photoByStem(stem: string): Photo {
  return { stem, alt: PHOTO_CREDITS[stem]?.alt ?? stem, small: url(`${stem}-640.webp`), large: url(`${stem}-1280.webp`) };
}

export function visualFor(supplier: Supplier): Visual {
  if (isBlueprint(supplier.category)) return { kind: "blueprint", drawing: supplier.category };
  const photos = photoStems(supplier).map((stem) => ({
    stem,
    alt: PHOTO_CREDITS[stem]?.alt ?? supplier.name,
    small: url(`${stem}-640.webp`),
    large: url(`${stem}-1280.webp`),
  }));
  return { kind: "photo", category: supplier.category, photos };
}

export type BlueprintScale = 1 | 2 | 3;

/**
 * How big the drawing's rig is, from the Package: by the most guests it serves where size matters
 * (up to 150, up to 400, more), else by its tier in the category (LED wash, dance floor, scenic).
 */
export function blueprintScale(supplier: Supplier, pkg: Package): BlueprintScale {
  if (pkg.maxGuests !== undefined) return pkg.maxGuests <= 150 ? 1 : pkg.maxGuests <= 400 ? 2 : 3;
  const slug = (p: Package, s: Supplier) => p.id.slice(s.id.length + 1);
  // The tiers are the Package slugs of the category's widest range, cheapest first.
  const widest = MARKETPLACE.filter((s) => s.category === supplier.category).reduce<Supplier | undefined>(
    (best, s) => (!best || s.packages.length > best.packages.length ? s : best),
    undefined,
  );
  const tiers = widest ? [...widest.packages].sort((a, b) => a.price - b.price).map((p) => slug(p, widest)) : [];
  const tier = tiers.indexOf(slug(pkg, supplier));
  if (tier < 0) return 2;
  // With only two tiers, they are the middle and the top.
  return Math.min(3, tier + 1 + Math.max(0, 3 - tiers.length)) as BlueprintScale;
}
