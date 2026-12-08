import { describe, expect, it } from "vitest";
import { placeCallout } from "./guide";

// A 1000 x 800 free area and a 300 x 200 callout, 16 px apart from what it sits beside.
const area = { left: 0, top: 0, width: 1000, height: 800 };
const callout = { width: 300, height: 200 };
const GAP = 16;

describe("placeCallout", () => {
  it("sits right of the target when that side is clear", () => {
    const target = { left: 100, top: 100, width: 200, height: 100 };
    expect(placeCallout(target, callout, area, [target], GAP)).toEqual({ left: 316, top: 100 });
  });

  it("takes the step's preferred placement first when it is clear", () => {
    const target = { left: 100, top: 300, width: 200, height: 100 };
    expect(placeCallout(target, callout, area, [target], GAP, ["below"])).toEqual({ left: 100, top: 416 });
  });

  it("skips a preferred placement that covers something to keep clear", () => {
    const target = { left: 100, top: 300, width: 200, height: 100 };
    const named = { left: 0, top: 400, width: 1000, height: 400 };
    expect(placeCallout(target, callout, area, [target, named], GAP, ["below"])).toEqual({ left: 100, top: 84 });
  });

  it("goes to a clear corner when every side of the target covers something", () => {
    // A button above a full-width table: right, below and above all land on the table or off the area.
    const target = { left: 400, top: 120, width: 200, height: 60 };
    const table = { left: 0, top: 200, width: 1000, height: 800 };
    const intro = { left: 0, top: 0, width: 650, height: 110 };
    expect(placeCallout(target, callout, { ...area, height: 1000 }, [target, table, intro], GAP)).toEqual({ left: 700, top: 0 });
  });

  it("centres the callout when there is no target and nothing to keep clear", () => {
    expect(placeCallout(null, callout, area, [], GAP)).toEqual({ left: 350, top: 300 });
  });

  it("moves off what it must keep clear when there is no target", () => {
    const card = { left: 0, top: 0, width: 1000, height: 450 };
    expect(placeCallout(null, callout, area, [card], GAP)).toEqual({ left: 700, top: 600 });
  });
});
