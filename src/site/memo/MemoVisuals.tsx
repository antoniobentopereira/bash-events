import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { formatMoney } from "../../format";

/*
 * The Founding memo's five visuals (ticket 69), drawn in code in the Site's style, no images: market sizing, the
 * money flow, the event lifecycle, the flywheel and the roadmap, as "Visual notes" in docs/founding-memo.md
 * describes them. Their figures are the memo's own (sections 2, 7, 4, 11 and 15); change them there and here
 * together. Each drawing is hidden from screen readers and carries a text alternative that says the same thing.
 * Styles in src/styles/memo.css ("Visuals"). They print into the PDF as they are.
 */

type Visual = { alt: string; Drawing: () => ReactNode };

/** The visuals by their number in the memo (its "Visual N" markers). */
export const MEMO_VISUALS: Partial<Record<number, Visual>> = {
  1: {
    alt:
      "Market sizing, as nested layers from largest to smallest. The world's contracted event supply: US$ 0.5 to 1 trillion of bookings a year. " +
      "Within it, Brazil's: R$ 55 to 85 billion. Within Brazil, Rio de Janeiro and São Paulo, the serviceable market: R$ 10 to 18 billion. " +
      "Within that, Bash's aim for 2030: R$ 300 to 600 million. " +
      "Beside Brazil, the accent: Bash's aim for 2035, about R$ 8 billion, about a tenth of Brazil's contracted supply plus Latin America and a first step into Europe. " +
      "Every layer is the founders' estimate, built on reported anchors: business events worldwide (Events Industry Council and Oxford Economics) and Brazil's R$ 141.1 billion of event consumption (Abrape).",
    Drawing: MarketSizing,
  },
  2: {
    alt:
      "The money flow. A private party on Personal: the organiser pays R$ 30.000 and no fee into the event's Wallet, held at a licensed partner. " +
      "The Wallet pays the venue, buffet, bar, sound and decoration on each contract's rule (a sinal, at the start or after), by Pix. " +
      "Suppliers receive R$ 26.400; the 12% Supplier commission, R$ 3.600, is already inside their prices and goes to Bash. " +
      "A ticketed party: buyers pay R$ 82.400 (R$ 80.000 of tickets plus a R$ 2.400 fee). Suppliers receive R$ 39.600, Bash earns R$ 7.800 (R$ 5.400 of commission plus the fee), and the producer withdraws a R$ 35.000 margin.",
    Drawing: MoneyFlow,
  },
  3: {
    alt:
      "The event lifecycle in five phases. Plan: brief, plan, design. Book: hold, contract. Pay: fund, sell, pay. Run: run. Wrap up: finalise, learn, repeat. " +
      "Who acts: the agent drafts, through Plan and Book; the supplier confirms, from Book to Run; the Guardian answers, through every phase.",
    Drawing: Lifecycle,
  },
  4: {
    alt:
      "The flywheel, six steps in a circle: more verified supply gives better options and 3D; better options bring more organisers and agents; " +
      "they mean more completed events; completed events give better ratings and data; better ratings and data lower risk and prices; lower risk attracts more verified supply. " +
      "What it leaves behind, six moats: verified supply, the venue twin library, the money flow, outcome data, the agent default and human trust.",
    Drawing: Flywheel,
  },
  5: {
    alt:
      "The roadmap from 2027 to 2035, as targets. Bookings a year: R$ 5 million in 2027, R$ 40 million in 2028, R$ 150 million in 2029, R$ 500 million in 2030, R$ 1.1 billion in 2031, R$ 2 billion in 2032, R$ 5.4 billion in 2034 and about R$ 8 billion in 2035. " +
      "Cities: Rio in 2027, São Paulo in 2028, every Brazilian state capital in 2030, Buenos Aires and Santiago in 2031, Bogotá and Mexico City from 2032, Europe from Portugal in 2035. " +
      "Event sizes: small in 2027, medium in 2028, large in 2030, major in 2031. " +
      "Product: the quote assistant and the planner in 2027; ticketing and the agent API and MCP server in 2028; the full 3D Studio in 2029; agents booking end to end in 2030; venues scanning themselves in 2031; permits sent to city halls from 2032; every venue with a twin in 2035. " +
      "Money: the payment partner and the Wallet in 2027; a seed round in 2028; insurance and advances in 2029; Bash's own payment licence in 2031; every payment through the Wallet in 2035. " +
      "Share of bookings started by an agent: 15% in 2029, 30% in 2030, more than 60% in 2035.",
    Drawing: Roadmap,
  },
};

/* --- 1. Market sizing --- */

/** One layer: its name, figure and what it is, then what nests inside it. */
type Layer = { name: string; what: string; figure: string; tone: "world" | "brazil" | "serviceable" | "aim" | "accent"; inside?: Layer[] };

/**
 * Section 2's table as shapes. Bash's 2030 aim is a share of what it can serve, so it nests inside Rio and São Paulo;
 * its 2035 aim reaches past Brazil (Latin America, a first step into Europe), so it sits inside the world beside
 * Brazil, the one accent.
 */
const MARKET: Layer = {
  name: "World",
  what: "Contracted event supply",
  figure: "US$ 0.5 to 1 trillion",
  tone: "world",
  inside: [
    {
      name: "Brazil",
      what: "Contracted event supply",
      figure: "R$ 55 to 85 billion",
      tone: "brazil",
      inside: [
        {
          name: "Rio and São Paulo",
          what: "What we can serve",
          figure: "R$ 10 to 18 billion",
          tone: "serviceable",
          inside: [{ name: "Our aim, 2030", what: "2% to 4% of what we can serve", figure: "R$ 300 to 600 million", tone: "aim" }],
        },
      ],
    },
    { name: "Our aim, 2035", what: "A tenth of Brazil, plus Latin America and a first step into Europe", figure: "about R$ 8 billion", tone: "accent" },
  ],
};

function MarketLayer({ layer }: { layer: Layer }) {
  return (
    <div className={`mv-market-layer is-${layer.tone}`}>
      <p className="mv-market-label">
        <span className="mv-market-layer-name">{layer.name}</span>
        <span className="mv-market-figure">{layer.figure}</span>
        <span className="mv-market-what">{layer.what}</span>
      </p>
      {layer.inside?.map((inner) => <MarketLayer key={inner.name} layer={inner} />)}
    </div>
  );
}

function MarketSizing() {
  return (
    <div className="mv-market">
      <p className="mv-kicker">Bookings a year · not to scale</p>
      <MarketLayer layer={MARKET} />
      <p className="mv-tag">
        <span className="mv-tag-dot" />
        Every layer is our estimate, built on reported anchors: business events worldwide (EIC and Oxford Economics) and Brazil's R$ 141.1 billion
        (Abrape).
      </p>
    </div>
  );
}

/* --- 2. The money flow --- */

/** The festa de 15's suppliers, as shares of its R$ 30.000 (the split is illustrative; the memo gives only the total). */
const PARTY_SUPPLIERS = [
  { name: "Venue", share: 30 },
  { name: "Buffet", share: 35 },
  { name: "Bar", share: 15 },
  { name: "Sound", share: 10 },
  { name: "Decoration", share: 10 },
];

/** The ticketed party: where the buyers' R$ 82.400 goes. */
const TICKETED = [
  { name: "Suppliers", value: 39_600, tone: "supplier" },
  { name: "Bash, commission", value: 5_400, tone: "bash" },
  { name: "Bash, ticket fee", value: 2_400, tone: "fee" },
  { name: "Producer's margin", value: 35_000, tone: "producer" },
];
const TICKETED_TOTAL = TICKETED.reduce((sum, part) => sum + part.value, 0);

/** The festa de 15 on Personal: what the organiser pays, and the 12% Supplier commission inside it. */
const PARTY = 30_000;
const COMMISSION = 0.12;
const LARGEST_SHARE = Math.max(...PARTY_SUPPLIERS.map((supplier) => supplier.share));

function MoneyFlow() {
  return (
    <div className="mv-money">
      <p className="mv-kicker">A festa de 15 anos on Personal</p>
      <div className="mv-money-flow">
        <div className="mv-money-node">
          <span className="mv-money-role">Organiser</span>
          <span className="mv-money-amount">{formatMoney(PARTY)}</span>
          <span className="mv-money-pill">No fee</span>
        </div>
        <Arrow />
        <div className="mv-money-node is-wallet">
          <span className="mv-money-role">The event's Wallet</span>
          <span className="mv-money-amount">{formatMoney(PARTY)}</span>
          <span className="mv-money-note">Held in a segregated account at a licensed partner</span>
          <span className="mv-money-states">funded · committed · due · released · closed</span>
        </div>
        <Arrow label="On each contract's rule: a sinal, at the start or after, by Pix" />
        <div className="mv-money-suppliers">
          {PARTY_SUPPLIERS.map(({ name, share }) => (
            <div key={name} className="mv-money-supplier">
              <span className="mv-money-supplier-name">{name}</span>
              <span className="mv-money-bar" style={{ "--width": `${(share / LARGEST_SHARE) * 100}%` } as CSSProperties}>
                <span className="mv-money-bar-paid" />
                <span className="mv-money-bar-cut" />
              </span>
            </div>
          ))}
          <p className="mv-money-split">
            <span>
              <span className="mv-key is-supplier" />
              Suppliers receive <strong>{formatMoney(PARTY * (1 - COMMISSION))}</strong>
            </span>
            <span>
              <span className="mv-key is-bash" />
              Bash <strong>{formatMoney(PARTY * COMMISSION)}</strong>, 12% inside each price
            </span>
          </p>
        </div>
      </div>

      <p className="mv-kicker mv-money-second">A ticketed party: where the buyers' {formatMoney(TICKETED_TOTAL)} goes</p>
      <div className="mv-money-stack">
        {TICKETED.map((part) => (
          <span
            key={part.name}
            className={`mv-money-stack-part is-${part.tone}`}
            style={{ "--share": (part.value / TICKETED_TOTAL) * 100 } as CSSProperties}
          />
        ))}
      </div>
      <ul className="mv-money-legend">
        {TICKETED.map((part) => (
          <li key={part.name}>
            <span className={`mv-key is-${part.tone}`} />
            {part.name} <strong>{formatMoney(part.value)}</strong>
          </li>
        ))}
      </ul>
      <p className="mv-tag">The organiser pays the suppliers' prices and nothing more. Supplier split illustrative.</p>
    </div>
  );
}

function Arrow({ label }: { label?: string }) {
  return (
    <div className="mv-arrow">
      <ArrowRight size={20} strokeWidth={1.75} />
      {label && <span>{label}</span>}
    </div>
  );
}

/* --- 3. The event lifecycle --- */

const PHASES = [
  { name: "Plan", steps: ["Brief", "Plan", "Design"] },
  { name: "Book", steps: ["Hold", "Contract"] },
  { name: "Pay", steps: ["Fund", "Sell", "Pay"] },
  { name: "Run", steps: ["Run"] },
  { name: "Wrap up", steps: ["Finalise", "Learn", "Repeat"] },
];

/** Who acts, and across which phases (1-based, inclusive). */
const ACTORS = [
  { who: "The agent drafts", from: 1, to: 2, tone: "agent" },
  { who: "The supplier confirms", from: 2, to: 4, tone: "supplier" },
  { who: "The Guardian answers", from: 1, to: 5, tone: "guardian" },
];

function Lifecycle() {
  return (
    <div className="mv-life">
      <ol className="mv-life-rail">
        {PHASES.map((phase, i) => (
          <li key={phase.name} className="mv-life-phase">
            <span className="mv-life-dot">{i + 1}</span>
            <span className="mv-life-name">{phase.name}</span>
            <ul className="mv-life-steps">
              {phase.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mv-kicker mv-life-who-title">Who acts</p>
      <ul className="mv-life-who">
        {ACTORS.map((actor) => (
          <li
            key={actor.who}
            className={`mv-life-lane is-${actor.tone}`}
            style={{ "--from": actor.from, "--to": actor.to + 1 } as CSSProperties}
          >
            {actor.who}
            <span className="mv-life-span">
              {actor.from === 1 && actor.to === PHASES.length ? "every phase" : `${PHASES[actor.from - 1].name} to ${PHASES[actor.to - 1].name}`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --- 4. The flywheel --- */

const WHEEL = [
  "More verified supply",
  "Better options and 3D",
  "More organisers and agents",
  "More completed events",
  "Better ratings and data",
  "Lower risk and prices",
];

const MOATS = ["Verified supply", "The venue twin library", "The money flow", "Outcome data", "The agent default", "Human trust"];

/** The wheel's geometry, in the SVG's units: a ring of radius RING about the centre, nodes every 60° from the top. */
const RING = 150;
const angle = (i: number) => ((-90 + i * 60) * Math.PI) / 180;
const nodeAt = (i: number, r = RING) => ({ x: 200 + r * Math.cos(angle(i)), y: 200 + r * Math.sin(angle(i)) });

function Flywheel() {
  // Each arc runs from just after one node to just before the next, so its arrowhead stops short of the label.
  const arcs = WHEEL.map((_, i) => {
    const gap = 0.36; // radians kept clear each side of a node
    const a = angle(i) + gap;
    const b = angle(i + 1) - gap;
    const p = (t: number) => `${200 + RING * Math.cos(t)} ${200 + RING * Math.sin(t)}`;
    return `M ${p(a)} A ${RING} ${RING} 0 0 1 ${p(b)}`;
  });
  return (
    <div className="mv-wheel">
      <div className="mv-wheel-circle">
        <svg viewBox="0 0 400 400" className="mv-wheel-svg">
          <defs>
            <marker id="mv-wheel-head" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--bash-red)" />
            </marker>
          </defs>
          <circle cx="200" cy="200" r={RING} className="mv-wheel-ring" />
          {arcs.map((d, i) => (
            <path key={i} d={d} className="mv-wheel-arc" markerEnd="url(#mv-wheel-head)" />
          ))}
        </svg>
        {WHEEL.map((label, i) => {
          const { x, y } = nodeAt(i);
          return (
            <span key={label} className="mv-wheel-node" style={{ left: `${x / 4}%`, top: `${y / 4}%` }}>
              {label}
            </span>
          );
        })}
        <span className="mv-wheel-centre">Every completed event turns it</span>
      </div>
      <ol className="mv-wheel-list">
        {WHEEL.map((label) => (
          <li key={label}>{label}</li>
        ))}
        <li className="mv-wheel-again">and back to more verified supply</li>
      </ol>
      <div className="mv-wheel-moats">
        <p className="mv-kicker">What it leaves behind</p>
        <ul>
          {MOATS.map((moat) => (
            <li key={moat}>{moat}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* --- 5. The roadmap --- */

const YEARS = [2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035];

/** Yearly booking targets (section 15); 2033 has none of its own (the plan says 2 to 5.4 billion over 2032 to 2034). */
const BOOKINGS = [
  { year: 2027, value: 5e6, label: ["R$ 5", "million"] },
  { year: 2028, value: 40e6, label: ["R$ 40", "million"] },
  { year: 2029, value: 150e6, label: ["R$ 150", "million"] },
  { year: 2030, value: 500e6, label: ["R$ 500", "million"] },
  { year: 2031, value: 1.1e9, label: ["R$ 1.1", "billion"] },
  { year: 2032, value: 2e9, label: ["R$ 2", "billion"] },
  { year: 2034, value: 5.4e9, label: ["R$ 5.4", "billion"] },
  { year: 2035, value: 8e9, label: ["R$ 8", "billion"], accent: true },
];

/** A track's items: the year it starts and, when it lasts, the year it ends. */
type TrackItem = { from: number; to?: number; text: string };

const TRACKS: { name: string; tone: "place" | "plain" | "share"; items: TrackItem[] }[] = [
  {
    name: "Cities",
    tone: "place",
    items: [
      { from: 2027, text: "Rio" },
      { from: 2028, to: 2029, text: "Rio and São Paulo" },
      { from: 2030, text: "Every state capital" },
      { from: 2031, text: "Buenos Aires, Santiago" },
      { from: 2032, to: 2034, text: "Bogotá, Mexico City" },
      { from: 2035, text: "Europe, from Portugal" },
    ],
  },
  {
    name: "Event sizes",
    tone: "plain",
    items: [
      { from: 2027, text: "Small" },
      { from: 2028, to: 2029, text: "Medium" },
      { from: 2030, text: "Large" },
      { from: 2031, to: 2035, text: "Major" },
    ],
  },
  {
    name: "Product",
    tone: "plain",
    items: [
      { from: 2027, text: "Quote assistant and planner" },
      { from: 2028, text: "Ticketing, agent API and MCP" },
      { from: 2029, text: "The full 3D Studio" },
      { from: 2030, text: "Agents book end to end" },
      { from: 2031, text: "Venues scan themselves" },
      { from: 2032, to: 2034, text: "Permits sent to city halls" },
      { from: 2035, text: "Every venue a twin" },
    ],
  },
  {
    name: "Money",
    tone: "plain",
    items: [
      { from: 2027, text: "Payment partner, the Wallet" },
      { from: 2028, text: "Seed round" },
      { from: 2029, to: 2030, text: "Insurance and advances" },
      { from: 2031, to: 2034, text: "Our own payment licence" },
      { from: 2035, text: "Every payment in the Wallet" },
    ],
  },
  {
    name: "Started by an agent",
    tone: "share",
    items: [
      { from: 2029, text: "15%" },
      { from: 2030, text: "30%" },
      { from: 2035, text: "More than 60%" },
    ],
  },
];

/** Bookings on a log scale, as a share of the chart's height: 10^6.5 at the foot, 10^10 at the top. */
const heightOf = (value: number) => ((Math.log10(value) - 6.5) / 3.5) * 100;
/** A year's centre, as a share of the chart's width. */
const centreOf = (year: number) => ((year - YEARS[0] + 0.5) / YEARS.length) * 100;

function Roadmap() {
  const line = BOOKINGS.map((b, i) => `${i ? "L" : "M"} ${centreOf(b.year)} ${100 - heightOf(b.value)}`).join(" ");
  return (
    // Out of the tab order: the drawing is hidden from screen readers, its text alternative says it all.
    <div className="mv-road-scroll" tabIndex={-1}>
      <div className="mv-road" style={{ "--years": YEARS.length } as CSSProperties}>
        <p className="mv-kicker mv-road-kicker">Bookings a year, targets · log scale</p>
        <p className="mv-road-hint">Scroll sideways for 2035</p>
        <div className="mv-road-chart">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="mv-road-svg">
            <path d={line} className="mv-road-line" vectorEffect="non-scaling-stroke" />
          </svg>
          {BOOKINGS.map((b) => (
            <span
              key={b.year}
              className={b.accent ? "mv-road-point is-accent" : "mv-road-point"}
              style={{ left: `${centreOf(b.year)}%`, bottom: `${heightOf(b.value)}%` }}
            >
              <span className="mv-road-value">
                {b.label[0]}
                <br />
                {b.label[1]}
              </span>
            </span>
          ))}
        </div>
        <ol className="mv-road-years">
          {YEARS.map((year) => (
            <li key={year}>{year}</li>
          ))}
        </ol>
        {TRACKS.map((track) => (
          <div key={track.name} className={`mv-road-track is-${track.tone}`}>
            <p className="mv-road-track-name">{track.name}</p>
            <ul className="mv-road-lane">
              {track.items.map((item) => (
                <li
                  key={item.text}
                  style={{ gridColumn: `${item.from - YEARS[0] + 1} / ${(item.to ?? item.from) - YEARS[0] + 2}` }}
                >
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
