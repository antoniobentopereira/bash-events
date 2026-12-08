import { describe, expect, it } from "vitest";
import {
  addFeature,
  canAddFeature,
  featureToChange,
  fitProblem,
  allSuppliers,
  bashsChoiceToAdd,
  canRemove,
  featuresInCategory,
  marketplaceCategories,
  removeFeature,
  suppliersThatFit,
  agentsDraft,
  applyGuardianTip,
  bashsChoice,
  bashsChoiceInCategory,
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
  heldForSuppliers,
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
  paymentState,
  nextPayment,
  fundingBreakdown,
  notasFiscais,
  accountantExport,
  budgetByCategory,
  canFinalise,
  finalPayments,
  overMandateLimit,
  partyMoment,
  ratings,
  PAYMENT_DATES,
  type EventState,
  timeJumpStops,
  canJumpToPartyDay,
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

describe("the contract's signatures", () => {
  it("are both missing on a feature not requested yet", () => {
    const buffet = getFeature(agentsDraft(), "buffet");
    expect(buffet.signedOn).toBeNull();
    expect(buffet.countersignedOn).toBeNull();
  });

  it("record the day Ana signs on request, and the day the supplier countersigns on confirming", () => {
    const signed = requestFeature(agentsDraft(), "buffet");
    expect(getFeature(signed, "buffet").signedOn).toBe(getToday(signed));
    expect(getFeature(signed, "buffet").countersignedOn).toBeNull();

    const later = advanceTo(signed, "2035-03-14");
    const confirmed = confirmFeature(later, "buffet");
    expect(getFeature(confirmed, "buffet").signedOn).toBe(getToday(signed));
    expect(getFeature(confirmed, "buffet").countersignedOn).toBe("2035-03-14");
  });

  it("are not recorded for features Included with venue (the venue's contract covers them)", () => {
    const included = getFeatures(agentsDraft()).find((f) => f.includedWithVenue)!;
    expect(included.signedOn).toBeNull();
    expect(included.countersignedOn).toBeNull();
  });

  it("are recorded for every contract signed in Review and sign all", () => {
    const state = reviewAndSignAll(agentsDraft());
    const requested = getFeatures(state).filter((f) => !f.includedWithVenue);
    expect(requested.every((f) => f.signedOn === getToday(state))).toBe(true);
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

describe("Held for suppliers", () => {
  it("is nothing before any contract is signed, even with money in the Wallet", () => {
    const state = fundWallet(agentsDraft());
    expect(walletBalance(state)).toBeGreaterThan(0);
    expect(heldForSuppliers(state)).toBe(0);
  });

  it("is what signed contracts still need, never more than the balance", () => {
    const signed = getFeatures(agentsDraft()).reduce((s, f) => confirmFeature(s, f.id), reviewAndSignAll(agentsDraft()));
    expect(heldForSuppliers(signed)).toBe(0); // nothing in the Wallet yet
    const funded = fundWallet(signed);
    expect(heldForSuppliers(funded)).toBe(Math.min(walletBalance(funded), stillToPay(funded)));
    const paid = paySinais(funded);
    expect(heldForSuppliers(paid)).toBe(stillToPay(paid));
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
    const state = choosePackage(agentsDraft(), "venue", "venue-terraco-lagoa-rental");
    const venue = getFeature(state, "venue");
    expect(venue.supplier.name).toBe("Terraço da Lagoa");
    expect(venue.package.name).toBe("Rental");
    expect(getFeatures(state).filter((f) => f.supplier.name === "Casa Amendoeira")).toEqual([]);
  });

  it("price, sinal and Payment rule come from the chosen Package", () => {
    // Galpão Recreio's Rental package: R$26k, sinal 30% = R$7.8k, paid Before.
    const venue = getFeature(choosePackage(agentsDraft(), "venue", "venue-galpao-recreio-rental"), "venue");
    expect([venue.price, venue.sinal, venue.paymentRule]).toEqual([26_000, 7_800, "Before"]);
  });

  it("does nothing once the feature is requested, since its contract is signed", () => {
    const requested = requestFeature(agentsDraft(), "venue");
    const state = choosePackage(requested, "venue", "venue-terraco-lagoa-rental");
    expect(getFeature(state, "venue").supplier.name).toBe("Casa Amendoeira");
  });

  it("refuses a Package from another category", () => {
    expect(() => choosePackage(agentsDraft(), "venue", "sound-onda-small")).toThrow();
  });

  it("lets DJ 2 pick any DJ, since both DJs share the DJ category", () => {
    const state = choosePackage(agentsDraft(), "dj-2", "dj-bruna-set");
    expect(getFeature(state, "dj-2").choiceName).toBe("DJ Bruno Vinil, Set");
  });

  it("names the choice by supplier, and by Package where the supplier sells more than one", () => {
    const state = agentsDraft();
    expect(getFeature(state, "venue").choiceName).toBe("Casa Amendoeira");
    expect(getFeature(state, "sound").choiceName).toBe("Onda Sonora Áudio, Large system");
  });
});

describe("Sound and Bash's Choice", () => {
  it("the Agent's draft picks the sound supplier's Large system", () => {
    const sound = getFeature(agentsDraft(), "sound");
    expect([sound.package.name, sound.price]).toEqual(["Large system", 10_000]);
    expect(sound.supplier.packages.map((p) => p.name)).toContain("Small system");
  });

  it("Bash's Choice for Sound is the same supplier's Small system", () => {
    expect(bashsChoice(agentsDraft(), "sound")).toMatchObject({ supplierId: "sound-onda", packageId: "sound-onda-small" });
  });

  it("Bash's Choice for the venue is the one the Agent's draft picked", () => {
    expect(bashsChoice(agentsDraft(), "venue")).toMatchObject({ packageId: "venue-amendoeira-rental" });
    expect(getFeature(agentsDraft(), "venue").package.id).toBe("venue-amendoeira-rental");
  });

  it("Included with venue features have no Bash's Choice", () => {
    expect(bashsChoice(agentsDraft(), "generator")).toBeUndefined();
  });

  it("a category page keeps the venue's Bash's Choice once the visitor's pick is booked (critique 4c F2)", () => {
    const draft = agentsDraft();
    expect(bashsChoiceInCategory(draft, "venue", "venue")?.supplierId).toBe("venue-amendoeira");
    const booked = reviewAndSignAll(looksGood(choosePackage(draft, "venue", "venue-terraco-lagoa-rental")));
    // Nothing can change or be added in Venues now: still the Agent's pick, never the visitor's.
    expect(bashsChoiceInCategory(booked, "venue", undefined)?.supplierId).toBe("venue-amendoeira");
    // Where a feature can be added, it is the Choice for adding one.
    expect(bashsChoiceInCategory(draft, "dj", undefined)).toEqual(bashsChoiceToAdd(draft, "dj"));
  });
});

describe("the plan total and the budget gap", () => {
  it("adds up to R$126.5k in the Agent's draft, R$3.5k under the R$130k budget", () => {
    const state = agentsDraft();
    expect(planTotal(state)).toBe(126_500);
    expect(budgetGap(state)).toBe(3_500);
  });

  it("follows the chosen venue", () => {
    // Terraço da Lagoa (R$42k) instead of Casa Amendoeira (R$30k).
    const state = choosePackage(agentsDraft(), "venue", "venue-terraco-lagoa-rental");
    expect(planTotal(state)).toBe(138_500);
    expect(budgetGap(state)).toBe(-8_500);
  });
});

describe("the Guardian's tip", () => {
  it("is open in the Agent's draft", () => {
    expect(guardianTipStatus(agentsDraft())).toBe("Open");
  });

  it("is Kept when Sound is requested with its Large system while the tip is Open", () => {
    const state = requestFeature(agentsDraft(), "sound");
    expect(getFeature(state, "sound").package.name).toBe("Large system");
    expect(guardianTipStatus(state)).toBe("Kept");
  });

  it("stays Done when Sound is requested with the smaller Package", () => {
    const state = requestFeature(choosePackage(agentsDraft(), "sound", "sound-onda-small"), "sound");
    expect(guardianTipStatus(state)).toBe("Done");
  });

  it("saves R$4k, the Large system (R$10k) against the Small system (R$6k)", () => {
    expect(guardianTipSaving()).toBe(4_000);
  });

  it("applying the Guardian's tip leaves the sound supplier unchanged and picks its smaller Package", () => {
    const draft = agentsDraft();
    const state = choosePackage(applyGuardianTip(draft), "sound", "sound-onda-small");

    expect(getFeature(state, "sound").supplier).toEqual(getFeature(draft, "sound").supplier);
    expect(getFeature(state, "sound").package.name).toBe("Small system");
    expect(planTotal(state)).toBe(122_500); // R$10k Large system → R$6k Small system
    expect(budgetGap(state)).toBe(7_500);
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
    expect(walletBalance(state)).toBe(126_500);
  });

  it("paying a sinal draws it from the balance", () => {
    // Buffet: R$32k, sinal 30% = R$9.6k.
    const state = paySinal(fundWallet(confirmed("buffet")), "buffet");
    expect(walletBalance(state)).toBe(126_500 - 9_600);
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

// Due on 14 April besides Lighting (R$6k), in the Agent's draft: the venue's first half R$15k − R$9k
// sinal, Buffet R$32k − R$9.6k, Sound R$10k, Decoration R$6k − R$3.6k, Cake R$6k − R$1.8k,
// Ceremonialist R$2.5k − R$1.5k.
const paidOn14AprilExceptLighting = 6_000 + 22_400 + 10_000 + 2_400 + 4_200 + 1_000;

describe("the time jump's stops", () => {
  it("under Ask me first are 14 April and 21 April, the days payments fall due before the party; none under the other modes", () => {
    const ready = looksGood(allReady());
    expect(timeJumpStops(choosePaymentMode(ready, "Ask me first"))).toEqual(["2035-04-14", "2035-04-21"]);
    expect(timeJumpStops(advanceTo(choosePaymentMode(ready, "Ask me first"), "2035-04-14"))).toEqual(["2035-04-21"]);
    expect(timeJumpStops(choosePaymentMode(ready, "Automatic"))).toEqual([]);
    expect(timeJumpStops(choosePaymentMode(ready, "Pay everything now"))).toEqual([]);
  });
});

describe("advancing time", () => {
  it("allows the Demo control's Party day only once something is booked", () => {
    expect(canJumpToPartyDay(agentsDraft())).toBe(false);
    expect(canJumpToPartyDay(requestFeature(agentsDraft(), "venue"))).toBe(true);
  });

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
    expect(walletBalance(state)).toBe(126_500);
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
    // The buffet is verified (10%): its R$9.6k sinal earns Bash R$960.
    const state = paySinal(fundWallet(confirmed("buffet")), "buffet");
    expect(commissionTotal(state)).toBe(960);
  });

  it("the commission total equals the sum of each paid supplier's rate times its price", () => {
    // Paid in full with the smaller sound Package (R$122.5k): the venue R$30k and the buffet R$32k at 10%
    // (verified or high volume), the other R$60.5k at the standard 12%.
    const funded = choosePackage(fundWallet(agentsDraft()), "sound", "sound-onda-small");
    const ids = getFeatures(funded).map((f) => f.id);
    const state = finalise(ids.reduce(bookFully, funded));
    expect(commissionTotal(state)).toBe(3_000 + 3_200 + 7_260);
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
    // Funded with the draft's R$126.5k, then the R$4k smaller sound Package is picked before booking.
    const funded = choosePackage(fundWallet(agentsDraft()), "sound", "sound-onda-small");
    const ids = getFeatures(funded).map((f) => f.id);
    const state = finalise(ids.reduce(bookFully, funded));
    expect(totalPaid(state)).toBe(122_500);
    expect(walletBalance(state)).toBe(126_500 - 122_500);
  });

  it("withdrawing the whole balance after finalising empties the Wallet", () => {
    const funded = choosePackage(fundWallet(agentsDraft()), "sound", "sound-onda-small");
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
    expect(walletBalance(state)).toBe(123_500);
    expect(withdrawn(state)).toBe(3_000);
  });

  it("never takes out more than the balance, nor a negative amount", () => {
    expect(walletBalance(withdraw(fundWallet(agentsDraft()), 500_000))).toBe(0);
    expect(walletBalance(withdraw(fundWallet(agentsDraft()), -10))).toBe(126_500);
  });

  it("can leave less than is still to pay on signed contracts", () => {
    // The buffet signed (R$32k), nothing paid yet; the Wallet holds R$126.5k.
    const signed = fundWallet(requestFeature(agentsDraft(), "buffet"));
    expect(stillToPay(signed)).toBe(32_000);
    const state = withdraw(signed, 100_000);
    expect(walletBalance(state)).toBe(26_500);
    expect(walletBalance(state)).toBeLessThan(stillToPay(state));
  });

  it("funding the Wallet again tops back up what was withdrawn", () => {
    const state = withdraw(fundWallet(agentsDraft()), 20_000);
    expect(amountToFund(state)).toBe(20_000);
    expect(walletBalance(fundWallet(state))).toBe(126_500);
  });
});

describe("Still to pay", () => {
  it("is nothing in the Agent's draft, where no contract is signed", () => {
    expect(stillToPay(agentsDraft())).toBe(0);
  });

  it("is the signed contracts' prices minus what has been paid", () => {
    // The buffet (R$32k) signed and its R$9.6k sinal paid.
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
    const funded = choosePackage(fundWallet(looksGood(agentsDraft())), "sound", "sound-onda-small");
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
    const funded = choosePackage(fundWallet(looksGood(agentsDraft())), "sound", "sound-onda-small");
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

describe("the Marketplace", () => {
  it("lists every category with its supplier count: 14 venues, 4 to 6 suppliers elsewhere", () => {
    const categories = marketplaceCategories();
    expect(categories).toHaveLength(20);
    for (const { category, supplierCount } of categories) {
      if (category.id === "venue") expect(supplierCount).toBe(14);
      else expect(supplierCount).toBeGreaterThanOrEqual(4), expect(supplierCount).toBeLessThanOrEqual(6);
    }
  });

  it("venues sell one Rental package, other suppliers 2 or 3 Packages", () => {
    for (const { category } of marketplaceCategories()) {
      for (const supplier of allSuppliers(category.id)) {
        const count = supplier.packages.length;
        if (category.id === "venue") expect(count).toBe(1);
        else expect(count === 2 || count === 3).toBe(true);
      }
    }
  });

  it("shows 5 of the 14 venues as fitting 250 guests on 21 April in the West Zone", () => {
    expect(suppliersThatFit("venue").map((v) => v.name)).toEqual([
      "Casa Amendoeira",
      "Terraço da Lagoa",
      "Galpão Recreio",
      "Sítio das Bromélias",
      "Centro de Eventos Atlântico",
    ]);
  });

  it("a category's fitting suppliers are a subset of Show all, and some do not fit", () => {
    for (const { category } of marketplaceCategories()) {
      const all = allSuppliers(category.id);
      const fitting = suppliersThatFit(category.id);
      expect(fitting.every((s) => all.includes(s))).toBe(true);
      expect(fitting.length).toBeGreaterThan(0);
      expect(fitting.length).toBeLessThan(all.length);
    }
  });
});

describe("Bash's Choice", () => {
  /** Fits Ana's event: free on 21 April 2035, works in the West Zone, the Package serves 250 guests. */
  const fits = (supplierId: string, packageId: string) => {
    const supplier = marketplaceCategories().flatMap((c) => allSuppliers(c.category.id)).find((s) => s.id === supplierId)!;
    const pkg = supplier.packages.find((p) => p.id === packageId)!;
    return !supplier.bookedDates.includes("2035-04-21") && supplier.areas.includes("West Zone") && (pkg.maxGuests ?? Infinity) >= 250;
  };

  it("Bash's Choice in each category fits the event", () => {
    const draft = agentsDraft();
    // Each draft feature's Choice, and the Choice for adding one more in every category.
    const choices = [
      ...getFeatures(draft).filter((f) => !f.includedWithVenue).map((f) => bashsChoice(draft, f.id)),
      ...marketplaceCategories().map(({ category }) => bashsChoiceToAdd(draft, category.id)),
    ];
    for (const choice of choices) {
      expect(choice).toBeDefined();
      expect(fits(choice!.supplierId, choice!.packageId), choice!.packageId).toBe(true);
    }
  });

  it("is the best rated of the fitting Packages, never a better rated one that does not fit", () => {
    // Casarão das Mangueiras is rated 4.9 too, but it is in Santa Teresa, not the West Zone.
    expect(bashsChoice(agentsDraft(), "venue")).toMatchObject({ supplierId: "venue-amendoeira", match: 98 });
    // The Speech system is cheaper, but too small for 250 guests.
    expect(bashsChoice(agentsDraft(), "sound")?.packageId).toBe("sound-onda-small");
  });

  it("recommends DJ 2 a different DJ from DJ 1", () => {
    const draft = agentsDraft();
    expect(bashsChoice(draft, "dj-1")?.supplierId).toBe("dj-lia");
    expect(bashsChoice(draft, "dj-2")?.supplierId).toBe("dj-caio");
    expect(bashsChoiceToAdd(draft, "dj")?.supplierId).toBe("dj-bruna");
  });
});

describe("the Agent's draft against Bash's Choice", () => {
  it("the Agent's draft has 14 features and stays under budget", () => {
    const draft = agentsDraft();
    expect(getFeatures(draft)).toHaveLength(14);
    expect(budgetGap(draft)).toBeGreaterThan(0);
    expect(budgetGap(draft)).toBeLessThan(5_000);
  });

  it("the draft picks Bash's Choice everywhere except Sound", () => {
    const draft = agentsDraft();
    const bookable = getFeatures(draft).filter((f) => !f.includedWithVenue);
    const differ = bookable.filter((f) => f.package.id !== bashsChoice(draft, f.id)?.packageId).map((f) => f.id);
    expect(differ).toEqual(["sound"]);
    // Sound: the same supplier as Bash's Choice, its bigger Package.
    expect(getFeature(draft, "sound").supplier.id).toBe(bashsChoice(draft, "sound")?.supplierId);
  });
});

describe("adding features from the Marketplace", () => {
  it("a feature added to the event starts Not booked and can be removed only while Not booked", () => {
    const added = addFeature(agentsDraft(), "band-mare-cheia-big-band");
    const band = getFeature(added, "live-band-1");
    expect([band.name, band.status, band.choiceName]).toEqual(["Live band", "Not booked", "Banda Maré Cheia, Big band"]);
    expect(band.paymentStatus).toBeNull();
    expect(canRemove(added, "live-band-1")).toBe(true);
    expect(getFeatures(removeFeature(added, "live-band-1"))).toHaveLength(14);

    const requested = requestFeature(added, "live-band-1");
    expect(canRemove(requested, "live-band-1")).toBe(false);
    expect(getFeatures(removeFeature(requested, "live-band-1"))).toHaveLength(15);
  });

  it("never removes a feature of the Agent's draft", () => {
    expect(canRemove(agentsDraft(), "dj-2")).toBe(false);
    expect(getFeatures(removeFeature(agentsDraft(), "dj-2"))).toHaveLength(14);
  });

  it("keeps an added feature's name and number together after a removal", () => {
    const twoAdded = addFeature(addFeature(agentsDraft(), "dj-bruna-set"), "dj-bruna-complete");
    const state = addFeature(removeFeature(twoAdded, "dj-3"), "dj-bruna-set");
    expect(featuresInCategory(state, "dj").map((f) => [f.id, f.name])).toEqual([
      ["dj-1", "DJ 1"],
      ["dj-2", "DJ 2"],
      ["dj-4", "DJ 4"],
      ["dj-3", "DJ 3"],
    ]);
  });

  it("numbers a feature added to a category the event already has, and lists it there", () => {
    const state = addFeature(agentsDraft(), "dj-bruna-set");
    expect(featuresInCategory(state, "dj").map((f) => f.name)).toEqual(["DJ 1", "DJ 2", "DJ 3"]);
    expect(featuresInCategory(agentsDraft(), "venue").map((f) => f.choiceName)).toEqual(["Casa Amendoeira"]);
    expect(featuresInCategory(agentsDraft(), "valet")).toEqual([]);
  });

  it("adds its price to the plan and brings back Review and sign all", () => {
    const signed = reviewAndSignAll(agentsDraft());
    const state = addFeature(signed, "valet-chave-five");
    expect(planTotal(state)).toBe(126_500 + 2_000);
    expect(nextStep(state)).toBe("Review and sign all");
  });

  it("refuses a Package the Marketplace does not sell", () => {
    expect(() => addFeature(agentsDraft(), "generator-venue-included")).toThrow();
  });
});

describe("a payment's own state (the Wallet's rows)", () => {
  const states = (state: EventState, id: string) => getPayments(state, id).map((p) => paymentState(state, p));

  it("before signing, every payment waits for the signature", () => {
    expect(states(agentsDraft(), "buffet")).toEqual(["Once signed", "Once signed"]);
  });

  it("while the supplier confirms, the sinal waits for the confirmation and the rest is scheduled", () => {
    const requested = requestFeature(agentsDraft(), "buffet");
    expect(states(requested, "buffet")).toEqual(["On confirming", "Scheduled"]);
  });

  it("a sinal the supplier asks for is due now, beside the feature's Payment due", () => {
    const state = confirmed("buffet");
    expect(getFeature(state, "buffet").paymentStatus).toBe("Payment due");
    expect(states(state, "buffet")[0]).toBe("Due now");
  });

  it("a paid sinal is Paid; a payment whose date has come is Due now under Ask me first", () => {
    let state = choosePaymentMode(bookFully(agentsDraft(), "buffet"), "Ask me first");
    expect(states(state, "buffet")).toEqual(["Paid", "Scheduled"]);
    state = advanceTo(state, PAYMENT_DATES.dayAfter);
    expect(states(state, "buffet")).toEqual(["Paid", "Due now"]);
  });
});

describe("a feature's next payment", () => {
  it("is the first unpaid one", () => {
    expect(nextPayment(agentsDraft(), "buffet")?.label).toBe("Sinal");
    expect(nextPayment(bookFully(agentsDraft(), "buffet"), "buffet")?.label).not.toBe("Sinal");
  });

  it("is none once everything is paid, and none for features included with the venue", () => {
    const state = finalise(paySinais(everySupplierConfirms(reviewAndSignAll(fundWallet(agentsDraft())))));
    expect(nextPayment(state, "buffet")).toBeNull();
    expect(nextPayment(agentsDraft(), "cleaning")).toBeNull();
  });
});

describe("what funding the Wallet covers", () => {
  it("splits the plan total by when its payments go out, and deposits all of it from an empty Wallet", () => {
    const b = fundingBreakdown(agentsDraft());
    expect(b.sinais + b.beforeParty + b.partyDay + b.dayAfter).toBe(planTotal(agentsDraft()));
    expect(b.sinais).toBeGreaterThan(0);
    expect(b.alreadyIn).toBe(0);
    expect(b.toDeposit).toBe(126_500);
  });

  it("after a withdrawal, only tops back up what was taken out", () => {
    const state = withdraw(fundWallet(agentsDraft()), 20_000);
    const b = fundingBreakdown(state);
    expect(b.alreadyIn).toBe(106_500);
    expect(b.toDeposit).toBe(amountToFund(state));
    expect(b.toDeposit).toBe(20_000);
  });
});

describe("notas fiscais", () => {
  it("there is one nota fiscal per payment made, newest first, dated the day it went out", () => {
    // The buffet's R$9.6k sinal goes out on 7 March; under Automatic its R$22.4k payment goes out on 14 April.
    const booked = choosePaymentMode(paySinal(fundWallet(confirmed("buffet")), "buffet"), "Automatic");
    const state = advanceTo(booked, PAYMENT_DATES.beforeParty);
    const notas = notasFiscais(state);
    expect(notas.map((n) => [n.date, n.payment, n.amount])).toEqual([
      ["2035-04-14", "Payment", 22_400],
      ["2035-03-07", "Sinal", 9_600],
    ]);
    expect(notas.every((n) => n.supplier === getFeature(state, "buffet").supplier.name)).toBe(true);
  });

  it("has none before anything is paid", () => {
    expect(notasFiscais(fundWallet(confirmed("buffet")))).toEqual([]);
  });

  it("a nota keeps its number when a later payment the same day belongs to a feature higher up the list", () => {
    const confirmedBoth = confirmFeature(requestFeature(fundWallet(confirmed("decoration")), "venue"), "venue");
    const decorationFirst = paySinal(confirmedBoth, "decoration");
    const [decorationNota] = notasFiscais(decorationFirst);
    const both = notasFiscais(paySinal(decorationFirst, "venue"));
    expect(both.find((n) => n.featureId === "decoration")?.number).toBe(decorationNota.number);
  });

  it("gives each nota its own number", () => {
    const state = finalise(allReady());
    const numbers = notasFiscais(state).map((n) => n.number);
    expect(new Set(numbers).size).toBe(numbers.length);
  });
});

describe("the export for Ana's accountant", () => {
  it("the export has one row per payment, under a header, oldest first", () => {
    const booked = choosePaymentMode(paySinal(fundWallet(confirmed("buffet")), "buffet"), "Automatic");
    const [header, ...rows] = accountantExport(advanceTo(booked, PAYMENT_DATES.beforeParty));
    expect(header).toEqual(["Date", "Nota fiscal", "Supplier", "Feature", "Payment", "Amount (R$)"]);
    expect(rows.map((row) => [row[0], row[4], row[5]])).toEqual([
      ["2035-03-07", "Sinal", "9600.00"],
      ["2035-04-14", "Payment", "22400.00"],
    ]);
  });

  it("has every payment of the finalised event", () => {
    // The Agent's draft paid in full: 12 booked suppliers (12 payments), 7 sinals, and 3 Split rules
    // adding a second half: 22 payments, 22 notas.
    const state = finalise(allReady());
    expect(accountantExport(state).slice(1)).toHaveLength(22);
    expect(notasFiscais(state)).toHaveLength(22);
  });
});

describe("budget against cost by category", () => {
  const row = (state: EventState, name: string) => budgetByCategory(state).categories.find((c) => c.name === name);

  it("each category's budget is what the Agent's draft priced it at, and the rest is not allocated", () => {
    const { categories, notAllocated } = budgetByCategory(agentsDraft());
    expect(row(agentsDraft(), "Venue")).toEqual({ category: "venue", name: "Venue", budget: 30_000, cost: 30_000, paid: 0 });
    expect(categories).toHaveLength(11);
    expect(notAllocated).toBe(3_500);
  });

  it("the features of one category share a row", () => {
    // DJ 1 R$4k and DJ 2 R$3k.
    expect(row(agentsDraft(), "DJ")).toMatchObject({ budget: 7_000, cost: 7_000 });
  });

  it("leaves out what is included with the venue", () => {
    expect(row(agentsDraft(), "Generator")).toBeUndefined();
  });

  it("the smaller sound Package costs less than the sound budget", () => {
    const state = choosePackage(agentsDraft(), "sound", "sound-onda-small");
    expect(row(state, "Sound")).toMatchObject({ budget: 10_000, cost: 6_000 });
  });

  it("a category Ana added from the Marketplace has no budget", () => {
    const state = addFeature(agentsDraft(), "band-mare-cheia-big-band");
    expect(row(state, "Live band")).toMatchObject({ budget: 0, cost: getFeature(state, "live-band-1").price });
  });

  it("counts what has been paid in each category", () => {
    const state = paySinal(fundWallet(confirmed("buffet")), "buffet");
    expect(row(state, "Buffet")).toMatchObject({ paid: 9_600 });
  });
});

describe("what a Marketplace page can do with a supplier", () => {
  const byId = (id: string) => allSuppliers("venue").concat(allSuppliers("bar"), allSuppliers("sound")).find((s) => s.id === id)!;

  it("says why a supplier does not fit, and nothing for one that does", () => {
    expect(fitProblem(byId("venue-amendoeira"))).toBeNull();
    expect(fitProblem(byId("venue-clube-pontal"))).toBe("Booked on 21 April");
    const elsewhere = allSuppliers("venue").find((v) => !v.areas.includes("West Zone"))!;
    expect(fitProblem(elsewhere)).toBe("Does not work in the West Zone");
    const small = allSuppliers("venue").find((v) => v.venue!.capacity < 250 && v.areas.includes("West Zone") && !v.bookedDates.length);
    if (small) expect(fitProblem(small)).toBe("Too small for 250 guests");
  });

  it("says when one Package is too small for the guests", () => {
    const tooSmall = allSuppliers("sound").flatMap((s) => s.packages.map((p) => ({ s, p }))).find(({ s, p }) => !s.bookedDates.length && p.maxGuests !== undefined && p.maxGuests < 250)!;
    expect(fitProblem(tooSmall.s, tooSmall.p)).toBe("Too small for 250 guests");
    expect(fitProblem(tooSmall.s)).toBeNull();
  });

  it("Choose replaces the feature it was opened from, while that one can still be chosen", () => {
    const draft = agentsDraft();
    expect(featureToChange(draft, "dj", "dj-2")).toBe("dj-2");
    // Opened from nothing: the first DJ that can still change.
    expect(featureToChange(draft, "dj")).toBe("dj-1");
    // A requested feature cannot change; the next one can.
    expect(featureToChange(requestFeature(draft, "dj-1"), "dj")).toBe("dj-2");
    expect(featureToChange(requestFeature(draft, "dj-2"), "dj", "dj-2")).toBe("dj-1");
  });

  it("nothing is there to change when every feature in the category is booked or included", () => {
    const draft = agentsDraft();
    expect(featureToChange(draft, "generator")).toBeUndefined();
    expect(featureToChange(draft, "valet")).toBeUndefined();
    expect(featureToChange(requestFeature(draft, "venue"), "venue")).toBeUndefined();
  });

  it("a feature id from another category is ignored", () => {
    expect(featureToChange(agentsDraft(), "dj", "venue")).toBe("dj-1");
  });

  it("any category can add a feature except a second venue, and not once finalised", () => {
    const draft = agentsDraft();
    expect(canAddFeature(draft, "dj")).toBe(true);
    expect(canAddFeature(draft, "valet")).toBe(true);
    expect(canAddFeature(draft, "venue")).toBe(false);
    expect(canAddFeature({ ...draft, finalised: true }, "dj")).toBe(false);
  });
});

describe("finalising (critique F1, release 4b)", () => {
  it("cannot finalise in the Agent's draft", () => {
    expect(canFinalise(agentsDraft())).toBe(false);
  });

  it("cannot finalise before the party, even with every feature Ready", () => {
    expect(isEventReady(allReady())).toBe(true);
    expect(canFinalise(allReady())).toBe(false);
    expect(canFinalise(advanceTo(allReady(), PAYMENT_DATES.partyDay))).toBe(false);
  });

  it("can finalise the day after the party, once every feature is Ready, until finalised", () => {
    const after = advanceTo(allReady(), PAYMENT_DATES.dayAfter);
    expect(canFinalise(after)).toBe(true);
    expect(canFinalise(finalise(after))).toBe(false);
  });
});

describe("signing over the Mandate's spending limit (critique F2, release 4b)", () => {
  const dearerVenue = (state: EventState) => choosePackage(state, "venue", "venue-terraco-lagoa-rental");

  it("is not over the limit in the Agent's draft (R$126.500 of R$130.000)", () => {
    expect(overMandateLimit(agentsDraft())).toBe(0);
  });

  it("says how far signing everything left would go over the limit", () => {
    // Terraço da Lagoa (R$42k) instead of Casa Amendoeira (R$30k): R$138.500.
    expect(overMandateLimit(dearerVenue(agentsDraft()))).toBe(8_500);
  });

  it("the Agent signs via the Mandate within the limit", () => {
    const state = reviewAndSignAll(agentsDraft());
    expect(getFeatures(state).filter((f) => f.contractSigned).every((f) => f.signedVia === "Mandate")).toBe(true);
  });

  it("over the limit, Ana signs every contract of Review and sign all herself", () => {
    const state = reviewAndSignAll(dearerVenue(agentsDraft()));
    const signed = getFeatures(state).filter((f) => f.contractSigned);
    expect(signed).toHaveLength(12);
    expect(signed.every((f) => f.signedVia === "Ana")).toBe(true);
  });

  it("one contract that takes the signed total over the limit is Ana's to sign; those before it the Agent's", () => {
    const draft = dearerVenue(agentsDraft());
    const others = contractsToSign(draft).filter((f) => f.id !== "buffet");
    const state = requestFeature(others.reduce((s, f) => requestFeature(s, f.id), draft), "buffet");
    // R$106.500 without the Buffet, R$138.500 with its R$32.000.
    expect(others.every((f) => getFeature(state, f.id).signedVia === "Mandate")).toBe(true);
    expect(getFeature(state, "buffet").signedVia).toBe("Ana");
    expect(getFeature(draft, "buffet").signedVia).toBe(null);
  });
});

describe("the Guardian's tip, applied in one press (critique F7, release 4b)", () => {
  it("Apply picks the sound supplier's smaller Package, so the tip is Done", () => {
    const state = applyGuardianTip(agentsDraft());
    expect(getFeature(state, "sound").package.name).toBe("Small system");
    expect(guardianTipStatus(state)).toBe("Done");
  });

  it("Apply changes nothing once Sound is requested", () => {
    const requested = requestFeature(agentsDraft(), "sound");
    expect(applyGuardianTip(requested)).toBe(requested);
  });
});

describe("Ana's ratings (critique F11, release 4b)", () => {
  it("none before the event is finalised", () => {
    expect(ratings(allReady())).toEqual([]);
  });

  it("the sound rating speaks of the smaller system only when Ana took it", () => {
    const withTip = applyGuardianTip(agentsDraft());
    const took = ratings(finalise(getFeatures(withTip).map((f) => f.id).reduce(bookFully, withTip)));
    const kept = ratings(finalise(allReady()));
    expect(took.find((r) => r.featureId === "sound")!.comment).toMatch(/nobody missed the bigger system/);
    expect(kept.find((r) => r.featureId === "sound")!.comment).not.toMatch(/smaller|bigger/);
  });
});

describe("Bash's Choice reason (critique F9, release 4b)", () => {
  it("names the Package when its rating is the Package's, not the supplier's", () => {
    const sound = bashsChoice(agentsDraft(), "sound")!;
    expect(sound.reason).toMatch(/^Its Small system is rated 4\.9/);
  });

  it("says plainly Rated where the supplier sells one Package", () => {
    expect(bashsChoice(agentsDraft(), "venue")!.reason).toMatch(/^Rated /);
  });
});

describe("the party moment (release 4b polish)", () => {
  it("is before until party day, night on the day, after from the next day", () => {
    expect(partyMoment(agentsDraft())).toBe("before");
    expect(partyMoment(advanceTo(allReady(), PAYMENT_DATES.partyDay))).toBe("night");
    expect(partyMoment(advanceTo(allReady(), PAYMENT_DATES.dayAfter))).toBe("after");
  });
});

describe("the final payments Finalise sends (critique F1)", () => {
  it("is what is still owed on signed contracts and how many suppliers it goes to", () => {
    const after = advanceTo(allReady(), PAYMENT_DATES.dayAfter);
    const { amount, suppliers } = finalPayments(after);
    expect(amount).toBe(stillToPay(after));
    expect(suppliers).toBe(getFeatures(after).filter((f) => getPayments(after, f.id).some((p) => !p.paid)).length);
    expect(amount).toBeGreaterThan(0);
    expect(finalPayments(finalise(after))).toEqual({ amount: 0, suppliers: 0 });
  });
});
