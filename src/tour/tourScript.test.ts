import { describe, expect, it } from "vitest";
import {
  agentsDraft,
  applyGuardianTip,
  approvePayments,
  choosePaymentMode,
  choosePackage,
  confirmFeature,
  fundWallet,
  getFeature,
  getFeatures,
  getToday,
  paySinal,
  walletBalance,
  getPaymentMode,
  guardianTipStatus,
  isFinalised,
  PAYMENT_MODES,
  requestFeature,
  type EventState,
} from "../event-state/eventState";
import { answersChoice, canLeaveStep, replayTo, runStep, TOUR_STEPS } from "./tourScript";

describe("Tour script", () => {
  it("after step 5, the chosen venue and the smaller sound Package are in the event state", () => {
    const state = replayTo(5, { venue: "venue-c-rental", sound: "sound-a-small" });
    expect(getFeature(state, "venue").supplier.name).toBe("Venue C");
    expect(getFeature(state, "sound").package.name).toBe("Small system");
    expect(guardianTipStatus(state)).toBe("Done");
  });

  it("replaying the script to step n gives the same state as running it forward to step n", () => {
    const choices = { venue: "venue-b-rental", sound: "sound-a-small", paymentMode: "Ask me first", paymentsApproved: "yes" };
    // Forward as the visitor lives it: each step runs on arrival with no choice recorded yet, and
    // at a Choice point (or the Approve payments moment) the visitor clicks in the real screens.
    const clicks: Record<number, (state: EventState) => EventState> = {
      4: (state) => choosePackage(state, "venue", "venue-b-rental"),
      5: (state) => choosePackage(applyGuardianTip(state), "sound", "sound-a-small"),
      10: (state) => choosePaymentMode(state, "Ask me first"),
      11: (state) => approvePayments(state),
    };
    let forward = agentsDraft();
    for (let n = 1; n <= TOUR_STEPS.length; n++) {
      forward = runStep(forward, n, {});
      if (clicks[n]) forward = clicks[n](forward);
      expect(replayTo(n, choices)).toEqual(forward);
    }
  });

  it("running the script after manual changes (venue changed by hand) never errors", () => {
    let state = choosePackage(agentsDraft(), "venue", "venue-c-rental");
    state = requestFeature(state, "venue");
    const choices = { venue: "venue-b-rental", sound: "sound-a-small", paymentMode: "Automatic" };
    for (let n = 1; n <= TOUR_STEPS.length; n++) {
      state = runStep(state, n, choices);
      expect(canLeaveStep(state, n, choices)).toBe(true);
    }
    // The venue was requested by hand, so its contract holds; the Tour carried on around it.
    expect(getFeature(state, "venue").supplier.name).toBe("Venue C");
    expect(getFeature(state, "sound").package.name).toBe("Small system");
  });

  it("a Choice point holds the Tour until the visitor picks in the real screen", () => {
    const atVenue = replayTo(4, {});
    expect(canLeaveStep(atVenue, 4, {})).toBe(false);
    expect(canLeaveStep(atVenue, 4, { venue: "venue-a-rental" })).toBe(true);
    expect(canLeaveStep(replayTo(5, { venue: "venue-a-rental" }), 5, { venue: "venue-a-rental" })).toBe(false);
    expect(answersChoice(5, "sound", "sound-a-large")).toBe(false);
    expect(answersChoice(5, "sound", "sound-a-small")).toBe(true);
  });

  const combinations = ["venue-a-rental", "venue-b-rental", "venue-c-rental"].flatMap((venue) =>
    PAYMENT_MODES.map((paymentMode) => ({ venue, paymentMode })),
  );

  it.each(combinations)(
    "every step from start to finish runs without error ($venue, $paymentMode)",
    ({ venue, paymentMode }) => {
      const choices = { venue, sound: "sound-a-small", paymentMode, paymentsApproved: "yes" };
      let state = agentsDraft();
      for (let n = 1; n <= TOUR_STEPS.length; n++) {
        state = runStep(state, n, choices);
        expect(canLeaveStep(state, n, choices)).toBe(true);
      }
      expect(TOUR_STEPS).toHaveLength(13);
      expect(isFinalised(state)).toBe(true);
      expect(getFeature(state, "venue").package.id).toBe(venue);
      expect(getPaymentMode(state)).toBe(paymentMode);
    },
  );

  it("after step 10, the chosen venue and sound system are in every feature's contract and the chosen Payment mode is set", () => {
    const state = replayTo(10, { venue: "venue-b-rental", sound: "sound-a-small", paymentMode: "Ask me first" });
    for (const feature of getFeatures(state).filter((f) => !f.includedWithVenue)) {
      expect(feature.contractSigned).toBe(true);
      expect(feature.status).toBe("Ready");
    }
    expect(getFeature(state, "venue").supplier.name).toBe("Venue B");
    expect(getFeature(state, "sound").package.name).toBe("Small system");
    expect(getPaymentMode(state)).toBe("Ask me first");
    expect(getToday(state)).toBe("2035-03-14");
  });

  it("step 11 moves today to the party day and, with Ask me first, waits until the payments are approved", () => {
    const choices = { venue: "venue-a-rental", sound: "sound-a-small", paymentMode: "Ask me first" };
    const atParty = replayTo(11, choices);
    expect(getToday(atParty)).toBe("2035-04-21");
    expect(getFeature(atParty, "buffet").paymentStatus).toBe("Payment due");
    expect(canLeaveStep(atParty, 11, choices)).toBe(false);

    const approved = approvePayments(atParty);
    expect(getFeature(approved, "buffet").paymentStatus).toBe("Paid in full");
    expect(canLeaveStep(approved, 11, choices)).toBe(true);
    expect(replayTo(11, { ...choices, paymentsApproved: "yes" })).toEqual(approved);
  });

  it.each(["Automatic", "Pay everything now"])("step 11 never waits for an approval with %s", (paymentMode) => {
    const choices = { venue: "venue-a-rental", sound: "sound-a-small", paymentMode };
    expect(canLeaveStep(replayTo(11, choices), 11, choices)).toBe(true);
  });

  it("the Payment mode Choice point holds the Tour until the visitor picks in the Wallet", () => {
    const choices = { venue: "venue-a-rental", sound: "sound-a-small" };
    // Even a mode chosen by hand earlier needs a pick, as the venue does.
    const atWallet = choosePaymentMode(replayTo(10, choices), "Automatic");
    expect(canLeaveStep(atWallet, 10, choices)).toBe(false);
    expect(canLeaveStep(atWallet, 10, { ...choices, paymentMode: "Automatic" })).toBe(true);
    expect(answersChoice(10, "paymentMode", "Pay everything now")).toBe(true);
    expect(answersChoice(10, "venue", "venue-a-rental")).toBe(false);
  });

  it.each(PAYMENT_MODES)("after step 13, every feature with a price is Paid in full and the event is finalised (%s)", (paymentMode) => {
    const state = replayTo(13, { venue: "venue-c-rental", sound: "sound-a-small", paymentMode, paymentsApproved: "yes" });
    expect(isFinalised(state)).toBe(true);
    expect(getToday(state)).toBe("2035-04-22");
    for (const feature of getFeatures(state)) {
      expect(feature.paymentStatus).toBe(feature.includedWithVenue ? "Up to date" : "Paid in full");
    }
    // The deposit was the plan total, so nothing is left once everything is paid.
    expect(walletBalance(state)).toBe(0);
  });

  it("running the script after manual changes (a feature requested by hand) never errors", () => {
    let state = runStep(agentsDraft(), 1, {});
    state = requestFeature(state, "buffet");
    state = confirmFeature(state, "buffet");
    state = fundWallet(state);
    state = paySinal(state, "buffet");
    state = requestFeature(state, "sound"); // too late for the Guardian's tip
    const choices = { venue: "venue-a-rental", paymentMode: "Ask me first", paymentsApproved: "yes" };
    for (let n = 2; n <= TOUR_STEPS.length; n++) {
      state = runStep(state, n, choices);
      expect(canLeaveStep(state, n, choices)).toBe(true);
    }
    expect(isFinalised(state)).toBe(true);
    expect(getFeature(state, "sound").package.name).toBe("Large system");
    expect(getFeature(state, "buffet").paymentStatus).toBe("Paid in full");
  });

  it("a venue requested by hand before Continue tour does not hold the Tour at the venue Choice point", () => {
    const state = requestFeature(agentsDraft(), "venue");
    expect(canLeaveStep(state, 4, {})).toBe(true);
  });
});
