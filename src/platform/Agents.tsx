import {
  Bot,
  Building2,
  CalendarX2,
  FileSignature,
  Hand,
  Layers,
  ListChecks,
  MessageSquareText,
  PackageCheck,
  PenLine,
  Search,
  Send,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { agentTimeline, type AgentStep } from "../agentTimeline";
import { ACTIVE_EVENT, MANDATE } from "../data";
import { formatDayMonthYear, formatShortDayMonth } from "../dates";
import { committedTotal } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { BackLink } from "../ui/BackLink";

const STEP_ICONS: Record<AgentStep, LucideIcon> = {
  brief: MessageSquareText,
  search: Search,
  shortlist: ListChecks,
  pick: Layers,
  included: Building2,
  draft: PackageCheck,
  dates: CalendarX2,
  handover: Send,
  signed: FileSignature,
  "you-signed": PenLine,
};

/**
 * Agents (ticket 32): Ana's agent, its Mandate and what it did. Static, except the contracts it signed
 * via the Mandate and how much of the spending limit they use, which the event state says.
 */
export default function Agents() {
  const state = useEventState();
  const signed = committedTotal(state);
  const entries = agentTimeline(state);

  return (
    <>
      <BackLink />
      <h1>Agents</h1>
      <p className="page-intro">
        Ana's agent is your Agent: an AI from outside Bash that works for you through Bash's API. It drafted{" "}
        {ACTIVE_EVENT.name} and does only what its Mandate allows.
      </p>

      <div className="agents-layout">
        <section className="card mandate" aria-labelledby="mandate-heading">
          <h2 id="mandate-heading">
            <ShieldCheck size={18} aria-hidden="true" />
            Mandate
          </h2>
          <p className="mandate-since">
            For {ACTIVE_EVENT.name}, since {formatDayMonthYear(MANDATE.grantedOn)}
          </p>

          <div className="mandate-limit">
            <span className="stat-label">Spending limit</span>
            <span className="numbers mandate-limit-value">{formatMoney(MANDATE.spendingLimit)}</span>
            <span className="mandate-limit-note">
              Your budget.{" "}
              {signed === 0 ? (
                "Nothing signed yet."
              ) : signed > MANDATE.spendingLimit ? (
                <>
                  {keepCurrency(formatMoney(signed))} signed so far, {keepCurrency(formatMoney(signed - MANDATE.spendingLimit))}{" "}
                  over the limit: you signed past it yourself.
                </>
              ) : (
                <>{keepCurrency(formatMoney(signed))} signed so far.</>
              )}
            </span>
          </div>

          <MandateList heading="It may" items={MANDATE.may} Icon={Bot} tone="may" />
          <MandateList heading="Always needs you" items={MANDATE.alwaysNeedsYou} Icon={Hand} tone="you" />
        </section>

        <section className="card agent-work" aria-labelledby="agent-work-heading">
          <h2 id="agent-work-heading">What it did</h2>
          <ol className="alert-timeline agent-timeline">
            {entries.map((entry) => {
              const Icon = STEP_ICONS[entry.step];
              return (
                <li key={`${entry.step}-${entry.date}`}>
                  <time className="numbers alert-time" dateTime={entry.date}>
                    {formatShortDayMonth(entry.date)}
                  </time>
                  <span className="alert-dot" aria-hidden="true">
                    <Icon size={14} />
                  </span>
                  <span className="alert-text">{keepCurrency(entry.text)}</span>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </>
  );
}

/** One of the Mandate's two lists. No check icon: on Bash a check means Ready or money moved. */
function MandateList({ heading, items, Icon, tone }: { heading: string; items: string[]; Icon: LucideIcon; tone: "may" | "you" }) {
  return (
    <>
      <h3 className="mandate-subhead">{heading}</h3>
      <ul className="mandate-list">
        {items.map((line) => (
          <li key={line}>
            <span className={`mandate-icon mandate-icon-${tone}`} aria-hidden="true">
              <Icon size={14} />
            </span>
            {line}
          </li>
        ))}
      </ul>
    </>
  );
}

/** Keeps "R$" on the same line as its amount inside running text. */
function keepCurrency(text: string): string {
  return text.replace(/R\$ /g, "R$ ");
}
