import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Band, ClosingActions, TakeTourLink } from "./blocks";
import { StoryObject, type StoryObjectId } from "./StoryObjects";

/*
 * Our story (ticket 54, stage 6). Words from docs/site-copy.md, "4. Our story"; styles in src/styles/story.css.
 * Shaped with Antonio (2026-12-06): a night hero with the 2027 problem, the six cited facts on paper with
 * footnotes, the timeline on mist (the year sticks beside its milestones; big moments carry a coded
 * object), what Bash became as one run of figures on night blue, and the six principles as the page's
 * one red band with the two ways in. No team.
 * Band rhythm: night hero, paper, mist, night, red, then the night footer.
 */

/** The real-world sources, cited as footnotes (links from the founding document's Sources list). */
const SOURCES = [
  {
    id: "abrape",
    name: "Abrape, 2025",
    title: "R$ 141.1 billion projection for 2025",
    url: "https://www.abrape.com.br/abrape-preve-r-141-bilhoes-em-consumo-e-forte-expansao-de-empregos-no-setor-de-eventos-em-2025/",
  },
  {
    id: "cvent",
    name: "Cvent",
    title: "hotel group sales, RFP response statistics",
    url: "https://www.cvent.com/en/blog/hospitality/hotel-group-sales",
  },
  {
    id: "amex",
    name: "Amex GBT",
    title: "Meetings and Events Forecast 2026",
    url: "https://explorer.amexglobalbusinesstravel.com/rs/346-POJ-129/images/ME-Forecast-2026.pdf",
  },
  {
    id: "knot",
    name: "The Knot",
    title: "2026 Real Weddings Study",
    url: "https://www.theknotww.com/press-releases/the-knot-worldwide-unveils-2026-real-weddings-study",
  },
  {
    id: "sympla",
    name: "Sympla and market comparisons",
    title: "Brazilian ticket service fees",
    url: "https://www.tikzet.com/blog/taxa-de-servico-ingressos-brasil/",
  },
  {
    id: "ticketmaster",
    name: "Ticketmaster in ChatGPT, 2026",
    title: "Ticketmaster's app in ChatGPT",
    url: "https://business.ticketmaster.com/ticketmaster-drives-a-new-era-of-ai-powered-event-discovery-with-app-in-chatgpt/",
  },
] as const;

type SourceId = (typeof SOURCES)[number]["id"];

/** A source's footnote number: its place in SOURCES, from 1. */
const noteFor = (id: SourceId) => SOURCES.findIndex((source) => source.id === id) + 1;

/**
 * The 2027 evidence: a figure set large, the sentence from the copy and its source. `word` sets a figure
 * that is not a number in Clash (Switzer only sets numbers).
 */
const FACTS: { figure: string; word?: boolean; text: string; source: SourceId }[] = [
  {
    figure: "R$ 141.1 bn",
    text: "Brazilians were expected to spend R$ 141.1 billion on events in 2025.",
    source: "abrape",
  },
  {
    figure: "62%",
    text: "62% of corporate requests went to one of the first three venues to reply, not the best one.",
    source: "cvent",
  },
  {
    figure: "52% · 69%",
    text: "52% of corporate buyers named inflexible contracts as a problem; 69% said food and drink cost more than expected.",
    source: "amex",
  },
  { figure: "13", text: "In the US, the average wedding needed 13 vendors.", source: "knot" },
  { figure: "10 to 20%", text: "Ticket fees in Brazil ran from 10% to 20%.", source: "sympla" },
  { figure: "In chat", word: true, text: "Assistants had started selling tickets inside chat.", source: "ticketmaster" },
];

type Tag = "Product" | "Market" | "Money" | "Event" | "People";

/**
 * A milestone. The seven with an `object` are the big moments (the ★ lines); `lead` keeps one line in view in a
 * year that has none, so the arc reads without opening anything. The rest fold under "N more in <year>"
 * (critique F27).
 */
type Milestone = { month: string; tag: Tag; text: string; object?: StoryObjectId; lead?: boolean };

/** The timeline, January 2027 to March 2035 (41 milestones; the ★ lines carry an object). */
const TIMELINE: { year: number; milestones: Milestone[] }[] = [
  {
    year: 2027,
    milestones: [
      { month: "Jan", tag: "People", text: "Bash starts in a rented room in Barra da Tijuca with one question: why does a party still run on chats?", object: "chat" },
      { month: "Feb", tag: "Market", text: "50 suppliers and 30 organisers interviewed in Barra and Recreio." },
      { month: "Mar", tag: "Money", text: "A licensed payment partner signs on: event money is protected from day one." },
      { month: "Apr", tag: "Product", text: "A free quote assistant answers requests for 30 casas de festa and buffets." },
      { month: "May", tag: "Product", text: "The first venues are scanned in 3D, by hand, with a phone." },
      { month: "Jun", tag: "Event", text: "The first event paid through Bash: a festa de 15 anos in Recreio, 180 guests, no Pix on trust.", object: "contract" },
      { month: "Sep", tag: "Product", text: "Planner v1: describe the party in your own words, get a plan." },
      { month: "Dec", tag: "Market", text: "Year one: 500 suppliers, 1,000 events, R$ 5 million booked." },
    ],
  },
  {
    year: 2028,
    milestones: [
      { month: "Feb", tag: "Product", text: "Ticketing joins the Wallet: ticket money pays the suppliers." },
      { month: "Apr", tag: "Market", text: "São Paulo opens, supply first." },
      { month: "Jun", tag: "Product", text: "The API and MCP server open. Three days later, the first booking made by an agent: an office lunch for 40 in Pinheiros.", object: "cursor" },
      { month: "Aug", tag: "Event", text: "The first sports event: a beach volleyball cup in Copacabana." },
      { month: "Oct", tag: "Money", text: "Seed round, on bookings and repeat customers." },
      { month: "Dec", tag: "Market", text: "3,000 suppliers, 6,000 events, R$ 40 million booked." },
    ],
  },
  {
    year: 2029,
    milestones: [
      { month: "Mar", tag: "Money", text: "Insurance at checkout: cancellation and rain cover in one tap." },
      { month: "May", tag: "Money", text: "Advances: suppliers are paid before the event on confirmed bookings." },
      { month: "Jul", tag: "Product", text: "The 3D Studio, with feasibility checks for power, exits and capacity, and photoreal renders on request.", object: "venue" },
      { month: "Sep", tag: "People", text: "10,000 completed events; ratings now come only from them." },
      { month: "Nov", tag: "Market", text: "15% of bookings start with an agent." },
    ],
  },
  {
    year: 2030,
    milestones: [
      { month: "Feb", tag: "Event", text: "Rio Open: the fan village's suppliers are booked and paid through Bash.", object: "tennis" },
      { month: "Apr", tag: "Product", text: "Agents book end to end, within the Mandates people give them." },
      { month: "Jun", tag: "Market", text: "Bash runs in every Brazilian state capital." },
      { month: "Sep", tag: "People", text: "The ops centre goes 24/7, with replacements in under an hour in 12 cities." },
      { month: "Dec", tag: "Market", text: "30% of bookings by agents; R$ 500 million booked." },
    ],
  },
  {
    year: 2031,
    milestones: [
      { month: "Mar", tag: "Money", text: "Bash becomes a licensed payment institution.", object: "wallet" },
      { month: "May", tag: "People", text: "Bash Enterprise: a team of former big-event organisers joins." },
      { month: "Aug", tag: "Product", text: "Venues scan themselves: a phone walkthrough becomes a measured twin in minutes." },
      { month: "Oct", tag: "Event", text: "The first major event: a three-day geek convention in São Paulo, 10,000 visitors a day." },
      { month: "Nov", tag: "Market", text: "Buenos Aires and Santiago open." },
    ],
  },
  {
    year: 2032,
    milestones: [
      { month: "Mar", tag: "Product", text: "The shared gear pool: suppliers rent each other's generators, tents and staging." },
      { month: "Jul", tag: "Product", text: "Permits on Bash: the event file goes straight to city hall and the fire department.", lead: true },
      { month: "Oct", tag: "Market", text: "Bogotá and Mexico City open; R$ 2 billion booked in the year." },
    ],
  },
  {
    year: 2033,
    milestones: [
      { month: "Feb", tag: "Event", text: "An ATP Challenger in Florianópolis runs on Bash: courts, stands, food court and 600 crew." },
      { month: "Jun", tag: "Product", text: "Event memory: every event remembers what worked, for next time." },
      { month: "Nov", tag: "People", text: "The 1,000th Guardian.", lead: true },
    ],
  },
  {
    year: 2034,
    milestones: [
      { month: "Mar", tag: "Market", text: "Agents make more than half of all bookings.", lead: true },
      { month: "Jul", tag: "Product", text: "The requirements graph: every supplier checked against the others and the venue before anyone signs." },
      { month: "Dec", tag: "Money", text: "R$ 8 billion booked in the year." },
    ],
  },
  {
    year: 2035,
    milestones: [
      { month: "Jan", tag: "Market", text: "Lisbon opens, Bash's first city in Europe. Madrid, Paris and London are next.", object: "globe" },
      { month: "Feb", tag: "Market", text: "6 in 10 bookings start with an agent." },
      { month: "Mar", tag: "People", text: "110,000 events a year, and every one still has a person who answers for it." },
    ],
  },
];

/**
 * Bash in 2035, as one run of figures (docs/site-copy.md 4.3). Only the figures Home's "Bash today" does not
 * show, so each page owns its numbers (critique F10).
 */
const BECAME: { figure: string; label: string }[] = [
  { figure: "21,000", label: "venue twins" },
  { figure: "32 cities", label: "in 6 countries" },
  { figure: "1,400", label: "Guardians" },
];

const PRINCIPLES: { name: string; text: string }[] = [
  {
    name: "Agents are the main buyers.",
    text: "Most events now start with an agent. We build the place where an agent can finish the job.",
  },
  {
    name: "Physical work stays physical.",
    text: "Planning is nearly free. Stages, power, food and security still need people and gear, so that is where we put our care.",
  },
  {
    name: "Trust needs history.",
    text: "Ratings come only from paid, completed events. They can't be bought or copied.",
  },
  {
    name: "Money is the glue.",
    text: "When deposits, tickets and payouts run through one Wallet, everyone is protected and the event stays whole.",
  },
  {
    name: "Seeing is selling.",
    text: "Nobody should pay for a party they can't see. Every venue gets a twin.",
  },
  {
    name: "People still want a person.",
    text: "AI scales the work. It doesn't replace someone who answers for it.",
  },
];

export function OurStory() {
  return (
    <>
      <section className="story-hero" aria-labelledby="story-title">
        <div className="story-hero-inner">
          <h1 id="story-title" className="site-display story-title">
            Events were the last thing still built on trust and WhatsApp.
          </h1>
          <p className="story-lead">
            In 2027, a 300-person party in Rio meant three to five quotes for each of nine suppliers, a budget in a
            spreadsheet, deposits sent by Pix on trust and nobody to call when the generator failed at 11 pm. Agents
            could already plan anything in seconds. They had nowhere to make it real.
          </p>
          <PhoneChat2027 />
        </div>
      </section>

      <EvidenceBand />
      <TimelineBand />
      <BecameBand />
      <PrinciplesBand />
    </>
  );
}

/**
 * The hero's object (critique F26): a 2027 organiser's phone, one group chat with the suppliers: a quote as a
 * PDF, a haggle, a sinal sent by Pix on trust, and the generator at 23:04 with nobody to call. A generic chat in
 * Bash's own colours, no real app's look.
 */
const CHAT_2027: { from?: string; text: string; file?: string; time: string }[] = [
  { from: "Buffet", text: "Quote attached. Valid until Friday.", file: "orcamento_v3.pdf", time: "14:02" },
  { text: "Can you do R$ 95 a head?", time: "14:10" },
  { from: "DJ", text: "Send the sinal by Pix today to hold the date.", time: "16:41" },
  { text: "Sent. Receipt below.", file: "comprovante_pix.jpg", time: "16:45" },
  { from: "Venue", text: "The generator's down. Who do we call?", time: "23:04" },
];

function PhoneChat2027() {
  return (
    <figure
      className="story-phone"
      role="img"
      aria-label="A phone in 2027: one group chat for a party's nine suppliers. The buffet sends a quote as a PDF, the organiser haggles, the DJ asks for the sinal by Pix, the organiser sends a receipt, and at 23:04 the venue writes: the generator's down, who do we call? 47 messages unread."
    >
      <div className="story-phone-screen" aria-hidden="true">
        <p className="story-phone-head">
          <strong>Festa 15 anos · suppliers</strong>
          <span>9 suppliers, 1 organiser</span>
        </p>
        <ol className="story-chat">
          {CHAT_2027.map((message) => (
            <li key={message.time} className={message.from ? "story-chat-in" : "story-chat-out"}>
              {message.from && <span className="story-chat-from">{message.from}</span>}
              {message.text}
              {message.file && <span className="story-chat-file">{message.file}</span>}
              <span className="story-chat-time">{message.time}</span>
            </li>
          ))}
        </ol>
        <p className="story-phone-unread">47 unread</p>
      </div>
    </figure>
  );
}

/** The 2027 problem in six cited facts, the closing line, then the footnotes. */
function EvidenceBand() {
  return (
    <Band tone="paper" className="band-evidence">
      <h2 className="visually-hidden">The 2027 problem, in numbers</h2>
      <ul className="facts">
        {FACTS.map((fact) => (
          <li key={fact.source}>
            <span className={fact.word ? "fact-figure fact-figure-word" : "fact-figure"} aria-hidden="true">
              {fact.figure}
            </span>
            <p className="fact-text">
              {fact.text}
              <sup className="fact-note">
                <span className="visually-hidden">Source </span>
                {noteFor(fact.source)}
              </sup>
            </p>
          </li>
        ))}
      </ul>
      <p className="evidence-close">
        Most of the pain was never finding a supplier. <span>It was everything after: committing, paying, and someone answering for it.</span>
      </p>
      <Link to="/founding-memo" className="story-memo-link">
        The whole case, as the founders wrote it in January 2027: read the Founding memo
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
      <ol className="sources" aria-label="Sources">
        {SOURCES.map((source) => (
          <li key={source.url}>
            {source.name}:{" "}
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.title}
            </a>
          </li>
        ))}
      </ol>
    </Band>
  );
}

/**
 * January 2027 to 2035: each year sticks beside its milestones while they scroll by. A year shows its big moments
 * (or its lead line) and folds the rest under "N more in <year>"; opened, they take their places in date order.
 */
function TimelineBand() {
  return (
    <Band tone="mist" className="band-timeline" title="From one room in Barra to 32 cities.">
      <div className="timeline">
        {TIMELINE.map(({ year, milestones }) => (
          <TimelineYear key={year} year={year} milestones={milestones} />
        ))}
      </div>
    </Band>
  );
}

const inView = (milestone: Milestone) => Boolean(milestone.object || milestone.lead);

function TimelineYear({ year, milestones }: { year: number; milestones: Milestone[] }) {
  const [open, setOpen] = useState(false);
  const folded = milestones.filter((milestone) => !inView(milestone)).length;
  const listId = `milestones-${year}`;
  return (
    <section className="timeline-year" aria-labelledby={`year-${year}`}>
      <h3 id={`year-${year}`} className="timeline-year-label">
        {year}
      </h3>
      <div className="timeline-year-body">
        <ol id={listId} className="milestones">
          {milestones.map((milestone) => (
            <li
              key={milestone.month}
              className={milestone.object ? "milestone milestone-big" : "milestone"}
              hidden={!open && !inView(milestone)}
            >
              <span className="milestone-month">
                <span className="visually-hidden">{year} </span>
                {milestone.month}
              </span>
              <span className="milestone-tag">{milestone.tag}</span>
              <p className="milestone-text">
                {milestone.object && <span className="visually-hidden">Big moment: </span>}
                {milestone.text}
              </p>
              {milestone.object && <StoryObject id={milestone.object} />}
            </li>
          ))}
        </ol>
        {folded > 0 && (
          <button type="button" className="timeline-more" aria-expanded={open} aria-controls={listId} onClick={() => setOpen(!open)}>
            {open ? `Fewer in ${year}` : `${folded} more in ${year}`}
          </button>
        )}
      </div>
    </section>
  );
}

/** What Bash became: its figures as one run of type, figures in white, words in mist. */
function BecameBand() {
  return (
    <Band tone="night" align="end" className="band-became" title="What Bash became.">
      <ul className="became">
        {BECAME.map((item) => (
          <li key={item.figure}>
            <strong>{item.figure}</strong> {item.label}
          </li>
        ))}
      </ul>
    </Band>
  );
}

/** The six principles, the page's one red band, with the two ways in. */
function PrinciplesBand() {
  return (
    <Band tone="red" className="band-principles" title="What we believe.">
      <ul className="principles">
        {PRINCIPLES.map((principle) => (
          <li key={principle.name}>
            <h3>{principle.name}</h3>
            <p>{principle.text}</p>
          </li>
        ))}
      </ul>
      <ClosingActions className="principles-actions" />
    </Band>
  );
}
