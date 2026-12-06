// Where every bundled picture comes from. A photo is bundled only with its credit here; the test
// in visuals.test.ts fails otherwise.

export interface PhotoCredit {
  /** What the photo shows, for screen readers. */
  alt: string;
  /** The photo's page on Unsplash or Pexels. */
  source: string;
  author: string;
  licence: "Unsplash License" | "Pexels License";
}

/** Keyed by file stem: the supplier id, or <venue id>-<n> for a venue's gallery. */
export const PHOTO_CREDITS: Record<string, PhotoCredit> = {};

export type AiImageId = "ana" | "juliana" | "sofia-moodboard" | "decoration-concept-1" | "decoration-concept-2" | "decoration-concept-3";

export interface AiImage {
  alt: string;
  /** Shown on the placeholder until Antonio's image is in. */
  label: string;
}

/**
 * Images Antonio makes by hand with an image tool (no image API, no key in the code). The prompts
 * are in ticket 26's comments; he drops each as src/assets/ai/<id>.webp and it replaces the
 * placeholder.
 */
export const AI_IMAGES: Record<AiImageId, AiImage> = {
  ana: { alt: "Ana Ribeiro, the organiser", label: "Ana" },
  juliana: { alt: "Juliana Costa, Ana's Guardian", label: "Juliana" },
  "sofia-moodboard": { alt: "Sofia's moodboard for her festa de 15 anos", label: "Sofia's moodboard" },
  "decoration-concept-1": { alt: "Decoration concept: the entrance and the photo backdrop", label: "Concept 1" },
  "decoration-concept-2": { alt: "Decoration concept: the guest tables and the lounges", label: "Concept 2" },
  "decoration-concept-3": { alt: "Decoration concept: the sweets table and the dance floor", label: "Concept 3" },
};
