import { describe, expect, it } from "vitest";
import {
  agentsDraft,
  suppliersThatFit,
  applyGuardianTip,
  approvePayments,
  choosePaymentMode,
  choosePackage,
  confirmFeature,
  fundWallet,
  getFeature,
  getFeatures,
  getToday,
  isDraftReviewed,
  paySinal,
  paySinais,
  reviewAndSignAll,
  walletBalance,
  getPaymentMode,
  guardianTipStatus,
  isFinalised,
  PAYMENT_MODES,
  requestFeature,
  eventPhases,
  nextStep,
  nextStepPhase,
  partyInNumbers,
  budgetGap,
  getPayments,
  paymentState,
  timeJumpStops,
  type EventState,
} from "../event-state/eventState";
import {
  answersChoice,
  awaitsAction,
  canLeaveStep,
  replayTo,
  recordAction,
  runStep,
  tourHolds,
  tourStep,
  TOUR_STEPS,
  type TourChoices,
} from "./tourScript";

/** Every answer the visitor can give, with every Action point done (payments approved through the party day). */
const ALL_DONE = { signAll: "yes", fund: "yes", paySinais: "yes", approvePayments: "2035-04-21" };

describe("Tour script", () => {
  it("at every step, under every Payment mode, the one Event phase now is the Next step's phase", () => {
    for (const paymentMode of PAYMENT_MODES) {
      for (let n = 1; n <= TOUR_STEPS.length; n++) {
        const state = replayTo(n, { ...ALL_DONE, paymentMode });
        const nows = eventPhases(state).filter((p) => p.marker === "now").map((p) => p.phase);
        const phase = nextStepPhase(nextStep(state));
        expect(nows).toEqual(phase === null ? [] : [phase]);
      }
    }
  });

  it("has 14 steps: Choice points at 4, 5 and 11, Action points at 7, 9, 10 and 12", () => {
    expect(TOUR_STEPS).toHaveLength(14);
    const choicePoints = TOUR_STEPS.flatMap((step, i) => (step.choice ? [i + 1] : []));
    const actionPoints = TOUR_STEPS.flatMap((step, i) => (step.actionPoint ? [i + 1] : []));
    expect(choicePoints).toEqual([4, 5, 11]);
    expect(actionPoints).toEqual([7, 9, 10, 12]);
  });

  it("after step 4, the chosen venue is in the event state and the Agent's draft is reviewed", () => {
    const state = replayTo(4, { venue: "venue-terraco-lagoa-rental" });
    expect(getFeature(state, "venue").supplier.name).toBe("Terraço da Lagoa");
    expect(isDraftReviewed(state)).toBe(true);
  });

  it("after step 5, the chosen venue and the smaller sound Package are in the event state", () => {
    const state = replayTo(5, { venue: "venue-galpao-recreio-rental", sound: "sound-onda-small" });
    expect(getFeature(state, "venue").supplier.name).toBe("Galpão Recreio");
    expect(getFeature(state, "sound").package.name).toBe("Small system");
    expect(guardianTipStatus(state)).toBe("Done");
  });

  it("step 6 shows the chosen venue in 3D, naming it, the features in the room and Juliana's smaller speakers, with one orbit and no coming soon", () => {
    const step = tourStep(6);
    const state = replayTo(6, { venue: "venue-terraco-lagoa-rental", sound: "sound-onda-small" });
    expect(step.captionFor?.(state, "/platform/studio")).toBe(
      "This is Terraço da Lagoa on the night of the party, with the 9 features that stand in the room. Juliana's tip is in the room: the Small speakers. Drag to look around.",
    );
    // A visitor who put the Large system back off the Tour's route: no claim about Juliana's speakers.
    const large = choosePackage(state, "sound", "sound-onda-large");
    expect(step.captionFor?.(large, "/platform/studio")).toBe(
      "This is Terraço da Lagoa on the night of the party, with the 9 features that stand in the room. Drag to look around.",
    );
    expect(step.captionFor?.(state, "/platform/event")).toBeNull();
    expect(step.orbit).toBe(true);
    expect(step.target).toEqual(["studioCanvas"]);
    expect(step.caption).not.toMatch(/coming soon/i);
    expect(TOUR_STEPS.filter((s) => s.orbit)).toEqual([step]);
  });

  it("replaying the script to step n gives the same state as running it forward to step n", () => {
    // Forward as the visitor lives it: each step runs on arrival with the answers given so far, and at
    // a Choice point or Action point the visitor clicks in the real screens. A Choice point's pick is
    // then recorded and its step re-run (as the Tour store does); an Action point is recorded as done.
    const clicks: Record<number, { click: (state: EventState) => EventState; answer: TourChoices }> = {
      4: { click: (state) => choosePackage(state, "venue", "venue-terraco-lagoa-rental"), answer: { venue: "venue-terraco-lagoa-rental" } },
      5: { click: (state) => choosePackage(applyGuardianTip(state), "sound", "sound-onda-small"), answer: { sound: "sound-onda-small" } },
      7: { click: reviewAndSignAll, answer: { signAll: "yes" } },
      9: { click: fundWallet, answer: { fund: "yes" } },
      10: { click: paySinais, answer: { paySinais: "yes" } },
      11: { click: (state) => choosePaymentMode(state, "Ask me first"), answer: { paymentMode: "Ask me first" } },
    };
    let forward = agentsDraft();
    let choices: TourChoices = {};
    for (let n = 1; n <= TOUR_STEPS.length; n++) {
      forward = runStep(forward, n, choices);
      const visitor = clicks[n];
      if (visitor) {
        forward = visitor.click(forward);
        choices = { ...choices, ...visitor.answer };
        if (tourStep(n).choice) forward = runStep(forward, n, choices);
      }
      expect(replayTo(n, choices)).toEqual(forward);
    }
    expect(isFinalised(forward)).toBe(true);
  });

  it.each(PAYMENT_MODES)("the closing card's numbers match the finalised event (%s)", (paymentMode) => {
    for (const sound of ["sound-onda-small", "sound-onda-large"]) {
      const state = replayTo(14, { venue: "venue-galpao-recreio-rental", sound, paymentMode, ...ALL_DONE });
      const numbers = partyInNumbers(state);
      expect(numbers.came).toBe(231); // checked in on the night, not invited (critique F3)
      expect(numbers.venueExtra).toBe(getFeature(state, "venue").price - getFeature(agentsDraft(), "venue").price);
      expect(numbers.under).toBe(budgetGap(state));
      expect(numbers.suppliersPaid).toBe(getFeatures(state).filter((f) => f.price > 0 && !f.includedWithVenue).length);
      expect(numbers.ratings).toBeGreaterThan(0);
    }
    expect(partyInNumbers(replayTo(13, { venue: "venue-galpao-recreio-rental", paymentMode, ...ALL_DONE })).ratings).toBe(0);
  });

  it("running the script after manual changes (venue changed by hand) never errors", () => {
    let state = choosePackage(agentsDraft(), "venue", "venue-galpao-recreio-rental");
    state = requestFeature(state, "venue");
    const choices = { venue: "venue-terraco-lagoa-rental", sound: "sound-onda-small", paymentMode: "Automatic", ...ALL_DONE };
    for (let n = 1; n <= TOUR_STEPS.length; n++) {
      state = runStep(state, n, choices);
      expect(canLeaveStep(state, n, choices)).toBe(true);
    }
    // The venue was requested by hand, so its contract holds; the Tour carried on around it.
    expect(getFeature(state, "venue").supplier.name).toBe("Galpão Recreio");
    expect(getFeature(state, "sound").package.name).toBe("Small system");
  });

  it("a Choice point holds the Tour until the visitor picks in the real screen", () => {
    const atVenue = replayTo(4, {});
    expect(canLeaveStep(atVenue, 4, {})).toBe(false);
    expect(canLeaveStep(atVenue, 4, { venue: "venue-amendoeira-rental" })).toBe(true);
    expect(canLeaveStep(replayTo(5, { venue: "venue-amendoeira-rental" }), 5, { venue: "venue-amendoeira-rental" })).toBe(false);
    expect(answersChoice(5, "sound", "sound-onda-large")).toBe(false);
    expect(answersChoice(5, "sound", "sound-onda-small")).toBe(true);
  });

  it("an Action point holds the Tour until its action is done, and passes if the state already shows it done", () => {
    const choices = { venue: "venue-amendoeira-rental", sound: "sound-onda-small" };
    const visitorDoes: Record<number, (state: EventState) => EventState> = { 7: reviewAndSignAll, 9: fundWallet, 10: paySinais };
    let state = agentsDraft();
    for (let n = 1; n <= 10; n++) {
      state = runStep(state, n, choices);
      const action = visitorDoes[n];
      if (!action) continue;
      // Each Action point holds the Tour until the visitor does it in the real screen.
      expect(awaitsAction(state, n)).toBe(true);
      expect(canLeaveStep(state, n, choices)).toBe(false);
      state = action(state);
      expect(awaitsAction(state, n)).toBe(false);
      expect(canLeaveStep(state, n, choices)).toBe(true);
    }
    // Signed, funded and paid by hand before Continue tour: none of the three holds the Tour.
    let byHand = reviewAndSignAll(replayTo(6, choices));
    byHand = paySinais(fundWallet(runStep(byHand, 8, choices)));
    for (const n of [7, 9, 10]) expect(canLeaveStep(byHand, n, choices)).toBe(true);
  });

  it("an Action point done by the visitor is replayed from the Tour's choices", () => {
    const choices = { venue: "venue-amendoeira-rental", sound: "sound-onda-small" };
    expect(awaitsAction(replayTo(7, choices), 7)).toBe(true);
    expect(awaitsAction(replayTo(7, { ...choices, signAll: "yes" }), 7)).toBe(false);
    expect(awaitsAction(replayTo(9, { ...choices, signAll: "yes" }), 9)).toBe(true);
    expect(awaitsAction(replayTo(9, { ...choices, signAll: "yes", fund: "yes" }), 9)).toBe(false);
  });

  // Every venue the Marketplace offers at the venue Choice point: the ones that fit the event.
  const combinations = suppliersThatFit("venue").map((v) => v.packages[0].id).flatMap((venue) =>
    PAYMENT_MODES.map((paymentMode) => ({ venue, paymentMode })),
  );

  it.each(combinations)(
    "the 14-step Tour runs to the end whatever the Choice point answers ($venue, $paymentMode)",
    ({ venue, paymentMode }) => {
      const choices = { venue, sound: "sound-onda-small", paymentMode, ...ALL_DONE };
      let state = agentsDraft();
      for (let n = 1; n <= TOUR_STEPS.length; n++) {
        state = runStep(state, n, choices);
        expect(canLeaveStep(state, n, choices)).toBe(true);
      }
      expect(isFinalised(state)).toBe(true);
      expect(getFeature(state, "venue").package.id).toBe(venue);
      expect(getPaymentMode(state)).toBe(paymentMode);
    },
  );

  it("after step 11, the chosen venue and sound system are in every feature's contract and the chosen Payment mode is set", () => {
    const state = replayTo(11, { venue: "venue-terraco-lagoa-rental", sound: "sound-onda-small", paymentMode: "Ask me first", ...ALL_DONE });
    for (const feature of getFeatures(state).filter((f) => !f.includedWithVenue)) {
      expect(feature.contractSigned).toBe(true);
      expect(feature.status).toBe("Ready");
    }
    expect(getFeature(state, "venue").supplier.name).toBe("Terraço da Lagoa");
    expect(getFeature(state, "sound").package.name).toBe("Small system");
    expect(getPaymentMode(state)).toBe("Ask me first");
    expect(getToday(state)).toBe("2035-03-14");
  });

  it.each(PAYMENT_MODES)("the Tour runs to the end under %s, approving at each stop of the time jump under Ask me first", (paymentMode) => {
    let choices: TourChoices = { venue: "venue-amendoeira-rental", sound: "sound-onda-small", paymentMode, signAll: "yes", fund: "yes", paySinais: "yes" };
    let state = runStep(replayTo(11, choices), 12, choices);
    const stopsSeen: string[] = [];
    // As the visitor lives it: the jump holds at each stop until Approve, then resumes (the step runs again).
    while (awaitsAction(state, 12)) {
      stopsSeen.push(getToday(state));
      // "Today" is the stop: Approve payments is the Next step, and every payment due is due today, never past-dated.
      expect(nextStep(state)).toBe("Approve payments");
      const due = getFeatures(state).flatMap((f) => getPayments(state, f.id)).filter((p) => paymentState(state, p) === "Due now");
      expect(due.length).toBeGreaterThan(0);
      for (const payment of due) expect(payment.dueDate).toBe(getToday(state));
      expect(canLeaveStep(state, 12, choices)).toBe(false);
      // Continue tour re-runs the step: it holds on the same stop until the visitor approves.
      expect(runStep(state, 12, choices)).toEqual(state);
      state = approvePayments(state);
      choices = recordAction(state, "approvePayments", choices);
      state = runStep(state, 12, choices);
      expect(replayTo(12, choices)).toEqual(state);
    }
    expect(stopsSeen).toEqual(paymentMode === "Ask me first" ? ["2035-04-14", "2035-04-21"] : []);
    expect(getToday(state)).toBe("2035-04-21");
    expect(canLeaveStep(state, 12, choices)).toBe(true);
    // Payments went out on the day they fell due (Pay everything now paid them all at once, earlier).
    if (paymentMode !== "Pay everything now") expect(getPayments(state, "buffet").find((p) => p.dueDate)?.paidOn).toBe("2035-04-14");
    for (let n = 13; n <= TOUR_STEPS.length; n++) state = runStep(state, n, choices);
    expect(isFinalised(state)).toBe(true);
    for (const feature of getFeatures(state)) expect(feature.paymentStatus).toBe(feature.includedWithVenue ? "Included" : "Paid in full");
  });

  it.each(["Automatic", "Pay everything now"])("step 12 never waits for an approval with %s", (paymentMode) => {
    const choices = { venue: "venue-amendoeira-rental", sound: "sound-onda-small", paymentMode, signAll: "yes", fund: "yes", paySinais: "yes" };
    expect(awaitsAction(replayTo(12, choices), 12)).toBe(false);
    expect(canLeaveStep(replayTo(12, choices), 12, choices)).toBe(true);
  });

  it("the Payment mode Choice point holds the Tour until the visitor picks in the Wallet", () => {
    const choices = { venue: "venue-amendoeira-rental", sound: "sound-onda-small", signAll: "yes", fund: "yes", paySinais: "yes" };
    // Even a mode chosen by hand earlier needs a pick, as the venue does.
    const atWallet = choosePaymentMode(replayTo(11, choices), "Automatic");
    expect(canLeaveStep(atWallet, 11, choices)).toBe(false);
    expect(canLeaveStep(atWallet, 11, { ...choices, paymentMode: "Automatic" })).toBe(true);
    expect(answersChoice(11, "paymentMode", "Pay everything now")).toBe(true);
    expect(answersChoice(11, "venue", "venue-amendoeira-rental")).toBe(false);
  });

  it.each(PAYMENT_MODES)("after step 14, every feature with a price is Paid in full and the event is finalised (%s)", (paymentMode) => {
    const state = replayTo(14, { venue: "venue-galpao-recreio-rental", sound: "sound-onda-small", paymentMode, ...ALL_DONE });
    expect(isFinalised(state)).toBe(true);
    expect(getToday(state)).toBe("2035-04-22");
    for (const feature of getFeatures(state)) {
      expect(feature.paymentStatus).toBe(feature.includedWithVenue ? "Included" : "Paid in full");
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
    const choices = { venue: "venue-amendoeira-rental", paymentMode: "Ask me first", ...ALL_DONE };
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

describe("actions the Tour holds for a later step (critique 4c F1)", () => {
  it("holds Sign all until step 7, the funding until step 9 and the sinais until step 10", () => {
    expect(tourHolds(3, "signAll")).toBe(7);
    expect(tourHolds(6, "signAll")).toBe(7);
    expect(tourHolds(7, "signAll")).toBeNull();
    expect(tourHolds(8, "fund")).toBe(9);
    expect(tourHolds(9, "paySinais")).toBe(10);
    expect(tourHolds(12, "approvePayments")).toBeNull();
  });

  it("holds Looks good through the venue Choice point, which reviews the draft itself", () => {
    expect(tourHolds(3, "looksGood")).toBe(4);
    expect(tourHolds(4, "looksGood")).toBe(4);
    expect(tourHolds(5, "looksGood")).toBeNull();
  });
});
