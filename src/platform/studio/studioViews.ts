// The 3D Studio's three preset views (stage 5): where the camera stands and what it looks at, for the chosen
// venue's twin. Plain numbers only (no three.js), so it is tested; StudioCanvas moves the camera there.

import { centre, type TwinLayout } from "./twinLayout";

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

/** Where Overview stands for a room of OVERVIEW_ROOM's size: above the entrance, looking at the whole room. */
const OVERVIEW: Vec3 = [0, 27, 37];
const OVERVIEW_ROOM = { width: 32, depth: 22 };
/** A guest's eyes, standing. */
const EYE_HEIGHT = 1.6;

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
      return { position: [OVERVIEW[0], OVERVIEW[1] * stepBack, OVERVIEW[2] * stepBack], target: [0, 0, 0] };
    }
    case "entrance":
      // Just inside the doorway, looking across the tables to the dance floor and the DJ booth.
      return { position: [0, EYE_HEIGHT, layout.entrance.z1 - 0.5], target: [0, 0.3, danceZ] };
    case "dance-floor":
      // From the front right, above the crowd and clear of the flower arch, with the booth and the speakers behind.
      return { position: [9, 8, layout.danceFloor.z1 + 7], target: [0, 0.5, danceZ] };
  }
}
