// The 3D Studio's scene read (stage 5): what the Studio shows for the current event state. A read only:
// the Studio adds no actions. Every feature in the plan appears whatever its Feature status, either as an
// object in the scene or in the "not in 3D" list.

import { ACTIVE_EVENT, type CategoryId } from "../data";
import { getFeatures, type EventState, type Feature } from "./eventState";

/** How big the speakers are, from the Sound Package's size: the Guardian's tip shows as Small against Large. */
export type SpeakerSize = "Small" | "Large";

/** What a feature puts in the scene. The venue brings its room: the round tables and the dance floor. */
export type SceneObject =
  | { kind: "venue"; tables: number; seatsPerTable: number }
  | { kind: "dj-booth" }
  | { kind: "speakers"; size: SpeakerSize }
  | { kind: "bar" }
  | { kind: "buffet" }
  | { kind: "cake-table" }
  | { kind: "light-rigs" }
  | { kind: "decoration" };

export interface SceneFeature {
  feature: Feature;
  object: SceneObject;
}

export interface StudioScene {
  /** The chosen venue's id when it has a Venue twin; null when it has not been scanned yet. */
  venueTwin: string | null;
  venueName: string;
  /** The features placed in the scene, in the plan's order. */
  inScene: SceneFeature[];
  /** The features with no 3D object, in the plan's order; every feature when the venue is not scanned. */
  notIn3D: Feature[];
}

const SEATS_PER_TABLE = 10;

export function studioScene(state: EventState): StudioScene {
  const features = getFeatures(state);
  const venue = features.find((f) => f.category === "venue")!;
  const venueTwin = venue.supplier.venue?.hasVenueTwin ? venue.supplier.id : null;
  const inScene: SceneFeature[] = [];
  const notIn3D: Feature[] = [];
  for (const feature of features) {
    const object = venueTwin ? objectFor(feature) : null;
    if (object) inScene.push({ feature, object });
    else notIn3D.push(feature);
  }
  return { venueTwin, venueName: venue.supplier.name, inScene, notIn3D };
}

const OBJECTS: Partial<Record<CategoryId, SceneObject>> = {
  dj: { kind: "dj-booth" },
  bar: { kind: "bar" },
  buffet: { kind: "buffet" },
  cake: { kind: "cake-table" },
  lighting: { kind: "light-rigs" },
  decoration: { kind: "decoration" },
};

/** Null for features with no 3D object: services (Photographer, Security...) and those Included with venue. */
function objectFor(feature: Feature): SceneObject | null {
  if (feature.includedWithVenue) return null;
  if (feature.category === "venue") {
    return { kind: "venue", tables: Math.ceil(ACTIVE_EVENT.guests / SEATS_PER_TABLE), seatsPerTable: SEATS_PER_TABLE };
  }
  if (feature.category === "sound") return { kind: "speakers", size: speakerSize(feature.package.maxGuests) };
  return OBJECTS[feature.category] ?? null;
}

/** Up to 400 guests a DJ-grade PA (the Small system); beyond, a line array (the Large system). */
function speakerSize(maxGuests: number | undefined): SpeakerSize {
  return maxGuests !== undefined && maxGuests <= 400 ? "Small" : "Large";
}

/**
 * What the Studio will show, in words (Tour step 6, the Studio preview card): the chosen venue, its Venue twin (null
 * when not scanned yet), how many of the plan's features stand in the room, and the speakers' size (null with no
 * sound in 3D).
 */
export function studioSummary(state: EventState): {
  venueName: string;
  venueTwin: string | null;
  in3D: number;
  features: number;
  speakers: SpeakerSize | null;
} {
  const scene = studioScene(state);
  const speakers = scene.inScene.find((item) => item.object.kind === "speakers")?.object;
  return {
    venueName: scene.venueName,
    venueTwin: scene.venueTwin,
    in3D: scene.inScene.length,
    features: scene.inScene.length + scene.notIn3D.length,
    speakers: speakers?.kind === "speakers" ? speakers.size : null,
  };
}
