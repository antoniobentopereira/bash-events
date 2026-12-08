import { describe, expect, it } from "vitest";
import { addFeature, agentsDraft, choosePackage, suppliersThatFit } from "../../event-state/eventState";
import { studioScene } from "../../event-state/studioScene";
import { centred, overlaps, stringLights, TABLE_REACH, twinLayout, type Rect } from "./twinLayout";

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

describe("the strings of lights (ticket 71)", () => {
  it.each(TWINS)("%s hangs them across the room over the tables, between the dance floor and the entrance", (venueId) => {
    const layout = twinLayout(studioScene(draftIn(venueId)));
    const strings = stringLights(layout);
    expect(strings.length).toBeGreaterThan(0);
    for (const { ends, bulbs } of strings) {
      const z = ends[0][2];
      expect(z).toBeGreaterThan(layout.danceFloor.z1);
      expect(z).toBeLessThan(layout.entrance.z0);
      for (const [x] of ends) expect(x).toBeGreaterThanOrEqual(layout.floor.x0);
      for (const [x] of ends) expect(x).toBeLessThanOrEqual(layout.floor.x1);
      expect(bulbs.length).toBeGreaterThan(10);
      // They sag between the posts, never above them, and stay over a standing guest's head.
      for (const b of bulbs) expect(b.y).toBeLessThanOrEqual(ends[0][1]);
      for (const b of bulbs) expect(b.y).toBeGreaterThan(2.5);
    }
  });

  it("hangs none in a room too short to have space between the dance floor and the entrance", () => {
    const layout = twinLayout(studioScene(draftIn(TWINS[0])));
    const short = { ...layout, entrance: { ...layout.entrance, z0: layout.danceFloor.z1 + 1 } };
    expect(stringLights(short)).toEqual([]);
  });
});
