import { describe, expect, it } from "vitest";
import {
  agentsDraft,
  applyGuardianTip,
  chooseSupplier,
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
    const confirmed = confirmFeature(requestFeature(agentsDraft(), "buffet"), "buffet");
    expect(getFeature(confirmed, "buffet").paymentStatus).toBe("Payment due");
    expect(getFeature(paySinal(confirmed, "buffet"), "buffet").paymentStatus).toBe("Up to date");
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

describe("paying a sinal", () => {
  it("makes that feature Ready", () => {
    const confirmed = confirmFeature(requestFeature(agentsDraft(), "buffet"), "buffet");
    const state = paySinal(confirmed, "buffet");
    expect(getFeature(state, "buffet").status).toBe("Ready");
  });

  it("does nothing before the supplier confirms", () => {
    const requested = requestFeature(agentsDraft(), "buffet");
    expect(getFeature(paySinal(requested, "buffet"), "buffet").status).toBe("Awaiting confirmation");
  });
});

function bookFully(state: EventState, id: string): EventState {
  return paySinal(confirmFeature(requestFeature(state, id), id), id);
}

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

describe("choosing a supplier", () => {
  it("choosing Venue B makes Venue B the venue", () => {
    const state = chooseSupplier(agentsDraft(), "venue", "venue-b");
    expect(getFeature(state, "venue").supplier.name).toBe("Venue B");
  });

  it("does nothing once the feature is requested, since its contract is signed", () => {
    const requested = requestFeature(agentsDraft(), "venue");
    const state = chooseSupplier(requested, "venue", "venue-b");
    expect(getFeature(state, "venue").supplier.name).toBe("Venue A");
  });
});

describe("the plan total and the budget gap", () => {
  it("adds up to R$128k in the Agent's draft, R$2k under the R$130k budget", () => {
    const state = agentsDraft();
    expect(planTotal(state)).toBe(128_000);
    expect(budgetGap(state)).toBe(2_000);
  });

  it("follows the chosen venue", () => {
    const state = chooseSupplier(agentsDraft(), "venue", "venue-b");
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

  it("saves R$4k, Sound: Large (R$10k) against Sound: Small (R$6k)", () => {
    expect(guardianTipSaving()).toBe(4_000);
  });

  it("applying the Guardian's tip and picking the smaller sound system lowers the plan total by the price difference and changes no other feature", () => {
    const draft = agentsDraft();
    const state = chooseSupplier(applyGuardianTip(draft), "sound", "sound-small");

    expect(getFeature(state, "sound").supplier.name).toBe("Sound: Small");
    expect(planTotal(state)).toBe(124_000); // R$10k Large → R$6k Small
    expect(budgetGap(state)).toBe(6_000);
    expect(guardianTipStatus(state)).toBe("Done");

    const others = (s: EventState) => getFeatures(s).filter((f) => f.id !== "sound");
    expect(others(state)).toEqual(others(draft));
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
