import { describe, expect, it } from "vitest";
import { parseBlocks, parseInline } from "./memoMarkdown";
import { MEMO } from "./memoContent";

describe("parseInline", () => {
  it("splits bold and italic runs", () => {
    expect(parseInline("A **bold** and *quiet* word.")).toEqual([
      { text: "A " },
      { text: "bold", bold: true },
      { text: " and " },
      { text: "quiet", italic: true },
      { text: " word." },
    ]);
  });

  it("keeps a lone asterisk as text", () => {
    expect(parseInline("2 * 3")).toEqual([{ text: "2 * 3" }]);
  });
});

describe("parseBlocks", () => {
  it("reads headings, paragraphs, lists, tables, visuals and notes", () => {
    const md = [
      "## 2. The market",
      "",
      "**Our claim.** Big.",
      "Still the same paragraph.",
      "",
      "- **One.** First",
      "- Two",
      "",
      "1. Alpha",
      "2. Beta",
      "",
      "| Layer | Size |",
      "| --- | --- |",
      "| World | **Large** |",
      "",
      "> **Visual 1: market sizing.** *Placed after the table.* See \"Visual notes\".",
      "",
      "*A note for the build.*",
      "",
      "---",
      "",
      "### Sub",
    ].join("\n");

    expect(parseBlocks(md)).toEqual([
      { kind: "heading", level: 2, text: "2. The market" },
      { kind: "paragraph", runs: [{ text: "Our claim.", bold: true }, { text: " Big. Still the same paragraph." }] },
      {
        kind: "list",
        ordered: false,
        items: [[{ text: "One.", bold: true }, { text: " First" }], [{ text: "Two" }]],
      },
      { kind: "list", ordered: true, items: [[{ text: "Alpha" }], [{ text: "Beta" }]] },
      {
        kind: "table",
        head: [[{ text: "Layer" }], [{ text: "Size" }]],
        rows: [[[{ text: "World" }], [{ text: "Large", bold: true }]]],
      },
      { kind: "visual", number: 1, title: "market sizing" },
      { kind: "note", text: "A note for the build." },
      { kind: "rule" },
      { kind: "heading", level: 3, text: "Sub" },
    ]);
  });
});

describe("MEMO, from docs/founding-memo.md", () => {
  it("reads the cover", () => {
    expect(MEMO.cover.title).toBe("The place where agents and people make events real.");
    expect(MEMO.cover.placeAndDate).toBe("Rio de Janeiro · January 2027");
    expect(MEMO.cover.fiction).toMatch(/^Bash is a fictional company imagined for 2035/);
    expect(MEMO.cover.tagline).toMatch(/^Why every event/);
    expect(MEMO.cover.readingTime).toMatch(/25-minute/);
  });

  it("reads the published note and the summary", () => {
    expect(MEMO.publishedNote.length).toBeGreaterThan(0);
    expect(MEMO.summary.map((block) => block.lead)).toEqual([
      "The problem.",
      "What is changing.",
      "What we are building.",
      "Why it wins.",
      "The plan.",
    ]);
    expect(MEMO.oneLine.lead).toBe("In one line.");
    expect(MEMO.cover.buttons).toEqual(["Read the summary", "Download PDF"]);
  });

  it("reads the sixteen numbered sections, with no build notes left", () => {
    expect(MEMO.sections).toHaveLength(16);
    expect(MEMO.sections[0]).toMatchObject({ number: "1", title: "The problem: events still run on trust", id: "memo-the-problem-events-still-run-on-trust" });
    const kinds = MEMO.sections.flatMap((section) => section.blocks.map((block) => block.kind));
    expect(kinds).not.toContain("note");
    expect(kinds).not.toContain("rule");
    // Every section opens with its claim but the closing one, 16.
    for (const section of MEMO.sections.slice(0, 15)) expect(section.blocks[0].kind).toBe("claim");
    expect(MEMO.sections.flatMap((s) => s.blocks).filter((b) => b.kind === "visual")).toHaveLength(5);
  });

  it("keeps the founders' sign-off as a signature", () => {
    const last = MEMO.sections[15].blocks.at(-1);
    expect(last).toEqual({ kind: "signature", text: "The founders of Bash, Rio de Janeiro, January 2027" });
  });

  it("links every source", () => {
    expect(MEMO.sources.list).toHaveLength(29);
    for (const source of MEMO.sources.list) for (const link of source.links) expect(link.url).toMatch(/^https?:\/\//);
    expect(MEMO.sources.list[28].links.map((link) => link.text)).toEqual([
      "Brazil, Lei 13.709/2018 (LGPD)",
      "Lei 12.865/2013 (payment arrangements and institutions)",
      "Lei 12.933/2013 (meia-entrada)",
      "PL 2338/2023 (the AI bill)",
    ]);
  });

  it("reads Bash in 2035, with its lead and sign-off, and stops before the build notes", () => {
    expect(MEMO.bash2035.lead[0].text).toMatch(/^ Eight years later/);
    expect(MEMO.bash2035.blocks.at(-1)).toEqual({ kind: "signature", text: "Bash, Rio de Janeiro, 2035" });
    const headings = MEMO.bash2035.blocks.filter((b) => b.kind === "heading").map((b) => (b.kind === "heading" ? b.text : ""));
    expect(headings).toContain("Where Bash stands");
    expect(headings).not.toContain("Visual notes");
  });
});
