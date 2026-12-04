import { describe, expect, it } from "vitest";
import { formatLongDate } from "./dates";

describe("formatLongDate", () => {
  it("writes the Tour's opening day in full", () => {
    expect(formatLongDate("2035-03-07")).toBe("Wednesday 7 March 2035");
  });

  it("writes the party day in full", () => {
    expect(formatLongDate("2035-04-21")).toBe("Saturday 21 April 2035");
  });
});
