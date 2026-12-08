import { useDeferredValue, useEffect, useId, useRef, useState } from "react";
import {
  ChevronDown,
  Download,
  FileText,
  FileType,
  Headset,
  Hourglass,
  Info,
  MessageCircle,
  QrCode,
  Search,
  ShieldCheck,
  Siren,
  UserCheck,
  UserX,
  X,
  type LucideIcon,
} from "lucide-react";
import { ACTIVE_EVENT, GUARDIAN, PARTY_NIGHT, RUN_SHEET, type AlertStep } from "../data";
import { formatLongDate } from "../dates";
import { getFeature, partyMoment, type PartyMoment } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { downloadGuestDocx, downloadGuestPdf, guestDocument } from "../guestExport";
import { GUESTS, RSVPS, filterGuests, rsvpCounts, type Guest, type Rsvp } from "../guests";
import { announce } from "../ui/Announcer";
import { BackLink } from "../ui/BackLink";
import { TableScroll } from "../ui/TableScroll";

/** Check-in counts against the guests who said yes, not everyone invited (critique F28). */
const CONFIRMED = rsvpCounts(GUESTS).Confirmed;

/** Where the event is, for this screen: the copy never says "tonight" before or after the night (F24). */
type Moment = PartyMoment;

/**
 * Guests and run sheet (ticket 31). Static data, not event state, except the chosen suppliers' names.
 * Before the party the guest list leads and the run sheet is the plan; on the party night the Live card
 * leads (check-in, the ice alert as a timeline) and the run sheet shows "now"; after it, the same in
 * the past tense.
 */
export default function GuestsAndRunSheet() {
  const state = useEventState();
  const moment: Moment = partyMoment(state);
  const venue = getFeature(state, "venue").supplier.name;
  const bar = getFeature(state, "bar").supplier.name;

  const when =
    moment === "night"
      ? `Tonight, ${ACTIVE_EVENT.startTime} to ${ACTIVE_EVENT.endTime} at ${venue}`
      : `${formatLongDate(ACTIVE_EVENT.date)}, ${ACTIVE_EVENT.startTime} to ${ACTIVE_EVENT.endTime} at ${venue}`;
  const who =
    moment === "after"
      ? `${PARTY_NIGHT.checkedIn} of ${CONFIRMED} confirmed guests came`
      : `${ACTIVE_EVENT.guests} guests invited`;

  return (
    <>
      <BackLink />
      <h1>Guests and run sheet</h1>
      <p className="page-intro">
        {when} · {who}
      </p>

      {moment === "before" ? (
        <>
          <GuestList venue={venue} />
          <RunSheet moment={moment} />
        </>
      ) : (
        <>
          <TheNight moment={moment} bar={bar} />
          <RunSheet moment={moment} />
          <GuestList venue={venue} />
        </>
      )}
    </>
  );
}

/** How each step of the alert looks: red when it comes in, teal once solved, mist in between. */
const ALERT_STEPS: Record<AlertStep, { Icon: LucideIcon; tone: "red" | "mist" | "teal" }> = {
  Reported: { Icon: Siren, tone: "red" },
  "Ops centre acts": { Icon: Headset, tone: "mist" },
  Solved: { Icon: ShieldCheck, tone: "teal" },
  "You're told": { Icon: MessageCircle, tone: "mist" },
};

/** The party night card: check-in progress, the ice alert as a timeline and who is on duty. */
function TheNight({ moment, bar }: { moment: "night" | "after"; bar: string }) {
  const live = moment === "night";
  const solved = PARTY_NIGHT.alert.find((a) => a.step === "Solved");
  return (
    <section aria-labelledby="night-heading">
      <h2 id="night-heading" className="section-heading">
        {live ? "Live" : "The night"}
      </h2>
      <div className="card-party live-card">
        <div className="checkin">
          <span className="stat-label checkin-label">
            <QrCode size={14} aria-hidden="true" />
            QR check-in
          </span>
          <span className="checkin-count">
            <span className="numbers">{PARTY_NIGHT.checkedIn}</span>
            <span className="checkin-total">
              of <span className="numbers">{CONFIRMED}</span> confirmed guests {live ? "checked in" : "came"}
            </span>
          </span>
          <span className="checkin-bar" aria-hidden="true">
            <span style={{ width: `${(PARTY_NIGHT.checkedIn / CONFIRMED) * 100}%` }} />
          </span>
        </div>

        <div className="live-alert">
          <h3 className="live-alert-head">
            <span className="alert-label">
              <Siren size={14} aria-hidden="true" />
              Alert
            </span>
            <span>Ice at the bar</span>
            {solved && (
              <span className="badge badge-mist live-alert-status">
                <ShieldCheck size={14} aria-hidden="true" />
                Solved at <span className="numbers">{solved.time}</span>
              </span>
            )}
          </h3>
          <ol className="alert-timeline">
            {PARTY_NIGHT.alert.map((entry) => {
              const { Icon, tone } = ALERT_STEPS[entry.step];
              return (
                <li key={entry.step}>
                  <span className="numbers alert-time">{entry.time}</span>
                  <span className={`alert-dot alert-dot-${tone}`} aria-hidden="true">
                    <Icon size={14} />
                  </span>
                  <span className="alert-text">
                    <strong>{entry.step}</strong> {entry.text.replaceAll("{bar}", bar)}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="live-ops">
          <Headset size={16} aria-hidden="true" />
          <span>
            {live
              ? `Bash's Ops centre is on duty with ${GUARDIAN.name}, your Guardian, until the party ends at ${ACTIVE_EVENT.endTime}.`
              : `Bash's Ops centre was on duty with ${GUARDIAN.name}, your Guardian, all night.`}
          </span>
        </p>
      </div>
    </section>
  );
}

/** Minutes into the party night, so that 00:00 to 03:00 come after 23:00. */
function nightMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return (h < 12 ? h + 24 : h) * 60 + m;
}

/** The run sheet: the plan before the party, "now" on the night, every line done after it. */
function RunSheet({ moment }: { moment: Moment }) {
  const state = useEventState();
  const now = nightMinutes(PARTY_NIGHT.now);
  const isDone = (time: string) => moment === "after" || (moment === "night" && nightMinutes(time) <= now);
  // The "now" marker goes after the last line that has started.
  const nowAfter = moment === "night" ? RUN_SHEET.filter((line) => nightMinutes(line.time) <= now).length : -1;

  return (
    <section aria-labelledby="run-sheet-heading">
      <h2 id="run-sheet-heading" className="section-heading">
        Run sheet
      </h2>
      {moment === "before" && (
        <p className="notice">
          <Info size={16} aria-hidden="true" />
          The plan for the night. On the party night, check-in, live alerts and a "now" marker show here.
        </p>
      )}
      <TableScroll label="Run sheet">
        <table className="data-table run-sheet">
          <caption className="visually-hidden">
            Run sheet{moment === "night" ? `, now ${PARTY_NIGHT.now}` : ""}
          </caption>
          <thead>
            <tr>
              <th scope="col">Time</th>
              <th scope="col">What happens</th>
              <th scope="col">Who</th>
            </tr>
          </thead>
          <tbody>
            {RUN_SHEET.map((line, i) => {
              const feature = getFeature(state, line.featureId);
              const done = isDone(line.time);
              return [
                i === nowAfter && <NowRow key="now" />,
                <tr key={line.time} className={done ? "run-done" : undefined}>
                  <td className="numbers run-time">{line.time}</td>
                  <td className="strong">
                    {line.text}
                    {done && <span className="visually-hidden">, done</span>}
                  </td>
                  <td>
                    {feature.name}: {feature.supplier.name}
                  </td>
                </tr>,
              ];
            })}
            {nowAfter === RUN_SHEET.length && <NowRow />}
          </tbody>
        </table>
      </TableScroll>
    </section>
  );
}

function NowRow() {
  return (
    <tr className="run-now">
      <td colSpan={3}>
        <span className="now-pill">
          Now <span className="numbers">{PARTY_NIGHT.now}</span>
        </span>
      </td>
    </tr>
  );
}

const RSVP_BADGES: Record<Rsvp, { tone: string; Icon: LucideIcon }> = {
  Confirmed: { tone: "teal", Icon: UserCheck },
  Pending: { tone: "yellow", Icon: Hourglass },
  Declined: { tone: "outline", Icon: UserX },
};

const COUNTS = rsvpCounts(GUESTS);

function PillLabel({ rsvp }: { rsvp: Rsvp }) {
  return (
    <>
      {rsvp} <span className="numbers">{COUNTS[rsvp]}</span>
    </>
  );
}

/** The guest list: search, RSVP filter pills (each removed with its X) and the table, all 250 rows. */
function GuestList({ venue }: { venue: string }) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Rsvp[]>([]);
  const deferredQuery = useDeferredValue(query);
  const shown = filterGuests(GUESTS, deferredQuery, filters);
  // The list scrolls in a frame with a fade at its foot while there is more below, or grows with the page once
  // "Show all" is pressed (ticket 65 F11).
  const [showAll, setShowAll] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const checkEnd = () => {
    const el = frame.current;
    if (el) setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 2);
  };
  useEffect(checkEnd, [shown.length, showAll]);
  const capped = !showAll && shown.length > GUESTS_IN_FRAME;
  // Focus follows a pill as it turns from a choice into a filter (onto its X) and back.
  const pillRefs = useRef(new Map<string, HTMLButtonElement | null>());
  const focusNext = useRef<string | null>(null);

  const setRef = (key: string) => (el: HTMLButtonElement | null) => {
    pillRefs.current.set(key, el);
    if (el && focusNext.current === key) {
      focusNext.current = null;
      el.focus();
    }
  };
  const add = (rsvp: Rsvp) => {
    focusNext.current = `remove-${rsvp}`;
    setFilters((f) => RSVPS.filter((r) => r === rsvp || f.includes(r)));
  };
  const remove = (rsvp: Rsvp) => {
    focusNext.current = `add-${rsvp}`;
    setFilters((f) => f.filter((r) => r !== rsvp));
  };

  const filtered = query.trim() !== "" || filters.length > 0;

  return (
    <section aria-labelledby="guests-heading">
      <h2 id="guests-heading" className="section-heading">
        Guests
      </h2>
      <div className="guest-toolbar">
        <label className="search-input">
          <Search size={16} aria-hidden="true" />
          <span className="visually-hidden">Search guests by name or group</span>
          <input type="search" value={query} placeholder="Search guests" onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div className="filter-pills" role="group" aria-label="Filter by RSVP">
          {RSVPS.map((rsvp) =>
            filters.includes(rsvp) ? (
              <span key={rsvp} className="filter-pill">
                <PillLabel rsvp={rsvp} />
                <button
                  type="button"
                  ref={setRef(`remove-${rsvp}`)}
                  className="filter-pill-remove"
                  aria-label={`Remove filter: ${rsvp}`}
                  onClick={() => remove(rsvp)}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </span>
            ) : (
              <button
                key={rsvp}
                type="button"
                ref={setRef(`add-${rsvp}`)}
                className="filter-choice"
                aria-label={`${rsvp} ${COUNTS[rsvp]} guests, show only`}
                onClick={() => add(rsvp)}
              >
                <PillLabel rsvp={rsvp} />
              </button>
            ),
          )}
        </div>
        <ExportMenu guests={shown} query={deferredQuery} rsvps={filters} venue={venue} />
      </div>
      <CountAnnouncer text={filtered ? `Showing ${shown.length} of ${GUESTS.length} guests` : `${GUESTS.length} guests`} />
      <p className="guest-count">
        {filtered ? (
          <>
            Showing <span className="numbers">{shown.length}</span> of{" "}
            <span className="numbers">{GUESTS.length}</span> guests
          </>
        ) : (
          <>
            <span className="numbers">{GUESTS.length}</span> guests
          </>
        )}
      </p>

      <div
        ref={frame}
        className={["guest-scroll", showAll && "guest-scroll-all", capped && !atEnd && "guest-scroll-more"].filter(Boolean).join(" ")}
        tabIndex={showAll ? undefined : 0}
        role="region"
        aria-label="Guest list"
        onScroll={checkEnd}
      >
        <table className="data-table guest-table">
          <caption className="visually-hidden">Guests, with their RSVP and table</caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Group</th>
              <th scope="col">RSVP</th>
              <th scope="col" className="number">
                Table
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((guest) => {
              const { tone, Icon } = RSVP_BADGES[guest.rsvp];
              return (
                <tr key={guest.id}>
                  <td className="strong">{guest.name}</td>
                  <td>{guest.group}</td>
                  <td>
                    <span className={`badge badge-${tone}`}>
                      <Icon size={14} aria-hidden="true" />
                      {guest.rsvp}
                    </span>
                  </td>
                  <td className="number numbers">
                    {guest.table ?? (
                      <>
                        <span aria-hidden="true">–</span>
                        <span className="visually-hidden">no table</span>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
            {shown.length === 0 && (
              <tr>
                <td colSpan={4} className="guest-empty">
                  No guests match{query.trim() ? ` "${query.trim()}"` : ""}
                  {filters.length > 0 ? ` among ${filters.join(" and ")}` : ""}.{" "}
                  <button
                    type="button"
                    className="btn-small"
                    onClick={() => {
                      setQuery("");
                      setFilters([]);
                    }}
                  >
                    Clear search and filters
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {shown.length > GUESTS_IN_FRAME && (
        <button type="button" className="btn-small guest-show-all" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
          <ChevronDown size={14} aria-hidden="true" className={showAll ? "chevron-open" : undefined} />
          {showAll ? (
            "Show fewer"
          ) : (
            <span>
              Show all <span className="numbers">{shown.length}</span> guests
            </span>
          )}
        </button>
      )}
    </section>
  );
}

/** About as many rows as the guest frame shows before it scrolls. */
const GUESTS_IN_FRAME = 11;

const FORMATS = [
  { id: "pdf", label: "PDF", note: ".pdf, to print or send", Icon: FileText, download: downloadGuestPdf },
  { id: "docx", label: "Word", note: ".docx, to edit", Icon: FileType, download: downloadGuestDocx },
] as const;

/**
 * "Export list": a small ghost pill that opens a menu of two file types. It exports the guests on
 * screen (search and filters applied), made in the browser; Escape or a press outside closes it.
 */
function ExportMenu({ guests, query, rsvps, venue }: { guests: Guest[]; query: string; rsvps: Rsvp[]; venue: string }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  // Focus goes back to the button once it is enabled again (a disabled button cannot take it).
  const refocus = useRef(false);
  useEffect(() => {
    if (!busy && refocus.current) {
      refocus.current = false;
      button.current?.focus();
    }
  }, [busy]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapper.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  async function exportAs(format: (typeof FORMATS)[number]) {
    setBusy(true);
    const doc = guestDocument(guests, {
      total: GUESTS.length,
      query,
      rsvps,
      eventName: ACTIVE_EVENT.name,
      when: `${formatLongDate(ACTIVE_EVENT.date)} at ${venue}`,
    });
    try {
      await format.download(doc);
      announce(`Downloaded the guest list as ${format.label}: ${guests.length} guests.`);
    } catch {
      announce(`The ${format.label} file could not be made. Try again.`);
    } finally {
      refocus.current = true;
      setBusy(false);
      setOpen(false);
    }
  }

  return (
    <div
      className="export-menu"
      ref={wrapper}
      // Tabbing out of the menu closes it, so it never stays open over the table (audit N3).
      onBlur={(event) => {
        if (open && !wrapper.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        ref={button}
        className="btn-small"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        disabled={guests.length === 0 || busy}
        onClick={() => setOpen(!open)}
      >
        <Download size={14} aria-hidden="true" />
        {busy ? "Exporting…" : "Export list"}
        <ChevronDown size={14} aria-hidden="true" className="export-chevron" />
      </button>
      {open && (
        <ul id={menuId} className="export-options" aria-label="Export the list as">
          {FORMATS.map((format) => (
            <li key={format.id}>
              <button type="button" className="export-option" disabled={busy} onClick={() => exportAs(format)}>
                <format.Icon size={16} aria-hidden="true" />
                <span>
                  <span className="export-option-label">{format.label}</span>
                  <span className="export-option-note">{format.note}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Says the guest count once typing pauses, not on every keystroke (audit N3): a hidden live region
 * fed a moment after the count settles. Silent on the first render.
 */
function CountAnnouncer({ text }: { text: string }) {
  const [said, setSaid] = useState("");
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const timer = window.setTimeout(() => setSaid(text), 700);
    return () => window.clearTimeout(timer);
  }, [text]);
  return (
    <p className="visually-hidden" aria-live="polite">
      {said}
    </p>
  );
}
