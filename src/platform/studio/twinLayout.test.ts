import { describe, expect, it } from "vitest";
import { addFeature, agentsDraft, choosePackage, suppliersThatFit } from "../../event-state/eventState";
import { studioScene } from "../../event-state/studioScene";
import { centred, overlaps, TABLE_REACH, twinLayout, type Rect } from "./twinLayout";

/** The Agent's draft in each venue that has a Venue twin. */
const draftIn = (venueId: string) => choosePackage(agentsDraft(), "venue", `${venueId}-rental`);
const TWINS = suppliersThatFit("venue").map((v) => v.id);

describe("the Venue twins' layout", () => {
  it.each(TWINS)("%s seats the Agent's draft: 25 round tables, a bar, a buffet, the cake table", (venueId) => {
    const layout = twinLayout(studioScene(draftIn(venueId)));
    expect(layout.tables).toHaveLength(25);
    expect(layout.bars).toHaveLength(1);
    expect(layout.buffets).toHaveLength(1);
    expect(layout.cake).not.toBeNull();
  });

  it.each(TWINS)("%s keeps everything inside its walls, out of the water and off the columns, with a second bar and buffet", (venueId) => {
    const state = addFeature(addFeature(draftIn(venueId), "bar-balcao-alto-complete"), "buffet-mesa-farta-essential");
    const layout = twinLayout(studioScene(state));
    expect(layout.bars).toHaveLength(2);
    expect(layout.buffets).toHaveLength(2);
    expect(layout.tables).toHaveLength(25);

    const placed: Rect[] = [
      layout.danceFloor,
      ...(layout.booth ? [layout.booth] : []),
      ...layout.speakers,
      ...(layout.cake ? [layout.cake] : []),
      ...layout.bars,
      ...layout.buffets,
      ...layout.tables.map(([x, z]) => centred(x, z, TABLE_REACH * 2, TABLE_REACH * 2)),
    ];
    for (const item of placed) {
      expect(inside(item, layout.floor)).toBe(true);
      for (const obstacle of layout.obstacles) expect(overlaps(item, obstacle)).toBe(false);
    }
    placed.forEach((a, i) => placed.slice(i + 1).forEach((b) => expect(overlaps(a, b)).toBe(false)));
  });

  it("the Terraço's pool and the Galpão's mezzanine columns stand on the party floor, so the tables must go round them", () => {
    expect(twinLayout(studioScene(draftIn("venue-terraco-lagoa"))).obstacles.length).toBeGreaterThan(0);
    expect(twinLayout(studioScene(draftIn("venue-galpao-recreio"))).obstacles.length).toBeGreaterThan(0);
  });
});

const inside = (a: Rect, b: Rect) => a.x0 >= b.x0 && a.x1 <= b.x1 && a.z0 >= b.z0 && a.z1 <= b.z1;
