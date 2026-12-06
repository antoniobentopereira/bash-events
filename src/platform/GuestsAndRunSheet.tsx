import { useDeferredValue, useRef, useState } from "react";
import {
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
import { PAYMENT_DATES, getFeature, getToday, isFinalised } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { GUESTS, RSVPS, filterGuests, rsvpCounts, type Rsvp } from "../guests";
import { BackLink } from "../ui/BackLink";

/** Where the event is, for this screen: the copy never says "tonight" before or after the night (F24). */
type Moment = "before" | "night" | "after";

/**
 * Guests and run sheet (ticket 31). Static data, not event state, except the chosen suppliers' names.
 * Before the party the guest list leads and the run sheet is the plan; on the party night the Live card
 * leads (check-in, the ice alert as a timeline) and the run sheet shows "now"; after it, the same in
 * the past tense.
 */
export default function GuestsAndRunSheet() {
  const state = useEventState();
  const today = getToday(state);
  const moment: Moment =
    isFinalised(state) || today > PAYMENT_DATES.partyDay ? "after" : today === PAYMENT_DATES.partyDay ? "night" : "before";
  const venue = getFeature(state, "venue").supplier.name;
  const bar = getFeature(state, "bar").supplier.name;

  const when =
    moment === "night"
      ? `Tonight, ${ACTIVE_EVENT.startTime} to ${ACTIVE_EVENT.endTime} at ${venue}`
      : `${formatLongDate(ACTIVE_EVENT.date)}, ${ACTIVE_EVENT.startTime} to ${ACTIVE_EVENT.endTime} at ${venue}`;
  const who =
    moment === "after"
      ? `${PARTY_NIGHT.checkedIn} of ${ACTIVE_EVENT.guests} guests came`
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
          <GuestList />
          <RunSheet moment={moment} />
        </>
      ) : (
        <>
          <TheNight moment={moment} bar={bar} />
          <RunSheet moment={moment} />
          <GuestList />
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
              of <span className="numbers">{ACTIVE_EVENT.guests}</span> guests {live ? "checked in" : "came"}
            </span>
          </span>
          <span className="checkin-bar" aria-hidden="true">
            <span style={{ width: `${(PARTY_NIGHT.checkedIn / ACTIVE_EVENT.guests) * 100}%` }} />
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
      <div className="table-scroll">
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
      </div>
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
function GuestList() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Rsvp[]>([]);
  const deferredQuery = useDeferredValue(query);
  const shown = filterGuests(GUESTS, deferredQuery, filters);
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
                aria-label={`Show only ${rsvp}, ${COUNTS[rsvp]} guests`}
                onClick={() => add(rsvp)}
              >
                <PillLabel rsvp={rsvp} />
              </button>
            ),
          )}
        </div>
      </div>
      <p className="guest-count" aria-live="polite">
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

      <div className="guest-scroll" tabIndex={0} role="region" aria-label="Guest list">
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
    </section>
  );
}
