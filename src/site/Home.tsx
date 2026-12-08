import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Cake, Landmark, Speaker, Ticket, type LucideIcon } from "lucide-react";
import { AgentDraftVisual } from "./AgentDraft";
import { ArchedCard, Band, BandPoints, ClosingActions, TakeTourLink } from "./blocks";
import { FilmBand } from "./FilmBand";
import { GuardianThreadVisual } from "./GuardianThread";
import { HeroStage } from "./HeroStage";
import { StudioVisual } from "./StudioFrame";
import { WalletFlowVisual } from "./WalletFlow";

// The Hero world and GSAP are their own chunk, fetched only by the Site Home; the still stage shows meanwhile,
// and stays if the chunk cannot be fetched (the page must never go blank for its picture).
const HeroWorld = lazy(() => import("./heroWorld/HeroWorld").catch(() => ({ default: () => <HeroStage /> })));

/*
 * The Site's Home (stage 6). Words from docs/site-copy.md, "1. Home"; styles in src/styles/home.css.
 * Ticket 50 built the first half (hero, arched card, film, brand line, the agent drafts it); ticket 51 the
 * second (3D Studio, money, Guardian, who uses Bash, numbers, the closing red band).
 * Band rhythm: night, mist, paper, night, paper, night, paper, mist, paper, mist, red, then the night footer.
 */
export function SiteHome() {
  return (
    <>
      <section className="site-hero">
        {/* The picture is decorative (its parts are aria-hidden); only the Hero world's pause button is announced. */}
        <div className="hero-world">
          <Suspense fallback={<HeroStage />}>
            <HeroWorld />
          </Suspense>
        </div>
        <div className="hero-copy">
          <h1 className="site-display hero-headline">
            <span>Think of the event.</span> <span>Bash takes it from there.</span>
          </h1>
          <p className="hero-lead">Venues, suppliers, contracts and money in one place, planned by AI and answered for by a person.</p>
          <div className="hero-actions">
            <Link to="/sign-in" className="btn btn-primary site-pill">
              Open Bash
            </Link>
            <TakeTourLink className="btn-on-dark" />
          </div>
        </div>
      </section>

      <ProblemBand />
      <FilmBand />
      <BrandLineBand />
      <AgentBand />
      <StudioBand />
      <MoneyBand />
      <GuardianBand />
      <WhoBand />
      <NumbersBand />
      <ClosingBand />
    </>
  );
}

const BEATS = [
  { title: "AI plans.", text: "Tell Bash what you want, in a sentence or a voice note. Your agent turns it into a full plan, priced from real events." },
  { title: "Bash makes it real.", text: "Verified venues and suppliers, live dates, standard contracts and money held safely until the work is done." },
  { title: "A person answers for it.", text: "Every event has a Guardian: someone with a name, who picks up when it matters." },
];

/** The arched paper card: the problem in one line, then the three beats that answer it. */
function ProblemBand() {
  return (
    <Band tone="mist" className="band-problem">
      <ArchedCard>
        <h2 className="problem-line">
          Your agent can plan any event in seconds. <span>The world it has to hire still runs on chats, PDFs and trust.</span>
        </h2>
        <ol className="problem-beats">
          {BEATS.map((beat) => (
            <li key={beat.title}>
              <h3>{beat.title}</h3>
              <p>{beat.text}</p>
            </li>
          ))}
        </ol>
      </ArchedCard>
    </Band>
  );
}

/** The brand line, as big as the page allows, on night blue. */
function BrandLineBand() {
  return (
    <Band
      tone="night"
      className="band-brandline"
      title={
        <>
          <span>AI plans.</span> <span>Bash makes it real.</span>
        </>
      }
      lead="And a person answers for it."
    />
  );
}

const AGENT_POINTS = [
  "Start from a sentence, a photo, a budget or a venue.",
  "Every pick shows why: fit, ratings from paid events, price.",
  "Change anything; the plan adjusts around it.",
];

function AgentBand() {
  return (
    <Band
      tone="paper"
      className="band-agent"
      title="Your agent drafts it. You decide."
      lead={
        <>
          Say "a wedding for 150 in Santa Teresa, late September, garden feel, around R$140k." Your agent sends the brief to Bash and
          gets back a whole event: a venue with the date free, every supplier it needs, a budget split from thousands of real
          weddings, and a timeline. Nothing is booked until you say so.
        </>
      }
    >
      <BandPoints points={AGENT_POINTS} more={{ to: "/for-agents", label: "How agents book on Bash" }} />
      <AgentDraftVisual />
    </Band>
  );
}

const STUDIO_POINTS = ["Day, sunset or night, from any seat in the room.", "Feasibility checked before anyone signs.", "Suppliers comment on the model, not in a chat."];

/** The 3D Studio on night blue: the words above, the Studio frame across the band below. */
function StudioBand() {
  return (
    <Band
      tone="night"
      className="band-studio"
      title="See the party before you pay for it."
      lead="Every venue on Bash has a venue twin: a measured 3D copy of the real room, with photoreal renders on request. Your event goes in it, with its stage, bar, tables and lights, at the hour it happens. Bash checks what the eye can't: power per circuit, exits, capacity, floor load and where the sound will reach."
    >
      <BandPoints points={STUDIO_POINTS} more={{ to: "/how-it-works", label: "Every phase, step by step" }} />
      <StudioVisual />
    </Band>
  );
}

const MONEY_POINTS = ["Held safely, released on milestones.", "Pay by hand, on a schedule, or let Bash pay for you.", "No Pix on trust. Ever."];

/** Money: the Wallet on the left, the words on the right (mirrors the agent band). */
function MoneyBand() {
  return (
    <Band
      tone="paper"
      align="end"
      className="band-split band-split-mirror band-money"
      title="Money that waits for the work."
      lead="Money goes into the event's Wallet once. It leaves when the work is done: a sinal (paid up front to hold the date), the rest on the milestones in the contract. Suppliers can see their money is there. You can take back what isn't committed, any time. Selling tickets? Ticket money lands in the same Wallet and pays the suppliers."
    >
      <BandPoints points={MONEY_POINTS} more={{ to: "/pricing", label: "How Bash earns" }} />
      <WalletFlowVisual />
    </Band>
  );
}

const GUARDIAN_POINTS = [
  "A named Guardian on events above R$ 50.000; a team on Business and Enterprise.",
  "The ops centre covers nights and weekends.",
  "Included on every plan, Personal too.",
];

/**
 * The Guardian: its strongest sentence as a large two-tone statement, breaking the bands' title-lead-points
 * rhythm once (critique F10; "a person answers for it" is already the brand line's).
 */
function GuardianBand() {
  return (
    <Band
      tone="mist"
      className="band-split band-guardian"
      title={
        <>
          <span>AI does the work.</span> <span>People own the outcome.</span>
        </>
      }
      lead="Every event on Bash has a Guardian who reviews the plan, steps in on exceptions and picks up the phone. On the night, a 24/7 ops centre watches every event live and has a replacement on the way before you notice."
    >
      <BandPoints points={GUARDIAN_POINTS} more={{ to: "/our-story", label: "Why Bash exists" }} />
      <GuardianThreadVisual />
    </Band>
  );
}

/** Who uses Bash, by size: each card leads with its own scale (no shared bar: the units differ, critique F11). */
const PEOPLE: { name: string; line: string; why: string; scale: number; unit: string; Icon: LucideIcon }[] = [
  { name: "Ana, mother.", line: "A festa de 15 anos for 250 guests in Barra.", why: "She sees the party before paying and has one person to call.", scale: 250, unit: "guests", Icon: Cake },
  { name: "Lucas, producer.", line: "Monthly parties for 800 to 2,000 people.", why: "Ticket money pays his suppliers; he sees his margin live.", scale: 2_000, unit: "a night", Icon: Ticket },
  { name: "Fernanda, executive assistant.", line: "Offsites for 150 at a fintech.", why: "Her company agent books them within policy, invoices included.", scale: 150, unit: "people", Icon: Briefcase },
  { name: "Marcos, sound and lighting.", line: "A gear warehouse in Jacarepaguá.", why: "Prepaid bookings instead of 40 quotes a week.", scale: 60, unit: "bookings a year", Icon: Speaker },
  { name: "A convention promoter.", line: "10,000 visitors a day, hundreds of suppliers.", why: "One system for zoning, permits, exhibitors and money.", scale: 10_000, unit: "a day", Icon: Landmark },
];

function WhoBand() {
  return (
    <Band tone="paper" className="band-who" title="Every size, one place." lead="Bash enters by size, not type. The same tools run a backyard birthday and a convention.">
      <ul className="who-cards">
        {PEOPLE.map(({ name, line, why, scale, unit, Icon }) => (
          <li key={name} className="who-card">
            <Icon size={22} strokeWidth={1.5} className="who-icon" aria-hidden="true" />
            <p className="who-scale">
              <span className="who-number">{scale.toLocaleString("en-US")}</span> {unit}
            </p>
            <h3>{name}</h3>
            <p className="who-line">{line}</p>
            <p className="who-why">{why}</p>
          </li>
        ))}
      </ul>
    </Band>
  );
}

const FIGURES = [
  { figure: "R$ 8 billion", label: "booked in 2034" },
  { figure: "110,000", label: "events a year" },
  { figure: "38,000", label: "verified venues and suppliers" },
  { figure: "6 in 10", label: "bookings start with an agent" },
  { figure: "Every event", label: "has a person who answers for it", words: true },
];

function NumbersBand() {
  return (
    <Band tone="mist" className="band-numbers" title="Bash today.">
      <dl className="home-numbers">
        {FIGURES.map((item) => (
          <div key={item.figure} className={item.words ? "numbers-words" : undefined}>
            <dt>{item.figure}</dt>
            <dd>{item.label}</dd>
          </div>
        ))}
      </dl>
    </Band>
  );
}

/** The page's one red band. */
function ClosingBand() {
  return (
    <Band tone="red" className="band-closing" title="Your next event starts here." lead="Open Bash, or take a guided tour through a real party.">
      <ClosingActions />
    </Band>
  );
}
