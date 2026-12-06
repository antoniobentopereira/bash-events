import { describe, expect, it } from "vitest";
import { TAKE_TOUR_STATE, wantsTour } from "./siteEntry";

describe("Take the tour from the Site", () => {
  it("recognises the Site button's request", () => {
    expect(wantsTour(TAKE_TOUR_STATE)).toBe(true);
  });

  it("ignores any other arrival", () => {
    expect(wantsTour(null)).toBe(false);
    expect(wantsTour(undefined)).toBe(false);
    expect(wantsTour({ focus: "wallet" })).toBe(false);
    expect(wantsTour({ takeTour: "yes" })).toBe(false);
  });
});
