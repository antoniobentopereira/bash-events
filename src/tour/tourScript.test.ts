import { describe, expect, it } from "vitest";
import {
  agentsDraft,
  applyGuardianTip,
  chooseSupplier,
  getFeature,
  guardianTipStatus,
  requestFeature,
  type EventState,
} from "../event-state/eventState";
import { answersChoice, canLeaveStep, replayTo, runStep, TOUR_STEPS } from "./tourScript";

describe("Tour script", () => {
  it("after step 5, the chosen venue and the smaller sound system are in the event state", () => {
    const state = replayTo(5, { venue: "venue-c", sound: "sound-small" });
    expect(getFeature(state, "venue").supplier.name).toBe("Venue C");
    expect(getFeature(state, "sound").supplier.name).toBe("Sound: Small");
    expect(guardianTipStatus(state)).toBe("Done");
  });

  it("replaying the script to step n gives the same state as running it forward to step n", () => {
    const choices = { venue: "venue-b", sound: "sound-small" };
    // Forward as the visitor lives it: each step runs on arrival with no choice recorded yet, and
    // at a Choice point the visitor clicks in the real screens before moving on.
    const clicks: Record<number, (state: EventState) => EventState> = {
      4: (state) => chooseSupplier(state, "venue", "venue-b"),
      5: (state) => chooseSupplier(applyGuardianTip(state), "sound", "sound-small"),
    };
    let forward = agentsDraft();
    for (let n = 1; n <= TOUR_STEPS.length; n++) {
      forward = runStep(forward, n, {});
      if (clicks[n]) forward = clicks[n](forward);
      expect(replayTo(n, choices)).toEqual(forward);
    }
  });

  it.each(["venue-a", "venue-b", "venue-c"])("every step runs whatever the venue chosen (%s)", (venue) => {
    const choices = { venue, sound: "sound-small" };
    let state = agentsDraft();
    for (let n = 1; n <= TOUR_STEPS.length; n++) {
      state = runStep(state, n, choices);
      expect(canLeaveStep(state, n, choices)).toBe(true);
    }
    expect(getFeature(state, "venue").supplier.id).toBe(venue);
  });

  it("running the script after manual changes (venue changed by hand) never errors", () => {
    let state = chooseSupplier(agentsDraft(), "venue", "venue-c");
    state = requestFeature(state, "venue");
    const choices = { venue: "venue-b", sound: "sound-small" };
    for (let n = 1; n <= TOUR_STEPS.length; n++) {
      state = runStep(state, n, choices);
      expect(canLeaveStep(state, n, choices)).toBe(true);
    }
    // The venue was requested by hand, so its contract holds; the Tour carried on around it.
    expect(getFeature(state, "venue").supplier.name).toBe("Venue C");
    expect(getFeature(state, "sound").supplier.name).toBe("Sound: Small");
  });

  it("a Choice point holds the Tour until the visitor picks in the real screen", () => {
    const atVenue = replayTo(4, {});
    expect(canLeaveStep(atVenue, 4, {})).toBe(false);
    expect(canLeaveStep(atVenue, 4, { venue: "venue-a" })).toBe(true);
    expect(canLeaveStep(replayTo(5, { venue: "venue-a" }), 5, { venue: "venue-a" })).toBe(false);
    expect(answersChoice(5, "sound", "sound-large")).toBe(false);
    expect(answersChoice(5, "sound", "sound-small")).toBe(true);
  });

  it("a venue requested by hand before Continue tour does not hold the Tour at the venue Choice point", () => {
    const state = requestFeature(agentsDraft(), "venue");
    expect(canLeaveStep(state, 4, {})).toBe(true);
  });
});
