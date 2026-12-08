/*
 * A small markdown reader for the Founding memo (ticket 68). It reads only what docs/founding-memo.md uses:
 * `##` and `###` headings, paragraphs, `-` and `1.` lists, tables, `---` rules, **bold** and *italic*, the
 * `> **Visual N: name.**` markers where the five visuals go, and whole-italic paragraphs, which are notes for the
 * build. Anything else reads as a paragraph.
 */

/** A run of text with its emphasis. */
export type Run = { text: string; bold?: true; italic?: true };

export type Block =
  | { kind: "heading"; level: 2 | 3; text: string }
  | { kind: "paragraph"; runs: Run[] }
  | { kind: "list"; ordered: boolean; items: Run[][] }
  | { kind: "table"; head: Run[][]; rows: Run[][][] }
  | { kind: "visual"; number: number; title: string }
  /** A whole-italic paragraph: a note for the build, not for the page. */
  | { kind: "note"; text: string }
  | { kind: "rule" };

/** The runs' text without emphasis. */
export const plainText = (runs: Run[]) => runs.map((run) => run.text).join("");

/** Splits a line into runs: `**bold**` and `*italic*`; an asterisk with no partner stays text. */
export function parseInline(text: string): Run[] {
  const runs: Run[] = [];
  const pattern = /\*\*(.+?)\*\*|\*(\S(?:.*?\S)?)\*/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const at = match.index ?? 0;
    if (at > last) runs.push({ text: text.slice(last, at) });
    runs.push(match[1] !== undefined ? { text: match[1], bold: true } : { text: match[2], italic: true });
    last = at + match[0].length;
  }
  if (last < text.length) runs.push({ text: text.slice(last) });
  return runs;
}

const LIST_ITEM = /^(-|\d+\.)\s+(.*)$/;
const VISUAL = /^>\s*\*\*Visual (\d+): (.+?)\.\*\*/;
const NOTE = /^\*([^*].*[^*])\*$/;

/** The cells of a table row `| a | b |`. */
const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => parseInline(cell.trim()));

/** Reads markdown into blocks. Lines that follow a paragraph's line join it, as in markdown. */
export function parseBlocks(markdown: string): Block[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (line === "") {
      i++;
      continue;
    }

    const heading = /^(#{2,3})\s+(.*)$/.exec(line);
    if (heading) {
      blocks.push({ kind: "heading", level: heading[1].length as 2 | 3, text: heading[2] });
      i++;
      continue;
    }

    if (line === "---") {
      blocks.push({ kind: "rule" });
      i++;
      continue;
    }

    const visual = VISUAL.exec(line);
    if (visual) {
      blocks.push({ kind: "visual", number: Number(visual[1]), title: visual[2] });
      i++;
      continue;
    }

    if (line.startsWith("|")) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++].trim());
      const [head, , ...body] = rows; // the second row is the `| --- |` divider
      blocks.push({ kind: "table", head: cells(head), rows: body.map(cells) });
      continue;
    }

    const item = LIST_ITEM.exec(line);
    if (item) {
      const ordered = item[1] !== "-";
      const items: Run[][] = [];
      let next: RegExpExecArray | null;
      while (i < lines.length && (next = LIST_ITEM.exec(lines[i].trim())) && (next[1] !== "-") === ordered) {
        items.push(parseInline(next[2]));
        i++;
      }
      blocks.push({ kind: "list", ordered, items });
      continue;
    }

    // A paragraph: this line and the plain lines right after it.
    const parts = [line];
    i++;
    while (i < lines.length) {
      const more = lines[i].trim();
      if (more === "" || /^(#{2,3}\s|---$|\||>|-\s|\d+\.\s)/.test(more)) break;
      parts.push(more);
      i++;
    }
    const text = parts.join(" ");
    const note = NOTE.exec(text);
    blocks.push(note && !note[1].includes("*") ? { kind: "note", text: note[1] } : { kind: "paragraph", runs: parseInline(text) });
  }
  return blocks;
}
