import { downloadBlob } from "./download";

/** Rows as CSV text a spreadsheet app opens: comma separated, CRLF line ends, cells quoted where needed. */
export function toCsv(rows: string[][]): string {
  return rows.map((row) => row.map(cell).join(",")).join("\r\n") + "\r\n";
}

function cell(value: string): string {
  return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

/**
 * Makes the CSV in the browser and downloads it (no server). The byte order mark lets Excel read
 * the accents in supplier names as UTF-8.
 */
export function downloadCsv(filename: string, rows: string[][]): void {
  const blob = new Blob(["﻿", toCsv(rows)], { type: "text/csv;charset=utf-8" });
  downloadBlob(filename, blob);
}
