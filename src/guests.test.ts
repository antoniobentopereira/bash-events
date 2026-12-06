import { describe, expect, it } from "vitest";
import { ACTIVE_EVENT, PARTY_NIGHT } from "./data";
import { GUESTS, filterGuests, rsvpCounts } from "./guests";

describe("the guest list", () => {
  it("has one guest per invitation, each name once", () => {
    expect(GUESTS).toHaveLength(ACTIVE_EVENT.guests);
    expect(new Set(GUESTS.map((g) => g.name)).size).toBe(GUESTS.length);
  });

  it("has enough confirmed guests for everyone who checks in on the night", () => {
    const counts = rsvpCounts(GUESTS);
    expect(counts).toEqual({ Confirmed: 238, Pending: 4, Declined: 8 });
    expect(counts.Confirmed).toBeGreaterThanOrEqual(PARTY_NIGHT.checkedIn);
  });

  it("seats everyone who has not declined, at most 10 to a table", () => {
    const perTable = new Map<number, number>();
    for (const g of GUESTS) {
      expect(g.table === null).toBe(g.rsvp === "Declined");
      if (g.table !== null) perTable.set(g.table, (perTable.get(g.table) ?? 0) + 1);
    }
    expect(Math.max(...perTable.values())).toBeLessThanOrEqual(10);
  });
});

describe("searching and filtering guests", () => {
  it("finds a guest by part of the name, ignoring accents and case", () => {
    const found = filterGuests(GUESTS, "joao", []);
    expect(found.length).toBeGreaterThan(0);
    expect(found.every((g) => g.name.startsWith("João"))).toBe(true);
  });

  it("finds guests by group, every word counting", () => {
    const found = filterGuests(GUESTS, "sofia school", []);
    expect(found).toHaveLength(100);
  });

  it("keeps only the chosen RSVPs, and every RSVP with no filter", () => {
    expect(filterGuests(GUESTS, "", ["Declined"])).toHaveLength(8);
    expect(filterGuests(GUESTS, "", ["Pending", "Declined"])).toHaveLength(12);
    expect(filterGuests(GUESTS, "", [])).toHaveLength(250);
  });

  it("finds nobody for a search that matches no one", () => {
    expect(filterGuests(GUESTS, "zzz", [])).toEqual([]);
  });
});
