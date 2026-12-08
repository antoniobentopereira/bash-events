import { useState, type CSSProperties, type ReactNode } from "react";
import { formatMoney } from "../format";
import { Link } from "react-router-dom";
import { ArrowDown, CheckCircle2, Clock3, Info, RotateCcw } from "lucide-react";
import { Band, ClosingActions, ComingSoonNote, TakeTourLink, VisualCard, goToBandTitle, useReveal } from "./blocks";
import { Box, VIEW_BOX, at } from "./StudioFrame";
import { IsoMaterials, isoFill } from "./isoMaterials";

/*
 * For agents (ticket 55, stage 6). Words from docs/site-copy.md, "5. For agents"; styles in src/styles/agents.css.
 * A developer landing page: a night hero with the example MCP session beside the words (static text, clearly an
 * example, its turns landing one after another once), the seven capabilities with their tool names (paper), the
 * Mandate (mist), the machine-readable venue twin (paper) and the agent share of bookings as the page's one red band.
 * No real endpoints: Read the docs and Get an API key open coming-soon notes.
 */

const DOCS_NOTE = "The developer docs are on their way. This is a case study, so there are no live endpoints yet.";
const API_KEY_NOTE = "API keys aren't available in this demo.";

/** One turn of the example session: the agent calls a tool, Bash answers. Lines as the copy doc writes them. */
type Turn = { who: "agent"; tool: string; args: string } | { who: "bash"; lines: string[] };

const SESSION: Turn[] = [
  {
    who: "agent",
    tool: "search_venues",
    args: `{ city: "Rio de Janeiro", guests: 150, nights: 2,
  dates: ["2035-05-14", "2035-05-15"], max_brl: 420000 }`,
  },
  {
    who: "bash",
    lines: [
      "7 venues fit. Top match:",
      "Sítio das Bromélias · match 96 · rating 4.8 (212 events)",
      "venue twin v14 · 3 halls · 220 seated · 3 × 63 A · step-free",
    ],
  },
  {
    who: "agent",
    tool: "request_feature",
    args: `{ event: "offsite-may", venue: "sitio-das-bromelias",
  package: "two-day-retreat" }`,
  },
  {
    who: "bash",
    lines: ["Venue confirmed the dates.", "Standard contract: venue v7 · R$ 148.000 · sinal 30% · rule: Split"],
  },
  {
    who: "agent",
    tool: "sign_contract",
    args: `{ request: "req_8Q2", mandate: "fernanda-ops-2035" }`,
  },
  {
    who: "bash",
    lines: [
      "Signed within Mandate (R$ 148.000 of R$ 420.000 used).",
      "Sinal R$ 44.400 held in the Wallet.",
      "Guardian team notified: priority, Business plan.",
    ],
  },
];

/** The capabilities, each with the tool an agent calls for it (the session above uses three of them). */
const CAPABILITIES: { name: string; text: string; tool: string }[] = [
  {
    name: "Search",
    text: "Verified venues and suppliers with live calendars and instant quotes from price rules.",
    tool: "search_venues",
  },
  { name: "Design", text: "Place the event in a venue twin and run the feasibility checks.", tool: "place_layout" },
  { name: "Hold", text: "Request suppliers; get confirmations and sinal terms back.", tool: "request_feature" },
  { name: "Contract", text: "Sign standard contracts, the same for every supplier of a type.", tool: "sign_contract" },
  { name: "Pay", text: "Fund the Wallet, schedule milestones, withdraw what's left.", tool: "fund_wallet" },
  { name: "Sell", text: "Ticket batches, promoters and codes.", tool: "sell_tickets" },
  { name: "Monitor", text: "Run sheet, check-in and live alerts, as events.", tool: "watch_event" },
];

/** Fernanda's Mandate: the same one the session signs within. */
const MANDATE = {
  id: "fernanda-ops-2035",
  limit: 420_000,
  used: 148_000,
  maySign: ["Venue", "Catering", "AV", "Transport"],
  alwaysAsks: ["Anything over the limit", "Any change after signing"],
};

/** The agent's last four actions; the last one came back to Fernanda, as her Mandate says it must. */
const MANDATE_LOG: { time: string; action: string; status: "within" | "waiting" }[] = [
  { time: "09:12", action: "Searched venues in Rio de Janeiro: 7 fit", status: "within" },
  { time: "09:14", action: "Requested Sítio das Bromélias, two-day retreat", status: "within" },
  { time: "09:31", action: "Signed the venue contract, R$ 148.000", status: "within" },
  { time: "09:40", action: "Change the lunch menu after signing? Asked Fernanda", status: "waiting" },
];

const FIGURES = [
  { figure: "38,000", label: "verified venues and suppliers" },
  { figure: "21,000", label: "venue twins" },
];


export function ForAgents() {
  return (
    <>
      <section className="agents-hero" aria-labelledby="agents-title">
        <div className="agents-hero-inner">
          <div className="agents-hero-words">
            <h1 id="agents-title" className="site-display agents-title">
              The fastest way for an agent to make an event real.
            </h1>
            <p className="agents-lead">
              Search verified supply, hold dates, sign standard contracts and pay safely, through one API and an MCP
              server (the standard way agents plug into tools). Every booking is backed by a person who answers for it.
            </p>
            {/* One live way on (critique F20) beside the two coming-soon notes, on one row. */}
            <div className="agents-hero-actions closing-actions">
              <button type="button" className="btn site-pill site-pill-light" onClick={() => goToBandTitle("#mandates")}>
                See a Mandate
                <ArrowDown size={18} aria-hidden="true" />
              </button>
              <ComingSoonNote label="Read the docs" note={DOCS_NOTE} />
              <ComingSoonNote label="Get an API key" note={API_KEY_NOTE} />
            </div>
          </div>
          <ExampleSession />
        </div>
      </section>

      <CapabilitiesBand />
      <MandatesBand />
      <TwinsBand />
      <WhyAgentsBand />
    </>
  );
}

/**
 * The example MCP session: static text in a code panel, labelled as an example. Its turns land one after another
 * once on arrival (about 3.5 s); Replay plays them again. Under reduced motion it is simply there.
 */
function ExampleSession() {
  const [run, setRun] = useState(0);
  return (
    <figure className="session" aria-labelledby="session-label">
      <div className="session-head">
        <p id="session-label" className="session-label">
          <Info size={16} aria-hidden="true" />
          Example session. Illustrative only, not a live endpoint.
        </p>
        <button type="button" className="session-replay" onClick={() => setRun(run + 1)}>
          <RotateCcw size={14} aria-hidden="true" />
          Replay
        </button>
      </div>
      <ol key={run} className="session-turns">
        {SESSION.map((turn, i) => (
          <li key={i} className={`session-turn session-${turn.who}`} style={{ "--i": i } as CSSProperties}>
            <span className="session-who" aria-hidden="true">
              {turn.who === "agent" ? "agent ▸" : "bash  ◂"}
            </span>
            <span className="visually-hidden">{turn.who === "agent" ? "The agent calls" : "Bash answers"}</span>
            {turn.who === "agent" ? (
              <code className="session-body">
                <span className="session-tool">{turn.tool}</span>
                {"\n"}
                {highlightCode(turn.args)}
              </code>
            ) : (
              <code className="session-body">
                {turn.lines.map((line, j) => (
                  <span key={line} className={j === 0 ? "session-result" : undefined}>
                    {line}
                    {j < turn.lines.length - 1 && "\n"}
                  </span>
                ))}
              </code>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="session-caption">
        Fernanda's company agent books a two-day offsite for 150 people, within its Mandate.
      </figcaption>
    </figure>
  );
}

/** Colours a line of arguments or JSON: keys (quoted or bare, before a colon), strings, then numbers and booleans. */
function highlightCode(source: string): ReactNode[] {
  const pattern = /("[^"]*"|\b[a-z_]+\b)(\s*:)|("[^"]*")|(\b\d[\d.]*\b|\btrue\b|\bfalse\b)/g;
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of source.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) out.push(source.slice(last, index));
    if (match[1]) {
      out.push(
        <span key={index} className="code-key">
          {match[1]}
        </span>,
        match[2],
      );
    } else if (match[3]) {
      out.push(
        <span key={index} className="code-string">
          {match[3]}
        </span>,
      );
    } else {
      out.push(
        <span key={index} className="code-number">
          {match[4]}
        </span>,
      );
    }
    last = index + match[0].length;
  }
  out.push(source.slice(last));
  return out;
}

/** Everything a person can do on Bash, an agent can do too: seven capabilities on hairlines, each with its tool. */
function CapabilitiesBand() {
  return (
    <Band tone="paper" className="band-capabilities" title="Everything a person can do on Bash, an agent can do too.">
      <ul className="capabilities">
        {CAPABILITIES.map((capability) => (
          <li key={capability.name}>
            <h3>{capability.name}</h3>
            <p>{capability.text}</p>
            <code>{capability.tool}</code>
          </li>
        ))}
      </ul>
    </Band>
  );
}

/** Mandates: the words beside Fernanda's Mandate card and the agent's last four actions. */
function MandatesBand() {
  return (
    <Band
      id="mandates"
      tone="mist"
      className="band-split band-mandates"
      title="Mandates: your agent's limits, in writing."
      lead="A Mandate is what a person or a company lets an agent do: a spending limit, what it may sign, and what always comes back to a human. Every action is logged, and reversible where the contract allows."
    >
      <MandateCard />
    </Band>
  );
}

function MandateCard() {
  const ref = useReveal<HTMLElement>();
  const usedShare = MANDATE.used / MANDATE.limit;
  return (
    <VisualCard className="agents-mandate-visual" ref={ref}>
      <div
        role="img"
        aria-label={`Mandate ${MANDATE.id}, for Fernanda's company agent. Spending limit ${formatMoney(MANDATE.limit)}, ${formatMoney(MANDATE.used)} used. May sign ${MANDATE.maySign.join(", ")}. Always asks: ${MANDATE.alwaysAsks.join("; ").toLowerCase()}. Last four actions: ${MANDATE_LOG.map((entry) => `${entry.time}, ${entry.action}${entry.status === "waiting" ? ", waiting for Fernanda" : ""}`).join("; ")}.`}
      >
        <div className="agents-mandate" aria-hidden="true">
          <div className="agents-mandate-head">
            <p className="agents-mandate-name">Mandate</p>
            <p className="agents-mandate-id">{MANDATE.id}</p>
            <p className="agents-mandate-for">Fernanda's company agent · Business plan</p>
          </div>
          <dl className="agents-mandate-rows">
            <div>
              <dt>Limit</dt>
              <dd>
                <span className="agents-mandate-limit">{formatMoney(MANDATE.limit)}</span>
                <span className="agents-mandate-meter">
                  <span style={{ "--share": usedShare } as CSSProperties} />
                </span>
                <span className="agents-mandate-used">{formatMoney(MANDATE.used)} used</span>
              </dd>
            </div>
            <div>
              <dt>May sign</dt>
              <dd className="agents-mandate-pills">
                {MANDATE.maySign.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Always asks</dt>
              <dd>
                <ul className="agents-mandate-asks">
                  {MANDATE.alwaysAsks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          <p className="agents-mandate-log-head">Last four actions</p>
          <ol className="agents-mandate-log">
            {MANDATE_LOG.map((entry, i) => (
              <li
                key={entry.time}
                className={entry.status === "waiting" ? "is-waiting" : undefined}
                style={{ "--i": i } as CSSProperties}
              >
                <span className="agents-mandate-time">{entry.time}</span>
                <span className="agents-mandate-action">{entry.action}</span>
                {entry.status === "waiting" ? (
                  <span className="agents-mandate-status agents-mandate-status-waiting">
                    <Clock3 size={13} />
                    Waiting for Fernanda
                  </span>
                ) : (
                  <span className="agents-mandate-status">
                    <CheckCircle2 size={13} />
                    Within Mandate
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </VisualCard>
  );
}

/** The twin's JSON, as an agent reads it (the hall drawn beside it is the first room). */
const TWIN_JSON = `{
  "venue": "sitio-das-bromelias",
  "twin": "v14",
  "rooms": [
    {
      "name": "Salão Grande",
      "size_m": [24.0, 14.0],
      "ceiling_m": 6.2,
      "floor_load_kg_m2": 500,
      "max_standing": 320,
      "max_seated": 220
    },
    { "name": "Varanda", "max_standing": 140 },
    { "name": "Ateliê", "max_standing": 60 }
  ],
  "power": { "circuits": 3, "amps": 63 },
  "exits": 4,
  "step_free": true
}`;

/** The hall in metres: 24 by 14, walls on the two far sides with a doorway in each, the front open to the view. */
const HALL = { width: 24, depth: 14, wall: 3.6 };
const CIRCUITS = [3, 11.5, 21];
const EXITS: { label: string; at: [number, number] }[] = [
  { label: "Exit 1", at: [0, 10] },
  { label: "Exit 2", at: [19, 0] },
  { label: "Exit 3", at: [24, 7] },
  { label: "Exit 4", at: [12, 14] },
];

/** Venue twins agents can read: the title and body, then the hall beside its JSON. */
function TwinsBand() {
  return (
    <Band
      tone="paper"
      align="end"
      className="band-twins"
      title="Venue twins agents can read."
      lead="Every twin is structured data, not just a picture: rooms, measurements, circuits and amps, exits, capacity per area, ceiling height and floor load. An agent can design a layout and check it with no human in the loop, then show the person a photoreal render."
    >
      <TwinVisual />
    </Band>
  );
}

function TwinVisual() {
  const ref = useReveal<HTMLElement>();
  return (
    <VisualCard className="twin-visual" ref={ref} caption="Sítio das Bromélias, venue twin v14: the Salão Grande as drawn, and as an agent reads it.">
      <div className="twin">
        <div
          className="twin-stage"
          role="img"
          aria-label="An isometric drawing of the Salão Grande: 24 by 14 metres, a 6.2 metre ceiling, three 63 amp circuits on the back wall, four exits and a standing area for 320."
        >
          <svg viewBox={VIEW_BOX} aria-hidden="true">
            <IsoMaterials prefix="twin" unit={20} use={["grass", "parquet", "carpet"]} />
            <Box x0={-2.2} x1={HALL.width + 2.2} y0={-2.2} y1={HALL.depth + 2.2} z0={-0.7} z1={-0.4} tone="white" top={isoFill("twin", "grass")} />
            <Box x0={0} x1={HALL.width} y0={0} y1={HALL.depth} z0={-0.4} z1={0} tone="white" top={isoFill("twin", "parquet")} />
            <Box x0={2} x1={22} y0={4} y1={12.6} z1={0.04} tone="area" />
            <Box x0={-0.3} x1={0} y0={-0.3} y1={9} z1={HALL.wall} />
            <Box x0={-0.3} x1={0} y0={11} y1={HALL.depth} z1={HALL.wall} />
            <Box x0={0} x1={18} y0={-0.3} y1={0} z1={HALL.wall} />
            <Box x0={20} x1={HALL.width} y0={-0.3} y1={0} z1={HALL.wall} />
            <Box x0={8} x1={16} y0={0.3} y1={3} z1={0.6} top={isoFill("twin", "carpet")} />
            {CIRCUITS.map((x) => (
              <Box key={x} x0={x - 0.4} x1={x + 0.4} y0={0} y1={0.3} z0={0.9} z1={1.7} tone="deep" />
            ))}
          </svg>
          <div className="twin-tags" aria-hidden="true">
            <span className="twin-tag twin-tag-measure" style={at(5, HALL.depth + 1.6)}>
              24.0 m
            </span>
            <span className="twin-tag twin-tag-measure" style={at(HALL.width + 1.6, 3)}>
              14.0 m
            </span>
            <span className="twin-tag" style={at(0, 0, HALL.wall + 1)}>
              Ceiling 6.2 m
            </span>
            <span className="twin-tag twin-tag-power" style={at(11.5, 0, 2.9)}>
              3 circuits · 63 A
            </span>
            <span className="twin-tag twin-tag-area" style={at(13, 8.6)}>
              Max 320 standing
            </span>
            {EXITS.map((exit) => (
              <span key={exit.label} className="twin-tag twin-tag-exit" style={at(...exit.at)}>
                {exit.label}
              </span>
            ))}
          </div>
        </div>
        <pre className="twin-json" tabIndex={0} aria-label="The twin's data as JSON">
          <code>{highlightCode(TWIN_JSON)}</code>
        </pre>
      </div>
    </VisualCard>
  );
}

/** Why agents choose Bash, the page's one red band: the share of bookings, three figures and the ways in. */
function WhyAgentsBand() {
  return (
    <Band
      tone="red"
      className="band-why-agents"
      title="6 in 10 bookings on Bash start with an agent."
      lead="Agents take the path with the fewest unknowns. On Bash the supply is verified, the dates are live, the terms are the same for everyone, the money is protected and a person answers on the night. So agents come back."
    >
      <ul className="agents-figures">
        {FIGURES.map((item) => (
          <li key={item.label}>
            <strong>{item.figure}</strong>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
      <ClosingActions className="agents-actions" own={<ComingSoonNote label="Read the docs" note={DOCS_NOTE} />} />
    </Band>
  );
}
