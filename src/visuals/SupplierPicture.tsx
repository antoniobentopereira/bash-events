import { Camera, ImageIcon } from "lucide-react";
import type { Package, Supplier } from "../data";
import { Blueprint } from "./Blueprint";
import { AI_IMAGES, type AiImageId } from "./credits";
import { blueprintScale, visualFor, type Photo } from "./visuals";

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

/** One photo, in the size the layout needs, or a placeholder until it is bundled. */
export function PhotoView({ photo, className, sizes = "(min-width: 60rem) 24rem, 100vw" }: { photo: Photo; className?: string; sizes?: string }) {
  const classes = ["picture", className].filter(Boolean).join(" ");
  if (!photo.small || !photo.large)
    return (
      <div className={`${classes} picture-placeholder`} role="img" aria-label={`${photo.alt} (photo coming soon)`}>
        <Camera size={20} aria-hidden="true" />
      </div>
    );
  return <img className={classes} src={photo.small} srcSet={`${photo.small} 640w, ${photo.large} 1280w`} sizes={sizes} alt={photo.alt} loading="lazy" decoding="async" />;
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
