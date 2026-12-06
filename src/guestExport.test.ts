import { describe, expect, it } from "vitest";
import { guestDocument } from "./guestExport";
import { GUESTS, filterGuests } from "./guests";

const event = { eventName: "Sofia's festa de 15 anos", when: "Saturday 21 April 2035 at Casa Amendoeira" };

describe("the exported guest list", () => {
  it("has one row per guest on screen, in the columns of the table", () => {
    const doc = guestDocument(GUESTS, { ...event, total: 250, query: "", rsvps: [] });
    expect(doc.head).toEqual(["Name", "Group", "RSVP", "Table"]);
    expect(doc.rows).toHaveLength(250);
    expect(doc.subtitle).toBe("Saturday 21 April 2035 at Casa Amendoeira · 250 guests");
  });

  it("says how the list was filtered", () => {
    const shown = filterGuests(GUESTS, "silva", ["Confirmed", "Declined"]);
    const doc = guestDocument(shown, { ...event, total: 250, query: " silva ", rsvps: ["Confirmed", "Declined"] });
    expect(doc.rows).toHaveLength(shown.length);
    expect(doc.subtitle).toContain(`${shown.length} of 250 guests, Confirmed or Declined, matching "silva"`);
  });

  it("gives a guest who declined a dash for a table", () => {
    const declined = filterGuests(GUESTS, "", ["Declined"]);
    const doc = guestDocument(declined, { ...event, total: 250, query: "", rsvps: ["Declined"] });
    expect(doc.rows.every((row) => row[2] === "Declined" && row[3] === "–")).toBe(true);
  });
});
