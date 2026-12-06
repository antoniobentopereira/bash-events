// What picture each supplier and venue in the Marketplace shows: a photo (venues, food, drink,
// decoration, cake, photography and the other things guests see) or a blueprint line drawing
// (the technical things). Photos are bundled WebP files in src/assets/photos, named after the
// supplier: <supplier id>-640.webp and -1280.webp, or <venue id>-<n>-... for a venue's gallery. A
// photo whose source was small has no -1280 file, and some files are narrower than their name says:
// photoWidths.ts (generated) holds each file's real width, so the srcset and the display width are true.
// A photo not bundled yet shows a placeholder, so the screens never wait on the pictures.

import type { CategoryId, Package, Supplier } from "../data";
import { MARKETPLACE } from "../marketplace";
import { PHOTO_CREDITS } from "./credits";
import { PHOTO_WIDTHS } from "./photoWidths";

/** Categories drawn as blueprints: what you get, at the event's scale. */
export const BLUEPRINT_CATEGORIES = ["sound", "lighting", "generator", "security", "cleaning", "valet", "tents", "transport"] as const;
export type BlueprintKind = (typeof BLUEPRINT_CATEGORIES)[number];

/** Drawn only for a Marketplace tile: categories whose suppliers' pictures are logos (critique F15). */
export type ServiceDrawing = "ceremonialist" | "hostesses";

/** Photos in each venue's gallery. */
export const VENUE_GALLERY_SIZE = 3;

export interface Photo {
  stem: string;
  alt: string;
  /** Undefined until the photo is bundled: the screen shows a placeholder. */
  small?: string;
  /** Undefined where the source was too small for more than the 640 file. */
  large?: string;
  /** The widest file's real width in pixels: the photo is never shown wider (0 until bundled). */
  maxWidth: number;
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

/** One bundled photo by its file stem: a supplier's, a venue gallery's or a Marketplace tile's. */
export function photoByStem(stem: string, fallbackAlt = stem): Photo {
  const small = PHOTO_WIDTHS[`${stem}-640.webp`] ?? 0;
  const large = PHOTO_WIDTHS[`${stem}-1280.webp`] ?? 0;
  return {
    stem,
    alt: PHOTO_CREDITS[stem]?.alt ?? fallbackAlt,
    small: url(`${stem}-640.webp`),
    large: url(`${stem}-1280.webp`),
    maxWidth: Math.max(small, large),
  };
}

/** The srcset with each file's real width, so the browser picks the file it actually needs. */
export function photoSrcSet(photo: Photo): string {
  const files = [[photo.small, PHOTO_WIDTHS[`${photo.stem}-640.webp`]], [photo.large, PHOTO_WIDTHS[`${photo.stem}-1280.webp`]]];
  return files
    .filter(([file, width]) => file && width)
    .map(([file, width]) => `${file} ${width}w`)
    .join(", ");
}

export function visualFor(supplier: Supplier): Visual {
  if (isBlueprint(supplier.category)) return { kind: "blueprint", drawing: supplier.category };
  const photos = photoStems(supplier).map((stem) => photoByStem(stem, supplier.name));
  return { kind: "photo", category: supplier.category, photos };
}

/** A category's tile picture: a photo that shows the category, or a line drawing; never a supplier's logo. */
export type CategoryImage = { kind: "photo"; photo: Photo } | { kind: "blueprint"; drawing: BlueprintKind | ServiceDrawing };

/** Tiles that do not show their first supplier's photo (critique F15): the "18" balloons are not a 15th. */
const TILE_PHOTOS: Partial<Record<CategoryId, string>> = { "photo-booth": "booth-flash" };
const SERVICE_DRAWINGS: readonly string[] = ["ceremonialist", "hostesses"] satisfies ServiceDrawing[];

/** The picture a category's Marketplace tile shows. */
export function categoryImage(category: CategoryId): CategoryImage {
  if (isBlueprint(category)) return { kind: "blueprint", drawing: category };
  if (SERVICE_DRAWINGS.includes(category)) return { kind: "blueprint", drawing: category as ServiceDrawing };
  // Every category lists suppliers, so there is always a first one to fall back on.
  const first = MARKETPLACE.find((s) => s.category === category)!;
  return { kind: "photo", photo: photoByStem(TILE_PHOTOS[category] ?? photoStems(first)[0], first.name) };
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
