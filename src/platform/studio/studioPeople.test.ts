import { describe, expect, it } from "vitest";
import { agentsDraft } from "../../event-state/eventState";
import { studioScene } from "../../event-state/studioScene";
import { GUESTS } from "../../guests";
import { studioPeople } from "./studioPeople";
import { twinLayout } from "./twinLayout";

const layout = twinLayout(studioScene(agentsDraft()));
const TOKEN = 0.36; // a token's width: no two may stand closer than this

describe("the people in the 3D Studio", () => {
  it("are one token per confirmed guest in the guest list: 238", () => {
    expect(studioPeople(layout, GUESTS, "day")).toHaveLength(238);
    expect(studioPeople(layout, GUESTS, "night")).toHaveLength(238);
  });

  it("by day all sit at the tables, each beside a table", () => {
    const people = studioPeople(layout, GUESTS, "day");
    for (const p of people) {
      expect(p.seated).toBe(true);
      const nearest = Math.min(...layout.tables.map(([x, z]) => Math.hypot(p.x - x, p.z - z)));
      expect(nearest).toBeGreaterThan(0.9);
      expect(nearest).toBeLessThan(1.4);
    }
  });

  it("by night about a third dance on the dance floor and the rest stay seated", () => {
    const people = studioPeople(layout, GUESTS, "night");
    const dancing = people.filter((p) => !p.seated);
    expect(dancing.length).toBeGreaterThan(238 * 0.28);
    expect(dancing.length).toBeLessThan(238 * 0.38);
    const { x0, x1, z0, z1 } = layout.danceFloor;
    for (const p of dancing) {
      expect(p.x).toBeGreaterThan(x0 + 0.2);
      expect(p.x).toBeLessThan(x1 - 0.2);
      expect(p.z).toBeGreaterThan(z0 + 0.2);
      expect(p.z).toBeLessThan(z1 - 0.2);
    }
  });

  it.each(["day", "night"] as const)("by %s no two people stand in the same place", (time) => {
    const people = studioPeople(layout, GUESTS, time);
    people.forEach((a, i) =>
      people.slice(i + 1).forEach((b) => expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeGreaterThan(TOKEN)),
    );
  });

  it("stand in the same places every time the Studio opens", () => {
    expect(studioPeople(layout, GUESTS, "night")).toEqual(studioPeople(layout, GUESTS, "night"));
  });
});
