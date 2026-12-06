import { downloadBlob } from "./download";
import type { Guest, Rsvp } from "./guests";

/** The guest list as a document: what both the PDF and the Word file print. */
export type GuestDocument = {
  title: string;
  /** When and where, then how many guests and which search and filters made the list. */
  subtitle: string;
  head: string[];
  rows: string[][];
  /** The file name without its extension. */
  filename: string;
};

/**
 * The guests on screen as a document. `total` is the whole list's size, so a filtered export says
 * "8 of 250 guests"; the search and the RSVP filters are named so the file explains itself.
 */
export function guestDocument(
  guests: Guest[],
  { total, query, rsvps, eventName, when }: { total: number; query: string; rsvps: readonly Rsvp[]; eventName: string; when: string },
): GuestDocument {
  const filters = [
    rsvps.length > 0 ? rsvps.join(" or ") : "",
    query.trim() ? `matching "${query.trim()}"` : "",
  ].filter(Boolean);
  const count = guests.length === total ? `${total} guests` : `${guests.length} of ${total} guests`;
  return {
    title: `${eventName}: guest list`,
    subtitle: [when, filters.length > 0 ? `${count}, ${filters.join(", ")}` : count].join(" · "),
    head: ["Name", "Group", "RSVP", "Table"],
    rows: guests.map((g) => [g.name, g.group, g.rsvp, g.table === null ? "–" : String(g.table)]),
    filename: "sofia-15-anos-guest-list",
  };
}

// Night blue and the greys of DESIGN.md, as RGB for the PDF and hex for Word.
const NIGHT_BLUE: [number, number, number] = [14, 22, 50];
const GREY_700: [number, number, number] = [55, 61, 81];
const GREY_100: [number, number, number] = [226, 227, 231];

/** An A4 PDF: title, subtitle, then the table, its header repeated on every page, page numbers below. */
export async function downloadGuestPdf(doc: GuestDocument): Promise<void> {
  // Loaded only when Ana exports, so the Platform itself stays light.
  const [{ jsPDF }, { autoTable }] = await Promise.all([import("jspdf"), import("jspdf-autotable")]);
  const pdf = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 48;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.setTextColor(...NIGHT_BLUE);
  pdf.text(doc.title, margin, margin + 10);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(...GREY_700);
  pdf.text(doc.subtitle, margin, margin + 30, { maxWidth: pdf.internal.pageSize.getWidth() - 2 * margin });

  autoTable(pdf, {
    head: [doc.head],
    body: doc.rows,
    startY: margin + 50,
    margin: { left: margin, right: margin, bottom: margin },
    theme: "plain",
    styles: { font: "helvetica", fontSize: 9.5, textColor: NIGHT_BLUE, cellPadding: { top: 5, bottom: 5, left: 6, right: 6 } },
    headStyles: { fontStyle: "bold", textColor: GREY_700, lineWidth: { bottom: 0.75 }, lineColor: NIGHT_BLUE },
    bodyStyles: { lineWidth: { bottom: 0.5 }, lineColor: GREY_100 },
    columnStyles: { 0: { fontStyle: "bold" }, 3: { halign: "right" } },
    didParseCell: (data) => {
      if (data.section === "head" && data.column.index === 3) data.cell.styles.halign = "right";
    },
    didDrawPage: () => {
      const page = pdf.getCurrentPageInfo().pageNumber;
      pdf.setFontSize(8.5);
      pdf.setTextColor(...GREY_700);
      pdf.text(`Bash · page ${page}`, margin, pdf.internal.pageSize.getHeight() - 24);
    },
  });

  downloadBlob(`${doc.filename}.pdf`, pdf.output("blob"));
}

/** A Word file (.docx): title, subtitle, then the table, its header row repeated on every page. */
export async function downloadGuestDocx(doc: GuestDocument): Promise<void> {
  const { AlignmentType, BorderStyle, Document, HeadingLevel, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } =
    await import("docx");
  const ink = "0E1632";
  const muted = "373D51";
  const widths = [40, 30, 18, 12]; // percent of the page width, per column
  const line = (color: string, size: number) => ({ style: BorderStyle.SINGLE, color, size });
  const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };

  const cell = (text: string, column: number, header: boolean) =>
    new TableCell({
      width: { size: widths[column], type: WidthType.PERCENTAGE },
      margins: { top: 60, bottom: 60, left: 80, right: 80 },
      borders: { top: none, left: none, right: none, bottom: header ? line(ink, 8) : line("E2E3E7", 4) },
      children: [
        new Paragraph({
          alignment: column === 3 ? AlignmentType.RIGHT : AlignmentType.LEFT,
          children: [new TextRun({ text, bold: header || column === 0, color: header ? muted : ink, size: 19 })],
        }),
      ],
    });

  const file = new Document({
    styles: { default: { document: { run: { font: "Calibri" } } } },
    sections: [
      {
        children: [
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun({ text: doc.title, bold: true, color: ink, size: 36 })],
          }),
          new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: doc.subtitle, color: muted, size: 20 })] }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({ tableHeader: true, children: doc.head.map((text, i) => cell(text, i, true)) }),
              ...doc.rows.map((row) => new TableRow({ cantSplit: true, children: row.map((text, i) => cell(text, i, false)) })),
            ],
          }),
        ],
      },
    ],
  });

  downloadBlob(`${doc.filename}.docx`, await Packer.toBlob(file));
}
