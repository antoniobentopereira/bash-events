import {
  ArrowLeft,
  Bot,
  Box,
  ChartColumn,
  Check,
  FilePenLine,
  LayoutDashboard,
  ListChecks,
  Store,
  Ticket,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ACTIVE_EVENT, GUARDIAN } from "../data";
import { formatLongDate } from "../dates";
import { daysToParty, eventPhases, type EventPhase, type PhaseMarker } from "../event-state/eventState";
import { useEventState } from "../event-state/store";

interface Item {
  to: string;
  label: string;
  Icon: LucideIcon;
  /** Other paths where this item is the current page (e.g. every marketplace). */
  currentOn?: string;
}

/** The modules by Event phase. Until the Marketplace module exists (4b), it opens the venue marketplace. */
const PHASE_ITEMS: Record<EventPhase, Item[]> = {
  Plan: [
    { to: "/platform/event", label: "Event overview", Icon: LayoutDashboard },
    { to: "/platform/marketplace/venue", label: "Marketplace", Icon: Store, currentOn: "/platform/marketplace/" },
    { to: "/platform/studio", label: "3D Studio", Icon: Box },
  ],
  Book: [{ to: "/platform/contracts", label: "Contracts", Icon: FilePenLine }],
  Pay: [{ to: "/platform/wallet", label: "Wallet", Icon: Wallet }],
  Run: [{ to: "/platform/guests", label: "Guests and run sheet", Icon: ListChecks }],
  "Wrap up": [{ to: "/platform/financials", label: "Financials", Icon: ChartColumn }],
};

const TOOLS: Item[] = [
  { to: "/platform/agents", label: "Agents", Icon: Bot },
  { to: "/platform/ticketing", label: "Ticketing", Icon: Ticket },
];

/** "JC" for Juliana Costa. */
const GUARDIAN_INITIALS = GUARDIAN.name
  .split(" ")
  .map((word) => word[0])
  .join("");

/**
 * The Platform's left sidebar, scoped to the active event: "All events", the event and its
 * countdown, the modules grouped by Event phase (done, now or later), then Agents, Ticketing and
 * the Guardian. The same sidebar opens as a sheet on phones.
 */
export function Sidebar({ idPrefix }: { idPrefix: string }) {
  const state = useEventState();
  const { pathname } = useLocation();
  const isCurrent = ({ to, currentOn }: Item) => pathname === to || (!!currentOn && pathname.startsWith(currentOn));

  return (
    <nav className="sidebar" aria-labelledby={`${idPrefix}-event`}>
      <NavItem to="/platform" current={pathname === "/platform"} Icon={ArrowLeft} label="All events" className="sidebar-all" />

      <div className="sidebar-event">
        <p className="sidebar-event-name" id={`${idPrefix}-event`}>
          {ACTIVE_EVENT.name}
        </p>
        <Countdown days={daysToParty(state)} />
      </div>

      <ol className="phase-rail">
        {eventPhases(state).map(({ phase, marker }) => (
          <li key={phase} className={`phase phase-${marker}`}>
            <p className="phase-name">
              <PhaseDot marker={marker} />
              {phase}
              <span className="visually-hidden">, {marker}</span>
              {marker === "now" && (
                <span className="phase-now-tag" aria-hidden="true">
                  Now
                </span>
              )}
            </p>
            <ul className="phase-items">
              {PHASE_ITEMS[phase].map((item) => (
                <li key={item.to}>
                  <NavItem {...item} current={isCurrent(item)} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="sidebar-foot">
        <ul className="phase-items">
          {TOOLS.map((item) => (
            <li key={item.to}>
              <NavItem {...item} current={isCurrent(item)} />
            </li>
          ))}
        </ul>
        {/* Until the Guardian panel exists (4b), the avatar opens the Guardian card on the Event overview. */}
        <Link to="/platform/event" state={{ focus: "guardian" }} data-focus="guardian" className="sidebar-guardian">
          <span className="avatar" aria-hidden="true">
            {GUARDIAN_INITIALS}
          </span>
          <span>
            <span className="sidebar-guardian-name">{GUARDIAN.name}</span>
            <span className="sidebar-guardian-role">Your Guardian</span>
          </span>
        </Link>
      </div>
    </nav>
  );
}

function NavItem({ to, label, Icon, current, className }: Item & { current: boolean; className?: string }) {
  return (
    <Link to={to} className={["sidebar-item", className].filter(Boolean).join(" ")} aria-current={current ? "page" : undefined}>
      <Icon size={16} aria-hidden="true" />
      {label}
    </Link>
  );
}

function PhaseDot({ marker }: { marker: PhaseMarker }) {
  return (
    <span className="phase-dot" aria-hidden="true">
      {marker === "done" && <Check size={10} strokeWidth={3} />}
    </span>
  );
}

function Countdown({ days }: { days: number }) {
  const party = formatLongDate(ACTIVE_EVENT.date);
  if (days < 0) return <p className="sidebar-countdown">Party was {party}</p>;
  if (days === 0) return <p className="sidebar-countdown">Party day: tonight at {ACTIVE_EVENT.startTime}</p>;
  return (
    <p className="sidebar-countdown">
      <strong>
        <span className="numbers">{days}</span> {days === 1 ? "day" : "days"} to go
      </strong>
      <br />
      {party}
    </p>
  );
}
