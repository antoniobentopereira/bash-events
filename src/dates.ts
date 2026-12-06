const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2035-04-21", -7 → "2035-04-14". */
export function addDays(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** "2035-03-07" → "Wednesday 7 March 2035". Read as UTC so the visitor's time zone never shifts the day. */
export function formatLongDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return `${WEEKDAYS[date.getUTCDay()]} ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** "2035-03-07" → "7 March 2035": how the contract drawer dates a signature. */
export function formatDayMonthYear(isoDate: string): string {
  return `${formatDayMonth(isoDate)} ${new Date(`${isoDate}T00:00:00Z`).getUTCFullYear()}`;
}

/** "2035-04-21" → "21 April". */
export function formatDayMonth(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
}

/** "2035-03-07" → "7 Mar": how the Agents timeline dates an entry. */
export function formatShortDayMonth(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()].slice(0, 3)}`;
}
