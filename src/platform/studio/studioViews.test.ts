import { describe, expect, it } from "vitest";
import { agentsDraft, choosePackage, suppliersThatFit } from "../../event-state/eventState";
import { studioScene } from "../../event-state/studioScene";
import { ORBIT, STUDIO_VIEWS, studioView, type Pose } from "./studioViews";
import { twinLayout } from "./twinLayout";

const TWINS = suppliersThatFit("venue").map((v) => v.id);
const layoutIn = (venueId: string) => twinLayout(studioScene(choosePackage(agentsDraft(), "venue", `${venueId}-rental`)));
const WIDE = 16 / 9;
const UPRIGHT = 9 / 16;

const distance = ({ position: p, target: t }: Pose) => Math.hypot(p[0] - t[0], p[1] - t[1], p[2] - t[2]);
/** The angle down from straight up, as the orbit controls measure it. */
const polar = ({ position: p, target: t }: Pose) => Math.acos((p[1] - t[1]) / distance({ position: p, target: t }));

describe("the 3D Studio's preset views", () => {
  it("are Overview, From the entrance and Dance floor", () => {
    expect(STUDIO_VIEWS.map((v) => v.label)).toEqual(["Overview", "From the entrance", "Dance floor"]);
  });

  it.each(TWINS)("in %s, From the entrance stands in the doorway at a guest's eye height, looking into the room", (venueId) => {
    const layout = layoutIn(venueId);
    const pose = studioView("entrance", layout, WIDE);
    const [x, y, z] = pose.position;
    expect(y).toBeGreaterThan(1.4);
    expect(y).toBeLessThan(1.8);
    expect(x).toBeGreaterThanOrEqual(layout.entrance.x0);
    expect(x).toBeLessThanOrEqual(layout.entrance.x1);
    expect(z).toBeGreaterThanOrEqual(layout.entrance.z0);
    expect(z).toBeLessThanOrEqual(layout.entrance.z1);
    expect(pose.target[2]).toBeLessThan(z);
  });

  it.each(TWINS)("in %s, Dance floor looks at the dance floor from close by", (venueId) => {
    const layout = layoutIn(venueId);
    const pose = studioView("dance-floor", layout, WIDE);
    const [x, , z] = pose.target;
    expect(x).toBeGreaterThan(layout.danceFloor.x0);
    expect(x).toBeLessThan(layout.danceFloor.x1);
    expect(z).toBeGreaterThan(layout.danceFloor.z0);
    expect(z).toBeLessThan(layout.danceFloor.z1);
    expect(distance(pose)).toBeLessThan(distance(studioView("overview", layout, WIDE)) / 2);
  });

  it("Overview looks down on the whole room, from further back for a bigger twin and on an upright screen", () => {
    const amendoeira = layoutIn("venue-amendoeira");
    const galpao = layoutIn("venue-galpao-recreio");
    const wide = studioView("overview", amendoeira, WIDE);
    expect(wide.target).toEqual([0, 0, 0]);
    expect(wide.position[1]).toBeGreaterThan(20);
    expect(distance(studioView("overview", amendoeira, UPRIGHT))).toBeGreaterThan(distance(wide));
    expect(distance(studioView("overview", galpao, WIDE))).toBeGreaterThan(distance(wide));
  });

  it.each(TWINS)("in %s, every view is one the visitor can orbit from without the camera jumping", (venueId) => {
    const layout = layoutIn(venueId);
    for (const { id } of STUDIO_VIEWS) {
      for (const aspect of [WIDE, UPRIGHT]) {
        const pose = studioView(id, layout, aspect);
        expect(distance(pose)).toBeGreaterThanOrEqual(ORBIT.minDistance);
        expect(distance(pose)).toBeLessThanOrEqual(ORBIT.maxDistance);
        expect(polar(pose)).toBeLessThan(ORBIT.maxPolarAngle);
      }
    }
  });
});
