import { describe, expect, test } from "vitest";
import { agentTimeline } from "./agentTimeline";
import { CONFIRMATION_DATE, OPENING_DATE } from "./data";
import {
  advanceTo,
  agentsDraft,
  allSuppliers,
  choosePackage,
  getFeature,
  planTotal,
  requestFeature,
  reviewAndSignAll,
  venueShortlist,
} from "./event-state/eventState";
import { formatMoney } from "./format";
import { VENUES } from "./marketplace";

const texts = (state = agentsDraft()) => agentTimeline(state).map((e) => e.text);

describe("Agents timeline: what Ana's agent did for the draft", () => {
  test("it searched every venue in the catalogue and says how many fit", () => {
    expect(texts().some((t) => t.includes(`Searched ${VENUES.length} venues`) && t.includes("5 are free"))).toBe(true);
  });

  test("it shortlisted 3 fitting venues, the draft's venue first", () => {
    const shortlist = venueShortlist();
    expect(shortlist).toHaveLength(3);
    expect(shortlist[0].id).toBe(getFeature(agentsDraft(), "venue").supplier.id);
    expect(texts().some((t) => shortlist.every((v) => t.includes(v.name)))).toBe(true);
  });

  test("it counts the suppliers it searched in the draft's other categories", () => {
    const categories = ["buffet", "bar", "dj", "sound", "lighting", "decoration", "cake", "photo-video", "security", "ceremonialist"] as const;
    const searched = categories.reduce((n, c) => n + allSuppliers(c).length, 0);
    expect(texts().some((t) => t.includes(`Searched ${searched} suppliers in ${categories.length} categories`))).toBe(true);
  });

  test("Bash's Choice everywhere except Sound, where it played safe on size", () => {
    expect(texts().some((t) => t.includes("except Sound") && t.includes("Large system"))).toBe(true);
  });

  test("the drafted total is the draft's plan total, under budget", () => {
    expect(texts().some((t) => t.includes(`14 Event features for ${formatMoney(126_500)}`) && t.includes(`${formatMoney(3_500)} under`))).toBe(true);
    expect(planTotal(agentsDraft())).toBe(126_500);
  });

  test("it held no dates and left the venue choice to Ana, on the day the draft opens", () => {
    const entries = agentTimeline(agentsDraft());
    expect(entries.some((e) => e.text.includes("held no dates"))).toBe(true);
    const last = entries[entries.length - 1];
    expect(last.date).toBe(OPENING_DATE);
    expect(last.text).toContain("the choice of venue is yours");
  });

  test("the draft entries stay as they were when Ana changes the plan", () => {
    const changed = choosePackage(agentsDraft(), "sound", "sound-onda-small");
    expect(texts(changed)).toEqual(texts());
  });

  test("the entries are in date order, none after the draft opens", () => {
    const dates = agentTimeline(agentsDraft()).map((e) => e.date);
    expect([...dates].sort()).toEqual(dates);
    expect(dates.every((d) => d <= OPENING_DATE)).toBe(true);
  });
});

describe("Agents timeline: contracts signed via the Mandate", () => {
  test("nothing signed, no signed entry", () => {
    expect(agentTimeline(agentsDraft()).some((e) => e.step === "signed")).toBe(false);
  });

  test("Review and sign all adds one entry with the count and the total", () => {
    const entries = agentTimeline(reviewAndSignAll(agentsDraft()));
    const signed = entries.filter((e) => e.step === "signed");
    expect(signed).toHaveLength(1);
    expect(signed[0].date).toBe(OPENING_DATE);
    expect(signed[0].text).toBe(`Signed 12 Standard contracts for you via the Mandate, ${formatMoney(126_500)} in all, once you approved them.`);
  });

  test("contracts signed on different days get one entry per day, in order", () => {
    let state = requestFeature(agentsDraft(), "venue");
    state = advanceTo(state, CONFIRMATION_DATE);
    state = requestFeature(state, "buffet");
    const signed = agentTimeline(state).filter((e) => e.step === "signed");
    expect(signed.map((e) => e.date)).toEqual([OPENING_DATE, CONFIRMATION_DATE]);
    expect(signed[0].text).toMatch(/^Signed 1 Standard contract for you/);
  });

  test("over the Mandate's limit, Ana signed herself: the entry says so, and is not the Agent's", () => {
    const draft = choosePackage(agentsDraft(), "venue", "venue-terraco-lagoa-rental");
    const signed = agentTimeline(reviewAndSignAll(draft)).filter((e) => e.step === "signed" || e.step === "you-signed");
    expect(signed).toHaveLength(1);
    expect(signed[0].step).toBe("you-signed");
    expect(signed[0].text).toBe(
      `You signed 12 Standard contracts yourself, ${formatMoney(138_500)} in all: over the Mandate's ${formatMoney(130_000)} limit, so they needed you.`,
    );
  });
});
