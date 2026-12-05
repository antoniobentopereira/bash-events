import { describe, expect, it } from "vitest";
import {
  agentsDraft,
  applyGuardianTip,
  bashsChoice,
  choosePackage,
  confirmFeature,
  daysToParty,
  getFeature,
  getFeatures,
  getToday,
  guardianTipSaving,
  guardianTipStatus,
  isEventReady,
  paySinal,
  planTotal,
  readyCount,
  requestFeature,
  budgetGap,
  fundWallet,
  getPayments,
  advanceTo,
  approvePayments,
  choosePaymentMode,
  getPaymentMode,
  getPaymentsDue,
  amountDueNow,
  finalise,
  isFinalised,
  totalPaid,
  committedTotal,
  commissionTotal,
  withdraw,
  withdrawn,
  walletBalance,
  stillToPay,
  amountToFund,
  eventPhases,
  nextStep,
  nextStepPhase,
  looksGood,
  isDraftReviewed,
  expectedConfirmation,
  sinaisDue,
  sinaisShortfall,
  contractsToSign,
  reviewAndSignAll,
  paySinais,
  awaitingConfirmation,
  everySupplierConfirms,
  type EventState,
} from "./eventState";

describe("the Agent's draft", () => {
  it("starts Included with venue features Ready", () => {
    const state = agentsDraft();
    expect(getFeature(state, "generator").status).toBe("Ready");
    expect(getFeature(state, "cleaning").status).toBe("Ready");
  });

  it("starts every other feature Not booked", () => {
    const state = agentsDraft();
    const others = getFeatures(state).filter((f) => !f.includedWithVenue);
    expect(others.length).toBe(12);
    expect(others.every((f) => f.status === "Not booked")).toBe(true);
  });
});

describe("requesting a feature", () => {
  it("makes it Awaiting confirmation and signs its Standard contract", () => {
    const state = requestFeature(agentsDraft(), "buffet");
    expect(getFeature(state, "buffet").status).toBe("Awaiting confirmation");
    expect(getFeature(state, "buffet").contractSigned).toBe(true);
  });

  it("leaves other features as they were", () => {
    const state = requestFeature(agentsDraft(), "buffet");
    expect(getFeature(state, "bar").status).toBe("Not booked");
    expect(getFeature(state, "bar").contractSigned).toBe(false);
  });

  it("does nothing to a feature already requested", () => {
    const confirmed = confirmFeature(requestFeature(agentsDraft(), "buffet"), "buffet");
    const state = requestFeature(confirmed, "buffet");
    expect(getFeature(state, "buffet").status).toBe("Sinal needed");
  });
});

describe("Payment status", () => {
  it("is Payment due while a sinal is needed, and Up to date once it is paid", () => {
    const state = fundWallet(confirmed("buffet"));
    expect(getFeature(state, "buffet").paymentStatus).toBe("Payment due");
    expect(getFeature(paySinal(state, "buffet"), "buffet").paymentStatus).toBe("Up to date");
  });
});

describe("a supplier confirming", () => {
  // In the placeholder data, the Bar needs no sinal and the Buffet does.
  it("makes a feature without a sinal Ready", () => {
    const state = confirmFeature(requestFeature(agentsDraft(), "bar"), "bar");
    expect(getFeature(state, "bar").status).toBe("Ready");
  });

  it("makes a feature with a sinal Sinal needed", () => {
    const state = confirmFeature(requestFeature(agentsDraft(), "buffet"), "buffet");
    expect(getFeature(state, "buffet").status).toBe("Sinal needed");
  });

  it("does nothing to a feature not requested yet", () => {
    const state = confirmFeature(agentsDraft(), "bar");
    expect(getFeature(state, "bar").status).toBe("Not booked");
  });
});

describe("every supplier confirming (the Demo control)", () => {
  it("lists the features awaiting confirmation", () => {
    const state = requestFeature(requestFeature(agentsDraft(), "bar"), "buffet");
    expect(awaitingConfirmation(state).map((f) => f.id).sort()).toEqual(["bar", "buffet"]);
  });

  it("confirms every feature awaiting confirmation, and nothing else", () => {
    const state = requestFeature(requestFeature(agentsDraft(), "bar"), "buffet");
    const confirmed = everySupplierConfirms(state);
    expect(getFeature(confirmed, "bar").status).toBe("Ready");
    expect(getFeature(confirmed, "buffet").status).toBe("Sinal needed");
    expect(getFeature(confirmed, "venue").status).toBe("Not booked");
    expect(awaitingConfirmation(confirmed)).toEqual([]);
  });

  it("does nothing when no feature is awaiting confirmation", () => {
    const draft = agentsDraft();
    expect(everySupplierConfirms(draft)).toBe(draft);
  });
});

describe("paying a sinal", () => {
  it("makes that feature Ready", () => {
    const state = paySinal(fundWallet(confirmed("buffet")), "buffet");
    expect(getFeature(state, "buffet").status).toBe("Ready");
  });

  it("does nothing before the supplier confirms", () => {
    const requested = requestFeature(agentsDraft(), "buffet");
    expect(getFeature(paySinal(requested, "buffet"), "buffet").status).toBe("Awaiting confirmation");
  });
});

function bookFully(state: EventState, id: string): EventState {
  return paySinal(confirmFeature(requestFeature(fundWallet(state), id), id), id);
}

/** A feature requested and confirmed by its supplier, from the Agent's draft. */
function confirmed(id: string): EventState {
  return confirmFeature(requestFeature(agentsDraft(), id), id);
}

describe("Review and sign all", () => {
  it("after Review and sign all, every feature that was Not booked is Awaiting confirmation", () => {
    const draft = agentsDraft();
    const toSign = contractsToSign(draft).map((f) => f.id);
    expect(toSign.length).toBe(12);
    const signed = reviewAndSignAll(draft);
    expect(toSign.every((id) => getFeature(signed, id).status === "Awaiting confirmation")).toBe(true);
    expect(contractsToSign(signed)).toEqual([]);
  });

  it("leaves features already requested and Included with venue features as they were", () => {
    const state = confirmFeature(requestFeature(agentsDraft(), "venue"), "venue");
    const signed = reviewAndSignAll(state);
    expect(getFeature(signed, "venue").status).toBe(getFeature(state, "venue").status);
    expect(getFeature(signed, "generator").status).toBe("Ready");
    expect(reviewAndSignAll(signed)).toBe(signed);
  });

  it("ends the review of the Agent's draft", () => {
    expect(nextStep(reviewAndSignAll(agentsDraft()))).toBe("Waiting for suppliers");
  });
});

describe("Pay sinais", () => {
  /** Every feature requested and confirmed: some Ready, the rest Sinal needed. */
  const allConfirmed = () => getFeatures(agentsDraft()).reduce((s, f) => confirmFeature(s, f.id), reviewAndSignAll(agentsDraft()));

  it("Pay sinais makes every Sinal needed feature Ready", () => {
    const state = fundWallet(allConfirmed());
    const needing = getFeatures(state).filter((f) => f.status === "Sinal needed");
    expect(needing.length).toBeGreaterThan(1);
    const paid = paySinais(state);
    expect(needing.every((f) => getFeature(paid, f.id).status === "Ready")).toBe(true);
    expect(isEventReady(paid)).toBe(true);
    expect(walletBalance(paid)).toBe(walletBalance(state) - sinaisDue(state));
  });

  it("Pay sinais does nothing the Wallet cannot cover", () => {
    const unfunded = allConfirmed();
    expect(sinaisShortfall(unfunded)).toBe(sinaisDue(unfunded));
    expect(paySinais(unfunded)).toBe(unfunded);

    // Covering only part of them pays none: it is all or nothing.
    const funded = fundWallet(unfunded);
    const short = withdraw(funded, walletBalance(funded) - sinaisDue(funded) + 1);
    expect(sinaisShortfall(short)).toBe(1);
    expect(paySinais(short)).toBe(short);
  });

  it("pays every sinal before Pay everything now settles the rest", () => {
    const state = choosePaymentMode(fundWallet(allConfirmed()), "Pay everything now");
    const paid = paySinais(state);
    expect(isEventReady(paid)).toBe(true);
    expect(getFeatures(paid).filter((f) => f.price > 0).every((f) => f.paymentStatus === "Paid in full")).toBe(true);
  });
});

describe("the event being ready", () => {
  it("is not ready in the Agent's draft, with only the 2 Included with venue features Ready", () => {
    const state = agentsDraft();
    expect(isEventReady(state)).toBe(false);
    expect(readyCount(state)).toEqual({ ready: 2, total: 14 });
  });

  it("is not ready while one feature is still not Ready", () => {
    const ids = getFeatures(agentsDraft()).map((f) => f.id).filter((id) => id !== "dj-2");
    const state = ids.reduce(bookFully, agentsDraft());
    expect(isEventReady(state)).toBe(false);
    expect(readyCount(state)).toEqual({ ready: 13, total: 14 });
  });

  it("is ready once every feature is Ready", () => {
    const ids = getFeatures(agentsDraft()).map((f) => f.id);
    const state = ids.reduce(bookFully, agentsDraft());
    expect(isEventReady(state)).toBe(true);
    expect(readyCount(state)).toEqual({ ready: 14, total: 14 });
  });
});

describe("choosing a supplier and Package", () => {
  it("choosing a supplier and Package replaces the previous choice", () => {
    const state = choosePackage(agentsDraft(), "venue", "venue-b-rental");
    const venue = getFeature(state, "venue");
    expect(venue.supplier.name).toBe("Venue B");
    expect(venue.package.name).toBe("Rental");
    expect(getFeatures(state).filter((f) => f.supplier.name === "Venue A")).toEqual([]);
  });

  it("price, sinal and Payment rule come from the chosen Package", () => {
    // Venue C's Rental package: R$26k, sinal 30% = R$7.8k, paid Before.
    const venue = getFeature(choosePackage(agentsDraft(), "venue", "venue-c-rental"), "venue");
    expect([venue.price, venue.sinal, venue.paymentRule]).toEqual([26_000, 7_800, "Before"]);
  });

  it("does nothing once the feature is requested, since its contract is signed", () => {
    const requested = requestFeature(agentsDraft(), "venue");
    const state = choosePackage(requested, "venue", "venue-b-rental");
    expect(getFeature(state, "venue").supplier.name).toBe("Venue A");
  });

  it("refuses a Package that is not offered for that feature", () => {
    expect(() => choosePackage(agentsDraft(), "venue", "sound-a-small")).toThrow();
  });

  it("names the choice by supplier, and by Package where the supplier sells more than one", () => {
    const state = agentsDraft();
    expect(getFeature(state, "venue").choiceName).toBe("Venue A");
    expect(getFeature(state, "sound").choiceName).toBe("Sound A, Large system");
  });
});

describe("Sound and Bash's Choice", () => {
  it("Sound is one supplier with two Packages, and the Agent's draft picks the bigger one", () => {
    const sound = getFeature(agentsDraft(), "sound");
    expect(sound.supplier.packages.map((p) => [p.name, p.price])).toEqual([
      ["Large system", 10_000],
      ["Small system", 6_000],
    ]);
    expect(sound.package.name).toBe("Large system");
  });

  it("Bash's Choice for Sound is the same supplier's smaller Package", () => {
    expect(bashsChoice("sound")).toMatchObject({ supplierId: "sound-a", packageId: "sound-a-small" });
  });

  it("Bash's Choice for the venue is the one the Agent's draft picked", () => {
    expect(bashsChoice("venue")).toMatchObject({ supplierId: "venue-a", packageId: "venue-a-rental" });
    expect(getFeature(agentsDraft(), "venue").package.id).toBe("venue-a-rental");
  });
});

describe("the plan total and the budget gap", () => {
  it("adds up to R$128k in the Agent's draft, R$2k under the R$130k budget", () => {
    const state = agentsDraft();
    expect(planTotal(state)).toBe(128_000);
    expect(budgetGap(state)).toBe(2_000);
  });

  it("follows the chosen venue", () => {
    const state = choosePackage(agentsDraft(), "venue", "venue-b-rental");
    expect(planTotal(state)).toBe(134_000);
    expect(budgetGap(state)).toBe(-4_000);
  });
});

describe("the Guardian's tip", () => {
  it("is open in the Agent's draft", () => {
    expect(guardianTipStatus(agentsDraft())).toBe("Open");
  });

  it("is Applied after Apply, until the smaller sound system is picked", () => {
    expect(guardianTipStatus(applyGuardianTip(agentsDraft()))).toBe("Applied");
  });

  it("saves R$4k, the Large system (R$10k) against the Small system (R$6k)", () => {
    expect(guardianTipSaving()).toBe(4_000);
  });

  it("applying the Guardian's tip leaves the sound supplier unchanged and picks its smaller Package", () => {
    const draft = agentsDraft();
    const state = choosePackage(applyGuardianTip(draft), "sound", "sound-a-small");

    expect(getFeature(state, "sound").supplier).toEqual(getFeature(draft, "sound").supplier);
    expect(getFeature(state, "sound").package.name).toBe("Small system");
    expect(planTotal(state)).toBe(124_000); // R$10k Large system → R$6k Small system
    expect(budgetGap(state)).toBe(6_000);
    expect(guardianTipStatus(state)).toBe("Done");

    const others = (s: EventState) => getFeatures(s).filter((f) => f.id !== "sound");
    expect(others(state)).toEqual(others(draft));
  });
});

describe("the Wallet", () => {
  it("is empty in the Agent's draft", () => {
    expect(walletBalance(agentsDraft())).toBe(0);
  });

  it("funding it deposits the plan total once", () => {
    const state = fundWallet(fundWallet(agentsDraft()));
    expect(walletBalance(state)).toBe(128_000);
  });

  it("paying a sinal draws it from the balance", () => {
    // Buffet: R$32k, sinal 30% = R$9.6k.
    const state = paySinal(fundWallet(confirmed("buffet")), "buffet");
    expect(walletBalance(state)).toBe(128_000 - 9_600);
  });

  it("a sinal cannot be paid from an empty Wallet", () => {
    const state = paySinal(confirmed("buffet"), "buffet");
    expect(getFeature(state, "buffet").status).toBe("Sinal needed");
    expect(walletBalance(state)).toBe(0);
  });
});

describe("Payment rules", () => {
  const schedule = (state: EventState, id: string) =>
    getPayments(state, id).map((p) => [p.label, p.dueDate, p.amount]);

  it("Before: everything due at T−7, 14 April", () => {
    expect(schedule(agentsDraft(), "lighting")).toEqual([["Payment", "2035-04-14", 6_000]]);
  });

  it("At the start: due on the party day, 21 April", () => {
    expect(schedule(agentsDraft(), "dj-2")).toEqual([["Payment", "2035-04-21", 3_000]]);
  });

  it("After: due the day after, 22 April", () => {
    expect(schedule(agentsDraft(), "bar")).toEqual([["Payment", "2035-04-22", 12_000]]);
  });

  it("Split: 50% at T−7 and 50% on 22 April", () => {
    // Decoration: R$12k with a R$3.6k sinal, which comes off the first half.
    expect(schedule(agentsDraft(), "decoration").slice(1)).toEqual([
      ["First half", "2035-04-14", 2_400],
      ["Second half", "2035-04-22", 6_000],
    ]);
  });

  it("paying a sinal reduces the first payment due by the sinal", () => {
    // Buffet: R$32k, Before, sinal R$9.6k → R$22.4k left on 14 April.
    expect(schedule(agentsDraft(), "buffet")).toEqual([
      ["Sinal", null, 9_600],
      ["Payment", "2035-04-14", 22_400],
    ]);
  });

  it("the sinal shows as paid once paid, and the rest stays to pay", () => {
    const state = paySinal(fundWallet(confirmed("buffet")), "buffet");
    expect(getPayments(state, "buffet").map((p) => p.paid)).toEqual([true, false]);
  });
});

/** Every feature requested, confirmed and its sinal paid from a funded Wallet. */
function allReady(): EventState {
  return getFeatures(agentsDraft()).map((f) => f.id).reduce(bookFully, agentsDraft());
}

// Due on 14 April besides Lighting (R$6k), in the Agent's draft: Venue A first half R$15k − R$9k
// sinal, Buffet R$32k − R$9.6k, Sound R$10k, Decoration R$6k − R$3.6k, Cake R$6k − R$1.8k,
// Ceremonialist R$2.5k − R$1.5k.
const paidOn14AprilExceptLighting = 6_000 + 22_400 + 10_000 + 2_400 + 4_200 + 1_000;

describe("advancing time", () => {
  it("moves today forward", () => {
    expect(getToday(advanceTo(agentsDraft(), "2035-03-14"))).toBe("2035-03-14");
  });

  it("never moves today back", () => {
    const state = advanceTo(advanceTo(agentsDraft(), "2035-04-14"), "2035-03-14");
    expect(getToday(state)).toBe("2035-04-14");
  });

  it("with no Payment mode chosen, a payment past its due date is Payment due", () => {
    const state = advanceTo(allReady(), "2035-04-14");
    expect(getFeature(state, "lighting").paymentStatus).toBe("Payment due");
  });
});

describe("Payment modes", () => {
  it("none is chosen in the Agent's draft", () => {
    expect(getPaymentMode(agentsDraft())).toBe(null);
  });

  it("with Automatic, a feature is Up to date before its due date", () => {
    const state = advanceTo(choosePaymentMode(allReady(), "Automatic"), "2035-04-13");
    expect(getFeature(state, "lighting").paymentStatus).toBe("Up to date");
  });

  it("with Automatic, advancing past a due date marks it paid", () => {
    const before = choosePaymentMode(allReady(), "Automatic");
    const state = advanceTo(before, "2035-04-15");
    expect(getFeature(state, "lighting").paymentStatus).toBe("Paid in full");
    expect(walletBalance(state)).toBe(walletBalance(before) - 6_000 - paidOn14AprilExceptLighting);
  });

  it("with Automatic, a Split feature is Up to date after its first half is paid", () => {
    const state = advanceTo(choosePaymentMode(allReady(), "Automatic"), "2035-04-14");
    expect(getFeature(state, "decoration").paymentStatus).toBe("Up to date");
    expect(getPayments(state, "decoration").map((p) => p.paid)).toEqual([true, true, false]);
  });

  it("with Ask me first, advancing past a due date leaves it Payment due until payments are approved", () => {
    const due = advanceTo(choosePaymentMode(allReady(), "Ask me first"), "2035-04-15");
    expect(getFeature(due, "lighting").paymentStatus).toBe("Payment due");
    expect(getPaymentsDue(due).length).toBeGreaterThan(0);

    const approved = approvePayments(due);
    expect(getFeature(approved, "lighting").paymentStatus).toBe("Paid in full");
    expect(getPaymentsDue(approved)).toEqual([]);
  });

  it("the amount due now is the sum of the payments approving would pay, and the Wallet pays exactly that", () => {
    const due = advanceTo(choosePaymentMode(allReady(), "Ask me first"), "2035-04-15");
    const total = getPaymentsDue(due).reduce((sum, p) => sum + p.amount, 0);
    expect(total).toBeGreaterThan(0);
    expect(amountDueNow(due)).toBe(total);
    expect(walletBalance(due) - walletBalance(approvePayments(due))).toBe(total);
    expect(amountDueNow(approvePayments(due))).toBe(0);
  });

  it("Pay everything now leaves every feature Paid in full", () => {
    const state = choosePaymentMode(allReady(), "Pay everything now");
    const booked = getFeatures(state).filter((f) => !f.includedWithVenue);
    expect(booked.every((f) => f.paymentStatus === "Paid in full")).toBe(true);
    expect(walletBalance(state)).toBe(0); // the deposit was exactly the plan total
  });

  it("with Automatic, a supplier confirming leaves the sinal for Ana to pay", () => {
    const automatic = choosePaymentMode(fundWallet(requestFeature(agentsDraft(), "buffet")), "Automatic");
    const state = confirmFeature(automatic, "buffet");
    expect(getFeature(state, "buffet").status).toBe("Sinal needed");
    expect(walletBalance(state)).toBe(128_000);
  });

  it("Included with venue features have nothing to pay and show Included", () => {
    const state = choosePaymentMode(allReady(), "Pay everything now");
    expect(getFeature(state, "generator").paymentStatus).toBe("Included");
  });
});

describe("Payment status from the request on", () => {
  it("a feature not yet requested has no Payment status", () => {
    const state = agentsDraft();
    const notBooked = getFeatures(state).filter((f) => f.status === "Not booked");
    expect(notBooked.length).toBeGreaterThan(0);
    expect(notBooked.every((f) => f.paymentStatus === null)).toBe(true);
    expect(getFeature(requestFeature(state, "buffet"), "buffet").paymentStatus).toBe("Up to date");
  });

  it("Included features stay Included through finalising", () => {
    expect(getFeature(agentsDraft(), "cleaning").paymentStatus).toBe("Included");
    const state = finalise(choosePaymentMode(allReady(), "Ask me first"));
    const included = getFeatures(state).filter((f) => f.includedWithVenue);
    expect(included.length).toBeGreaterThan(0);
    expect(included.every((f) => f.paymentStatus === "Included")).toBe(true);
  });

  it("every feature with a price ends Paid in full", () => {
    const state = finalise(choosePaymentMode(allReady(), "Automatic"));
    const priced = getFeatures(state).filter((f) => f.price > 0);
    expect(priced.every((f) => f.paymentStatus === "Paid in full")).toBe(true);
  });
});

describe("committed against paid", () => {
  it("commits a feature's price once its Standard contract is signed, before anything is paid", () => {
    const state = requestFeature(agentsDraft(), "buffet");
    expect(committedTotal(state)).toBe(32_000);
    expect(totalPaid(state)).toBe(0);
  });
});

describe("Supplier commission", () => {
  it("is nothing before anything is paid, and Ana pays no fee on top of the plan", () => {
    const state = fundWallet(requestFeature(agentsDraft(), "buffet"));
    expect(commissionTotal(state)).toBe(0);
    expect(walletBalance(state)).toBe(planTotal(state));
  });

  it("is the paying supplier's rate times what has been paid so far", () => {
    // Buffet A is verified (10%): its R$9.6k sinal earns Bash R$960.
    const state = paySinal(fundWallet(confirmed("buffet")), "buffet");
    expect(commissionTotal(state)).toBe(960);
  });

  it("the commission total equals the sum of each paid supplier's rate times its price", () => {
    // Paid in full with the smaller sound Package (R$124k): Venue A R$30k and Buffet A R$32k at 10%
    // (verified or high volume), the other R$62k at the standard 12%.
    const funded = choosePackage(fundWallet(agentsDraft()), "sound", "sound-a-small");
    const ids = getFeatures(funded).map((f) => f.id);
    const state = finalise(ids.reduce(bookFully, funded));
    expect(commissionTotal(state)).toBe(3_000 + 3_200 + 7_440);
  });
});

describe("finalising and withdrawing", () => {
  it("is not finalised in the Agent's draft", () => {
    expect(isFinalised(agentsDraft())).toBe(false);
  });

  it("finalising moves today to Sunday 22 April and pays every final payment, whatever the mode", () => {
    const state = finalise(choosePaymentMode(allReady(), "Ask me first"));
    expect(isFinalised(state)).toBe(true);
    expect(getToday(state)).toBe("2035-04-22");
    const booked = getFeatures(state).filter((f) => !f.includedWithVenue);
    expect(booked.every((f) => f.paymentStatus === "Paid in full")).toBe(true);
  });

  it("the Wallet balance after finalising equals the deposit minus everything paid", () => {
    // Funded with the draft's R$128k, then the R$4k smaller sound Package is picked before booking.
    const funded = choosePackage(fundWallet(agentsDraft()), "sound", "sound-a-small");
    const ids = getFeatures(funded).map((f) => f.id);
    const state = finalise(ids.reduce(bookFully, funded));
    expect(totalPaid(state)).toBe(124_000);
    expect(walletBalance(state)).toBe(128_000 - 124_000);
  });

  it("withdrawing the whole balance after finalising empties the Wallet", () => {
    const funded = choosePackage(fundWallet(agentsDraft()), "sound", "sound-a-small");
    const ids = getFeatures(funded).map((f) => f.id);
    const finalised = finalise(ids.reduce(bookFully, funded));
    const state = withdraw(finalised, walletBalance(finalised));
    expect(walletBalance(state)).toBe(0);
    expect(withdrawn(state)).toBe(4_000);
  });

  it("finalising does nothing while the event is not ready", () => {
    const state = finalise(agentsDraft());
    expect(isFinalised(state)).toBe(false);
    expect(getToday(state)).toBe("2035-03-07");
  });
});

describe("withdrawing any amount", () => {
  it("can take part of the balance out before finalising", () => {
    const state = withdraw(fundWallet(agentsDraft()), 3_000);
    expect(walletBalance(state)).toBe(125_000);
    expect(withdrawn(state)).toBe(3_000);
  });

  it("never takes out more than the balance, nor a negative amount", () => {
    expect(walletBalance(withdraw(fundWallet(agentsDraft()), 500_000))).toBe(0);
    expect(walletBalance(withdraw(fundWallet(agentsDraft()), -10))).toBe(128_000);
  });

  it("can leave less than is still to pay on signed contracts", () => {
    // Buffet A signed (R$32k), nothing paid yet; the Wallet holds R$128k.
    const signed = fundWallet(requestFeature(agentsDraft(), "buffet"));
    expect(stillToPay(signed)).toBe(32_000);
    const state = withdraw(signed, 100_000);
    expect(walletBalance(state)).toBe(28_000);
    expect(walletBalance(state)).toBeLessThan(stillToPay(state));
  });

  it("funding the Wallet again tops back up what was withdrawn", () => {
    const state = withdraw(fundWallet(agentsDraft()), 20_000);
    expect(amountToFund(state)).toBe(20_000);
    expect(walletBalance(fundWallet(state))).toBe(128_000);
  });
});

describe("Still to pay", () => {
  it("is nothing in the Agent's draft, where no contract is signed", () => {
    expect(stillToPay(agentsDraft())).toBe(0);
  });

  it("is the signed contracts' prices minus what has been paid", () => {
    // Buffet A (R$32k) signed and its R$9.6k sinal paid.
    const state = paySinal(fundWallet(confirmed("buffet")), "buffet");
    expect(stillToPay(state)).toBe(22_400);
  });
});

describe("today and the countdown", () => {
  it("opens on Wednesday 7 March 2035", () => {
    expect(getToday(agentsDraft())).toBe("2035-03-07");
  });

  it("counts 45 days from the opening day to the party on 21 April", () => {
    expect(daysToParty(agentsDraft())).toBe(45);
  });
});

describe("Event phases", () => {
  it("the Event phase now is the Next step's phase, and only one phase is now", () => {
    const steps: EventState[] = [
      agentsDraft(),
      looksGood(agentsDraft()),
      requestAll(looksGood(agentsDraft())),
      confirmAll(requestAll(looksGood(agentsDraft()))),
      fundWallet(confirmAll(requestAll(looksGood(agentsDraft())))),
      looksGood(allReady()),
      choosePaymentMode(looksGood(allReady()), "Automatic"),
      advanceTo(choosePaymentMode(looksGood(allReady()), "Automatic"), "2035-04-22"),
    ];
    for (const state of steps) {
      const phases = eventPhases(state);
      const nows = phases.filter((p) => p.marker === "now").map((p) => p.phase);
      expect(nows).toEqual([nextStepPhase(nextStep(state))]);
      const nowIndex = phases.findIndex((p) => p.marker === "now");
      expect(phases.slice(0, nowIndex).every((p) => p.marker === "done")).toBe(true);
      expect(phases.slice(nowIndex + 1).every((p) => p.marker === "later")).toBe(true);
    }
  });

  it("in the Agent's draft, Plan is now and every other phase is later", () => {
    expect(markers(agentsDraft())).toEqual({ Plan: "now", Book: "later", Pay: "later", Run: "later", "Wrap up": "later" });
  });

  it("while Ana signs and waits for suppliers, Book is now", () => {
    expect(markers(looksGood(agentsDraft()))).toMatchObject({ Plan: "done", Book: "now", Pay: "later" });
    expect(markers(requestAll(looksGood(agentsDraft())))).toMatchObject({ Plan: "done", Book: "now", Pay: "later" });
  });

  it("while sinais are due, Pay is now", () => {
    const funded = fundWallet(confirmAll(requestAll(looksGood(agentsDraft()))));
    expect(nextStep(funded)).toBe("Pay sinais");
    expect(markers(funded)).toEqual({ Plan: "done", Book: "done", Pay: "now", Run: "later", "Wrap up": "later" });
  });

  it("once a Payment mode is chosen, Run is now even with payments still to come", () => {
    const state = choosePaymentMode(looksGood(allReady()), "Automatic");
    expect(stillToPay(state)).toBeGreaterThan(0);
    expect(markers(state)).toEqual({ Plan: "done", Book: "done", Pay: "done", Run: "now", "Wrap up": "later" });
  });

  it("on party night only Run is now", () => {
    const state = approvePayments(advanceTo(choosePaymentMode(looksGood(allReady()), "Ask me first"), "2035-04-21"));
    expect(nextStep(state)).toBe("The party is on");
    expect(markers(state)).toEqual({ Plan: "done", Book: "done", Pay: "done", Run: "now", "Wrap up": "later" });
  });

  it("under Ask me first, a payment due makes Pay now again", () => {
    const state = advanceTo(choosePaymentMode(looksGood(allReady()), "Ask me first"), "2035-04-14");
    expect(nextStep(state)).toBe("Approve payments");
    expect(markers(state)).toEqual({ Plan: "done", Book: "done", Pay: "now", Run: "later", "Wrap up": "later" });
    expect(markers(approvePayments(state))).toMatchObject({ Pay: "done", Run: "now" });
  });

  it("after the party Wrap up is now, and stays now while money is left to withdraw", () => {
    const after = advanceTo(choosePaymentMode(looksGood(allReady()), "Automatic"), "2035-04-22");
    expect(markers(after)).toEqual({ Plan: "done", Book: "done", Pay: "done", Run: "done", "Wrap up": "now" });
    const funded = choosePackage(fundWallet(looksGood(agentsDraft())), "sound", "sound-a-small");
    const finalised = finalise(choosePaymentMode(getFeatures(funded).map((f) => f.id).reduce(bookFully, funded), "Automatic"));
    expect(nextStep(finalised)).toBe("Withdraw what's left");
    expect(markers(finalised)).toMatchObject({ Run: "done", "Wrap up": "now" });
  });

  it("after All done every phase is done", () => {
    const state = finalise(choosePaymentMode(looksGood(allReady()), "Automatic"));
    expect(nextStep(state)).toBe("All done");
    expect(markers(state)).toEqual({ Plan: "done", Book: "done", Pay: "done", Run: "done", "Wrap up": "done" });
  });
});

function markers(state: EventState): Record<string, string> {
  return Object.fromEntries(eventPhases(state).map(({ phase, marker }) => [phase, marker]));
}

describe("Next step", () => {
  it("in the Agent's draft is Review your Agent's draft", () => {
    expect(isDraftReviewed(agentsDraft())).toBe(false);
    expect(nextStep(agentsDraft())).toBe("Review your Agent's draft");
  });

  it("the Next step after Looks good is Review and sign all", () => {
    const state = looksGood(agentsDraft());
    expect(isDraftReviewed(state)).toBe(true);
    expect(nextStep(state)).toBe("Review and sign all");
  });

  it("requesting a feature also ends the review", () => {
    expect(nextStep(requestFeature(agentsDraft(), "buffet"))).toBe("Review and sign all");
  });

  it("is Waiting for suppliers once everything is requested, expected on 14 March", () => {
    const state = requestAll(looksGood(agentsDraft()));
    expect(nextStep(state)).toBe("Waiting for suppliers");
    expect(expectedConfirmation(state)).toBe("2035-03-14");
    expect(expectedConfirmation(advanceTo(state, "2035-03-20"))).toBe("2035-03-20");
  });

  it("is Fund the Wallet once the suppliers confirm, then Pay sinais", () => {
    const state = confirmAll(requestAll(looksGood(agentsDraft())));
    expect(nextStep(state)).toBe("Fund the Wallet");
    expect(nextStep(fundWallet(state))).toBe("Pay sinais");
  });

  it("Pay sinais asks for every Sinal needed feature's sinal, and nothing once they are paid", () => {
    const state = fundWallet(confirmAll(requestAll(agentsDraft())));
    const expected = getFeatures(state).filter((f) => f.status === "Sinal needed").reduce((sum, f) => sum + f.sinal, 0);
    expect(sinaisDue(state)).toBe(expected);
    expect(sinaisDue(state)).toBeGreaterThan(0);
    expect(sinaisDue(getFeatures(state).reduce((s, f) => paySinal(s, f.id), state))).toBe(0);
  });

  it("is Choose a Payment mode once the event is ready", () => {
    expect(nextStep(looksGood(allReady()))).toBe("Choose a Payment mode");
  });

  it("Approve payments is a Next step only under Ask me first", () => {
    const atBeforeParty = (mode: "Ask me first" | "Automatic") =>
      advanceTo(choosePaymentMode(looksGood(allReady()), mode), "2035-04-14");
    expect(nextStep(atBeforeParty("Ask me first"))).toBe("Approve payments");
    expect(nextStep(atBeforeParty("Automatic"))).toBe("The party is on");
    expect(nextStep(approvePayments(atBeforeParty("Ask me first")))).toBe("The party is on");
  });

  it("is The party is on until the party is over, then Finalise", () => {
    const state = choosePaymentMode(looksGood(allReady()), "Automatic");
    expect(nextStep(state)).toBe("The party is on");
    expect(nextStep(advanceTo(state, "2035-04-21"))).toBe("The party is on");
    expect(nextStep(advanceTo(state, "2035-04-22"))).toBe("Finalise");
  });

  it("is Withdraw what's left only while money is left after finalising", () => {
    const funded = choosePackage(fundWallet(looksGood(agentsDraft())), "sound", "sound-a-small");
    const ready = choosePaymentMode(getFeatures(funded).map((f) => f.id).reduce(bookFully, funded), "Automatic");
    const finalised = finalise(ready);
    expect(nextStep(finalised)).toBe("Withdraw what's left");
    expect(nextStep(withdraw(finalised, 1_000))).toBe("Withdraw what's left");
    expect(nextStep(withdraw(finalised, walletBalance(finalised)))).toBe("All done");
  });

  it("the last Next step is All done", () => {
    const state = finalise(choosePaymentMode(looksGood(allReady()), "Automatic"));
    expect(walletBalance(state)).toBe(0);
    expect(nextStep(state)).toBe("All done");
  });

  it("goes back to Fund the Wallet when a withdrawal leaves too little for signed contracts", () => {
    const state = choosePaymentMode(looksGood(allReady()), "Ask me first");
    expect(nextStep(withdraw(state, 10_000))).toBe("Fund the Wallet");
  });
});

function requestAll(state: EventState): EventState {
  return getFeatures(state).reduce((s, f) => requestFeature(s, f.id), state);
}

function confirmAll(state: EventState): EventState {
  return getFeatures(state).reduce((s, f) => confirmFeature(s, f.id), state);
}
