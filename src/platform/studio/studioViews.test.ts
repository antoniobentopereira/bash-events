import { describe, expect, it } from "vitest";
import { addFeature, agentsDraft, choosePackage, suppliersThatFit } from "../../event-state/eventState";
import { studioScene } from "../../event-state/studioScene";
import { focusPoint, framing, ORBIT, showsRoof, STUDIO_VIEWS, studioView, type Pose } from "./studioViews";
import { centre, twinLayout } from "./twinLayout";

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

  it.each(TWINS)("in %s, From the entrance stands at the doorway at a guest's eye height, looking over the tables to the dance floor", (venueId) => {
    const layout = layoutIn(venueId);
    const pose = studioView("entrance", layout, WIDE);
    const [x, y, z] = pose.position;
    expect(y).toBeGreaterThan(1.4);
    expect(y).toBeLessThan(1.8);
    expect(x).toBeGreaterThanOrEqual(layout.entrance.x0);
    expect(x).toBeLessThanOrEqual(layout.entrance.x1);
    // On the threshold, just outside the room, so the nearest table is not at point blank.
    expect(z).toBeGreaterThanOrEqual(layout.entrance.z1);
    expect(z).toBeLessThanOrEqual(layout.entrance.z1 + 1.5);
    expect(pose.target[2]).toBeLessThan(z);
    // On the near half of the way, the line of sight passes over the heads of the guests seated in its way.
    const [, ty, tz] = pose.target;
    for (const [tx, tableZ] of layout.tables) {
      const along = (z - tableZ) / (z - tz);
      if (Math.abs(tx - x) > 1.35 || along > 0.5) continue;
      expect(y + (ty - y) * along).toBeGreaterThan(1.3);
    }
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

  it("Overview looks down from the front right at the room, aimed between its middle and the dance floor, from further back for a bigger twin and on an upright screen", () => {
    const amendoeira = layoutIn("venue-amendoeira");
    const galpao = layoutIn("venue-galpao-recreio");
    const wide = studioView("overview", amendoeira, WIDE);
    const [, danceZ] = centre(amendoeira.danceFloor);
    expect(wide.target[0]).toBe(0);
    expect(wide.target[2]).toBeLessThan(0);
    expect(wide.target[2]).toBeGreaterThan(danceZ);
    expect(wide.position[0]).toBeGreaterThan(0);
    expect(wide.position[1]).toBeGreaterThan(15);
    expect(distance(wide)).toBeLessThan(40);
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

  it("a selected feature's objects have a point to frame: the booth, the two speaker stacks, each bar, the light rigs; the venue and the decoration fill the room", () => {
    const layout = layoutIn("venue-amendoeira");
    const [bx, bz] = centre(layout.booth!);
    expect(focusPoint(layout, "dj-booth", 0)).toEqual([bx, 1, bz]);
    expect(focusPoint(layout, "speakers", 0)).toEqual([0, 1, centre(layout.speakers[0])[1]]);
    const [rx, rz] = centre(layout.bars[0]);
    expect(focusPoint(layout, "bar", 0)).toEqual([rx, 1, rz]);
    expect(focusPoint(layout, "light-rigs", 0)?.[1]).toBeGreaterThan(2);
    expect(focusPoint(layout, "venue", 0)).toBeNull();
    expect(focusPoint(layout, "decoration", 0)).toBeNull();
    // A second bar that found no stretch of wall is not in the picture: nothing to frame.
    expect(focusPoint(layout, "bar", 5)).toBeNull();
    const twoBars = twinLayout(studioScene(addFeature(choosePackage(agentsDraft(), "venue", "venue-amendoeira-rental"), "bar-balcao-alto-complete")));
    expect(focusPoint(twoBars, "bar", 1)).toEqual([centre(twoBars.bars[1])[0], 1, centre(twoBars.bars[1])[1]]);
  });

  it("framing a point brings the camera close from inside the room, on the side it was on, looking down, inside the orbit limits", () => {
    const layout = layoutIn("venue-terraco-lagoa");
    const from = studioView("overview", layout, WIDE);
    for (const point of [focusPoint(layout, "dj-booth", 0)!, focusPoint(layout, "bar", 0)!, focusPoint(layout, "cake-table", 0)!]) {
      const pose = framing(point, from);
      expect(pose.target).toEqual(point);
      expect(distance(pose)).toBeCloseTo(16);
      expect(polar(pose)).toBeLessThan(ORBIT.maxPolarAngle);
      expect(polar(pose)).toBeGreaterThan(0.4);
      // The same side of the point as the camera was.
      const side = (p: Pose) => [p.position[0] - point[0], p.position[2] - point[2]];
      const [ax, az] = side(pose);
      const [bx2, bz2] = side(from);
      expect(ax * bx2 + az * bz2).toBeGreaterThan(0);
      // And the side facing the room's middle: a bar on the side wall is seen from the room.
      expect(ax * -point[0] + az * -point[2]).toBeGreaterThanOrEqual(0);
    }
  });
});

describe("the roof in the 3D Studio's views", () => {
  it("shows from Overview, and is left out of the views from inside the room (critique F2)", () => {
    expect(showsRoof("overview")).toBe(true);
    expect(showsRoof("entrance")).toBe(false);
    expect(showsRoof("dance-floor")).toBe(false);
  });
});
