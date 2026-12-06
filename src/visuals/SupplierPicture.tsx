import { Camera, ImageIcon } from "lucide-react";
import type { CategoryId, Package, Supplier } from "../data";
import { Blueprint } from "./Blueprint";
import { AI_IMAGES, type AiImageId } from "./credits";
import { blueprintScale, categoryImage, photoSrcSet, visualFor, type Photo } from "./visuals";

/** The picture a supplier or venue card shows: its (first) photo, or its blueprint at the Package's scale. */
export function SupplierPicture({ supplier, pkg, className }: { supplier: Supplier; pkg?: Package; className?: string }) {
  const visual = visualFor(supplier);
  if (visual.kind === "blueprint") {
    const shown = pkg ?? supplier.packages[supplier.packages.length - 1];
    return (
      <Blueprint
        drawing={visual.drawing}
        scale={blueprintScale(supplier, shown)}
        label={`${supplier.name}: line drawing of the ${shown.name} package`}
        className={["picture", className].filter(Boolean).join(" ")}
      />
    );
  }
  return <PhotoView photo={visual.photos[0]} className={className} />;
}

/** A category's Marketplace tile picture (critique F15): a photo of the category or a line drawing, never a logo. */
export function CategoryPicture({ category, name }: { category: CategoryId; name: string }) {
  const image = categoryImage(category);
  if (image.kind === "blueprint") return <Blueprint drawing={image.drawing} scale={2} label={`${name}: line drawing`} className="picture" />;
  return <PhotoView photo={image.photo} />;
}

/** One photo, in the size the layout needs, or a placeholder until it is bundled. */
export function PhotoView({
  photo,
  className,
  sizes = "(min-width: 60rem) 24rem, calc(100vw - 3rem)",
  priority = false,
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  /** The page's main photo: loaded at once, not lazily. */
  priority?: boolean;
}) {
  const classes = ["picture", className].filter(Boolean).join(" ");
  if (!photo.small)
    return (
      <div className={`${classes} picture-placeholder`} role="img" aria-label={`${photo.alt} (photo coming soon)`}>
        <Camera size={20} aria-hidden="true" />
      </div>
    );
  // Never drawn wider than its widest file, so a small source is not stretched (audit N1). The page's
  // main photo loads first (audit N2); the rest wait until they are near the screen.
  return (
    <img
      className={classes}
      src={photo.small}
      srcSet={photoSrcSet(photo)}
      sizes={sizes}
      alt={photo.alt}
      style={{ maxWidth: photo.maxWidth }}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

const AI_FILES = import.meta.glob<string>("../assets/ai/*.webp", { eager: true, query: "?url", import: "default" });

/** One of Antonio's AI images (a portrait, Sofia's moodboard, a decoration concept), or its placeholder until it is in. */
export function AiPicture({ id, className }: { id: AiImageId; className?: string }) {
  const image = AI_IMAGES[id];
  const src = AI_FILES[`../assets/ai/${id}.webp`];
  const classes = ["picture", className].filter(Boolean).join(" ");
  if (!src)
    return (
      <div className={`${classes} picture-placeholder`} role="img" aria-label={`${image.alt} (image coming soon)`}>
        <ImageIcon size={20} aria-hidden="true" />
        <span>{image.label}</span>
      </div>
    );
  return <img className={classes} src={src} alt={image.alt} loading="lazy" decoding="async" />;
}

const AVATAR_FILES = import.meta.glob<string>("../assets/ai/avatars/*.webp", { eager: true, query: "?url", import: "default" });

/**
 * A person's round avatar: their AI portrait's face (a 96 px crop, see scripts/webp.py avatar), or
 * their initials on deep blue until it is in. Decorative: the name always sits beside it.
 */
export function PortraitAvatar({ id, initials, className }: { id: "ana" | "juliana"; initials: string; className?: string }) {
  const src = AVATAR_FILES[`../assets/ai/avatars/${id}.webp`];
  const classes = ["avatar", className].filter(Boolean).join(" ");
  if (!src)
    return (
      <span className={classes} aria-hidden="true">
        {initials}
      </span>
    );
  return <img className={`${classes} avatar-photo`} src={src} alt="" width={32} height={32} decoding="async" />;
}
