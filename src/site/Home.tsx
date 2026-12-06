import { Link } from "react-router-dom";
import { AgentDraftVisual } from "./AgentDraft";
import { ArchedCard, Band, TakeTourLink } from "./blocks";
import { FilmBand } from "./FilmBand";
import { HeroStage } from "./HeroStage";

/*
 * The Site's Home (stage 6). Words from docs/site-copy.md, "1. Home"; styles in src/styles/home.css.
 * Ticket 50 builds the first half: hero, arched card, film, brand line, the agent drafts it.
 */
export function SiteHome() {
  return (
    <>
      <section className="site-hero">
        <div className="hero-world" aria-hidden="true">
          <HeroStage />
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
      <ul className="agent-points">
        {AGENT_POINTS.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <AgentDraftVisual />
    </Band>
  );
}
