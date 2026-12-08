// The 3D Studio's three preset views (stage 5): where the camera stands and what it looks at, for the chosen
// venue's twin. Plain numbers only (no three.js), so it is tested; StudioCanvas moves the camera there.

import type { SceneObject } from "../../event-state/studioScene";
import { centre, type Rect, type TwinLayout } from "./twinLayout";

export type StudioViewId = "overview" | "entrance" | "dance-floor";

export const STUDIO_VIEWS: { id: StudioViewId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "entrance", label: "From the entrance" },
  { id: "dance-floor", label: "Dance floor" },
];

export type Vec3 = [number, number, number];

export interface Pose {
  position: Vec3;
  target: Vec3;
}

/** The orbit controls' limits; every preset view sits inside them, so orbiting from it never makes the camera jump. */
export const ORBIT = { minDistance: 8, maxDistance: 150, maxPolarAngle: Math.PI * 0.49 };

/**
 * Where Overview stands for a room of OVERVIEW_ROOM's size, from what it looks at: above the front right corner, a
 * three-quarter view close enough that the party, not the roof, is the subject.
 */
const OVERVIEW: Vec3 = [10, 17, 26];
const OVERVIEW_ROOM = { width: 32, depth: 22 };

/**
 * The camera's pose for a view. `aspect` is the canvas's width over its height: Overview steps back for a bigger
 * twin and on a canvas narrower than it is wide enough for the room (a phone held upright).
 */
export function studioView(view: StudioViewId, layout: TwinLayout, aspect: number): Pose {
  const [, danceZ] = centre(layout.danceFloor);
  switch (view) {
    case "overview": {
      const scale = Math.max(layout.twin.width / OVERVIEW_ROOM.width, layout.twin.depth / OVERVIEW_ROOM.depth);
      const stepBack = scale * Math.max(1, 1.5 / aspect);
      // Aimed between the room's middle and the dance floor, so the party sits in the middle of the frame.
      const target: Vec3 = [0, 0, danceZ / 2];
      return { position: [OVERVIEW[0] * stepBack, OVERVIEW[1] * stepBack, target[2] + OVERVIEW[2] * stepBack], target };
    }
    case "entrance":
      // On the threshold, just outside the doorway, looking over the guests' heads to the dance floor and the booth.
      return { position: [0, 1.7, layout.entrance.z1 + 1], target: [0, 1, danceZ] };
    case "dance-floor":
      // From the front right, above the crowd and clear of the flower arch, with the booth and the speakers behind.
      return { position: [9, 8, layout.danceFloor.z1 + 7], target: [0, 0.5, danceZ] };
  }
}

/**
 * Whether the roof's frame is drawn for the last view asked for: from Overview, above the room, it shows the
 * venue; the views from inside the room (the entrance, the dance floor) leave it out, so no rib crosses the party
 * (critique F2).
 */
export function showsRoof(view: StudioViewId): boolean {
  return view === "overview";
}

/** How far the camera stands from a selected feature's objects when it frames them. */
const FRAME_DISTANCE = 16;
/** How far up it looks down at them, at least (radians above the horizon). */
const FRAME_ELEVATION = 0.6;

/**
 * The point to frame for the `index`th feature that puts this kind of object in the scene: its objects' middle, a
 * metre up. Null when there is nothing small to frame: the venue (the room) and the decoration fill the room, and a
 * bar or buffet that found no stretch of wall is not in the picture.
 */
export function focusPoint(layout: TwinLayout, kind: SceneObject["kind"], index: number): Vec3 | null {
  const at = (rect: Rect | null | undefined, y = 1): Vec3 | null => {
    if (!rect) return null;
    const [x, z] = centre(rect);
    return [x, y, z];
  };
  switch (kind) {
    case "venue":
    case "decoration":
      return null;
    case "dj-booth":
      return at(layout.booth);
    case "speakers":
      return layout.speakers.length ? at(span(layout.speakers)) : null;
    case "bar":
      return at(layout.bars[index]);
    case "buffet":
      return at(layout.buffets[index]);
    case "cake-table":
      return at(layout.cake);
    case "light-rigs":
      return at(layout.danceFloor, 3);
  }
}

/**
 * A pose that frames a point: the camera comes in from inside the room (half towards the room's middle, half
 * towards where it was, so the glide stays short and a bar on the side wall is seen from the room, not from
 * outside), FRAME_DISTANCE away and looking down at least FRAME_ELEVATION, inside the orbit limits. The room's
 * middle is the origin.
 */
export function framing(point: Vec3, from: Pose): Pose {
  const unit = (x: number, z: number): [number, number] => {
    const length = Math.hypot(x, z);
    return length < 1e-6 ? [0, 0] : [x / length, z / length];
  };
  const [cx, cz] = unit(from.position[0] - point[0], from.position[2] - point[2]);
  const [mx, mz] = unit(-point[0], -point[2]);
  const [dx, dz] = unit(cx + mx, cz + mz);
  const [ux, uz] = dx === 0 && dz === 0 ? [0, 1] : [dx, dz];
  const flat = Math.hypot(from.position[0] - point[0], from.position[2] - point[2]) || 1;
  const rise = Math.atan2(from.position[1] - point[1], flat);
  const elevation = Math.min(Math.max(rise, FRAME_ELEVATION), Math.PI / 2 - 0.15);
  const out = Math.cos(elevation) * FRAME_DISTANCE;
  return {
    position: [point[0] + ux * out, point[1] + Math.sin(elevation) * FRAME_DISTANCE, point[2] + uz * out],
    target: point,
  };
}

/** The rectangle that holds them all. */
function span(rects: Rect[]): Rect {
  return {
    x0: Math.min(...rects.map((r) => r.x0)),
    x1: Math.max(...rects.map((r) => r.x1)),
    z0: Math.min(...rects.map((r) => r.z0)),
    z1: Math.max(...rects.map((r) => r.z1)),
  };
}
