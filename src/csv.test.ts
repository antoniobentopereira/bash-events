import { describe, expect, it } from "vitest";
import { toCsv } from "./csv";

describe("toCsv", () => {
  it("puts one row per line and quotes cells with commas or quotes", () => {
    expect(toCsv([["Supplier", "Amount"], ['Banda "Maré", Big band', "9600.00"]])).toBe(
      'Supplier,Amount\r\n"Banda ""Maré"", Big band",9600.00\r\n',
    );
  });
});
