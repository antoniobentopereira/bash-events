import { describe, expect, it } from "vitest";
import { addFeature, agentsDraft, allSuppliers, applyGuardianTip, choosePackage, getFeatures, removeFeature, suppliersThatFit } from "./eventState";
import { studioScene, studioSummary, type SceneFeature } from "./studioScene";

const objectOf = (items: SceneFeature[], featureId: string) => items.find((i) => i.feature.id === featureId)?.object;

describe("the 3D Studio's scene", () => {
  it("each venue that fits Ana's event has a Venue twin, and exactly those", () => {
    const fitting = suppliersThatFit("venue");
    for (const venue of fitting) {
      const scene = studioScene(choosePackage(agentsDraft(), "venue", venue.packages[0].id));
      expect(scene.venueTwin).toBe(venue.id);
      expect(scene.venueName).toBe(venue.name);
    }
    const withTwin = allSuppliers("venue").filter((v) => v.venue?.hasVenueTwin);
    expect(withTwin.map((v) => v.id)).toEqual(fitting.map((v) => v.id));
  });

  it("a venue without a Venue twin reads as not scanned: every feature is listed as not in 3D", () => {
    const state = choosePackage(agentsDraft(), "venue", "venue-casarao-mangueiras-rental");
    const scene = studioScene(state);
    expect(scene.venueTwin).toBeNull();
    expect(scene.venueName).toBe("Casarão das Mangueiras");
    expect(scene.inScene).toEqual([]);
    expect(scene.notIn3D).toHaveLength(getFeatures(state).length);
  });

  it("places the Agent's draft: 25 round tables of 10, the dance floor and the Large system's speakers", () => {
    const scene = studioScene(agentsDraft());
    expect(objectOf(scene.inScene, "venue")).toEqual({ kind: "venue", tables: 25, seatsPerTable: 10 });
    expect(objectOf(scene.inScene, "sound")).toEqual({ kind: "speakers", size: "Large" });
    expect(objectOf(scene.inScene, "dj-1")).toEqual({ kind: "dj-booth" });
  });

  it("applying the Guardian's tip makes the speakers the Small system", () => {
    expect(objectOf(studioScene(applyGuardianTip(agentsDraft())).inScene, "sound")).toEqual({ kind: "speakers", size: "Small" });
  });

  it("lists Photographer, Security, Ceremonialist, Generator and Cleaning as not in 3D", () => {
    expect(studioScene(agentsDraft()).notIn3D.map((f) => f.id)).toEqual([
      "photographer",
      "security",
      "ceremonialist",
      "generator",
      "cleaning",
    ]);
  });

  it("an added feature joins the scene, or is listed as not in 3D; a removed one leaves", () => {
    const withBar = addFeature(agentsDraft(), "bar-balcao-alto-complete");
    expect(objectOf(studioScene(withBar).inScene, "bar-2")).toEqual({ kind: "bar" });

    const withBooth = addFeature(agentsDraft(), "booth-sorria-classic");
    expect(studioScene(withBooth).notIn3D.map((f) => f.id)).toContain("photo-booth-1");

    const removed = studioScene(removeFeature(withBar, "bar-2"));
    expect(removed.inScene.map((i) => i.feature.id)).not.toContain("bar-2");
    expect(removed.notIn3D.map((f) => f.id)).not.toContain("bar-2");
  });

  it("every feature in the plan is either in the scene or listed as not in 3D, whatever its Feature status", () => {
    const state = addFeature(addFeature(agentsDraft(), "booth-sorria-classic"), "bar-balcao-alto-complete");
    const scene = studioScene(state);
    const shown = [...scene.inScene.map((i) => i.feature.id), ...scene.notIn3D.map((f) => f.id)].sort();
    expect(shown).toEqual(getFeatures(state).map((f) => f.id).sort());
  });
});

describe("the Studio in words (Tour step 6, the Studio preview card)", () => {
  it("names the venue, the features in 3D and the plan's total, and the speakers' size", () => {
    expect(studioSummary(agentsDraft())).toEqual({ venueName: "Casa Amendoeira", venueTwin: "venue-amendoeira", in3D: 9, features: 14, speakers: "Large" });
    expect(studioSummary(applyGuardianTip(agentsDraft())).speakers).toBe("Small");
  });

  it("a venue without a Venue twin is not scanned, with nothing in 3D", () => {
    const summary = studioSummary(choosePackage(agentsDraft(), "venue", "venue-casarao-mangueiras-rental"));
    expect(summary).toMatchObject({ venueName: "Casarão das Mangueiras", venueTwin: null, in3D: 0, speakers: null });
  });
});
