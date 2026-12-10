import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Link } from "react-router-dom";
import { Bot, Store, UserRound, type LucideIcon } from "lucide-react";
import { Band, ClosingActions, ComingSoonNote, goToBandTitle, useScrollFrame } from "./blocks";
import { BookVisual, PayVisual, PlanVisual, RunVisual, SuppliersVisual, WrapUpVisual } from "./PhaseVisuals";

/*
 * How it works (ticket 52, stage 6). Words from docs/site-copy.md, "2. How it works"; styles in
 * src/styles/how.css. A night hero with the 12 steps grouped by Event phase, a phase rail that marks the
 * phase being read (from 60rem the hero's rail of phases turns into it, at the left, as the hero leaves), five
 * phase bands (words on one side, one coded visual on the other, alternating), then the suppliers band as the
 * page's one red band.
 * Band rhythm: night hero, paper, mist, paper, night, mist, red, then the night footer.
 */

/** A product capability (the copy doc's "features"; not an Event feature). */
type Capability = { name: string; text: string };
type Phase = {
  id: string;
  name: string;
  steps: string[];
  title: string;
  features: Capability[];
  who: { agent: string; guardian: string; suppliers: string };
  tone: "paper" | "mist" | "night";
  visual: ReactNode;
};

const PHASES: Phase[] = [
  {
    id: "plan",
    name: "Plan",
    steps: ["Brief", "Plan", "Design"],
    title: "Plan: from a sentence to a whole event.",
    features: [
      {
        name: "Brief from anything.",
        text: 'A sentence, a voice note, a moodboard, last year\'s event or just a budget. Bash turns intent into supplier requirements: "elite open bar" becomes a spirits list, a bartender count and the ice.',
      },
      { name: "Date intelligence.", text: "Which dates are free, which cost less, and what else is on in the city that weekend." },
      { name: "3D Studio, with photoreal renders on request.", text: "Your event in a measured twin of the venue, at the hour it happens." },
      { name: "Feasibility checks.", text: "Power per circuit, exits, capacity, floor load, sound coverage and a neighbour-noise check, before anyone signs." },
      { name: "Crowd flow simulation.", text: "Watch 250 guests arrive, queue at the bar and leave; move the bar if the line blocks an exit." },
    ],
    who: { agent: "Drafts the plan and the budget.", guardian: "Reviews it and flags what the agent missed.", suppliers: "Comment on the 3D model." },
    tone: "paper",
    visual: <PlanVisual />,
  },
  {
    id: "book",
    name: "Book",
    steps: ["Hold", "Contract"],
    title: "Book: no chats, no PDFs.",
    features: [
      {
        name: "Agent-to-agent negotiation.",
        text: "Your agent talks to the venue's and suppliers' agents, inside the Mandate you set: a spending limit, what it may sign, what always needs you.",
      },
      {
        name: "The requirements graph.",
        text: "Every supplier is checked against the others and the venue: the sound needs 40 A, the venue gives 63 A; the cake table needs shade at 15:00.",
      },
      {
        name: "One signature, plain language.",
        text: "Standard contracts for each supplier type, summarised in a page you can read. Suppliers confirm on Bash; some ask for a sinal, paid up front to hold the date.",
      },
      { name: "Change orders that cascade.", text: "12 fewer guests: catering, chairs and transport adjust in every contract at once." },
    ],
    who: { agent: "Negotiates and prepares the contracts.", guardian: "Checks anything unusual.", suppliers: "Confirm and countersign." },
    tone: "mist",
    visual: <BookVisual />,
  },
  {
    id: "pay",
    name: "Pay",
    steps: ["Fund", "Sell", "Pay"],
    title: "Pay: money held safely until the work is done.",
    features: [
      { name: "Protected Wallet.", text: "One deposit; payments leave on the contract's milestones. Withdraw what isn't committed, any time." },
      { name: "Chip in.", text: "Family and friends add money by link, with a note. The couple sees who gave what." },
      { name: "Insurance at checkout.", text: "Cancellation, rain and liability cover, bound with the booking." },
      { name: "Ticketing in the same Wallet.", text: "Batches, promoters, meia-entrada rules; ticket money pays the suppliers." },
    ],
    who: { agent: "Schedules the payments.", guardian: "Mediates if a payment is disputed.", suppliers: "See committed money before they buy stock." },
    tone: "paper",
    visual: <PayVisual />,
  },
  {
    id: "run",
    name: "Run",
    steps: ["Run"],
    title: "Run: the night is covered.",
    features: [
      { name: "Live run sheet.", text: "Minute by minute, shared with every supplier, with live arrival: you see the buffet van 6 minutes out." },
      {
        name: "24/7 ops centre.",
        text: "Watches every event live. A supplier late or a generator down: a replacement is on the way, from a backup network that is already booked.",
      },
      { name: "Guest concierge.", text: "Guests ask the event's assistant where to park, what's vegetarian, when the valsa starts." },
      { name: "QR check-in.", text: "Phones at the door, a live count, meia-entrada checked for ticketed events." },
    ],
    who: { agent: "Keeps the run sheet current.", guardian: "Handles exceptions, with the ops centre.", suppliers: "Check in and follow the sheet." },
    tone: "night",
    visual: <RunVisual />,
  },
  {
    id: "wrap-up",
    name: "Wrap up",
    steps: ["Finalise", "Learn", "Repeat"],
    title: "Wrap up: closed, rated, remembered.",
    features: [
      {
        name: "Proof of delivery.",
        text: "Photos, check-ins and timestamps close each milestone. Disputes are protected: money stays held while the Guardian mediates under the contract.",
      },
      { name: "Ratings that can't be faked.", text: "Only from paid, completed events, on punctuality, quality and communication." },
      { name: "Plan it again.", text: "Clone the event, rebook the same suppliers, or scale it up." },
      { name: "Event memory.", text: "What worked, what ran out, who people loved: kept for next time, yours and nobody else's." },
    ],
    who: { agent: "Reconciles and exports.", guardian: "Closes the event.", suppliers: "Get paid and rated." },
    tone: "mist",
    visual: <WrapUpVisual />,
  },
];

/** Where each phase's steps start in the 12 (1-based). */
const FIRST_STEP = PHASES.map((_, i) => 1 + PHASES.slice(0, i).reduce((sum, phase) => sum + phase.steps.length, 0));
const STEP_COUNT = PHASES.reduce((sum, phase) => sum + phase.steps.length, 0);

const WHO: { key: keyof Phase["who"]; label: string; Icon: LucideIcon }[] = [
  { key: "agent", label: "Agent", Icon: Bot },
  { key: "guardian", label: "Guardian", Icon: UserRound },
  { key: "suppliers", label: "Suppliers", Icon: Store },
];

export function HowItWorks() {
  const heroRail = useRef<HTMLOListElement>(null);
  return (
    <>
      <section className="how-hero" aria-labelledby="how-title">
        <div className="how-hero-inner">
          <h1 id="how-title" className="site-display how-title">
            How an event happens on Bash.
          </h1>
          <p className="how-lead">
            Five phases, from the first idea to the last payment. Your agent does the work, suppliers deliver, and a Guardian answers for
            it all the way.
          </p>
          <StepsByPhase listRef={heroRail} />
        </div>
      </section>

      <div className="how-phases">
        <PhaseRail heroRail={heroRail} />
        {PHASES.map((phase, i) => (
          <PhaseBand key={phase.id} phase={phase} index={i} />
        ))}
      </div>

      <SuppliersBand />
    </>
  );
}

/**
 * The 12 steps of an event, grouped under the five Event phases: the map of the page. From 60rem it is the hero's
 * object, a rail of the five phases in the right half (critique F26); each phase's name goes to its band.
 */
function StepsByPhase({ listRef }: { listRef: RefObject<HTMLOListElement | null> }) {
  return (
    <ol ref={listRef} className="how-steps" aria-label={`The ${STEP_COUNT} steps of an event, by phase`}>
      {PHASES.map((phase, i) => (
        <li key={phase.id} className="how-steps-phase" style={{ flexGrow: phase.steps.length }}>
          <button type="button" className="how-steps-name" onClick={() => goToBandTitle(`#${phase.id}`)}>
            {phase.name}
          </button>
          <ol className="how-steps-steps" start={FIRST_STEP[i]}>
            {phase.steps.map((step, j) => (
              <li key={step}>
                <span className="how-steps-number">{FIRST_STEP[i] + j}</span> {step}
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

/** The phase band crossing the middle of the viewport, or null above the first one. */
function useCurrentPhase() {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
          // Scrolling back up above the first band clears the mark.
          else if (entry.target.id === PHASES[0].id && entry.boundingClientRect.top > 0) setCurrent(null);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const phase of PHASES) {
      const band = document.getElementById(phase.id);
      if (band) observer.observe(band);
    }
    return () => observer.disconnect();
  }, []);
  return current;
}

/** Clamp to 0..1. */
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
/** Ease in and out (smoothstep), so the morph starts and lands softly. */
const ease = (t: number) => t * t * (3 - 2 * t);

/** The centre and size of a hero rail dot (its `::before`). */
function heroDot(li: Element) {
  const box = li.getBoundingClientRect();
  const dot = getComputedStyle(li, "::before");
  const size = parseFloat(dot.width) || 14;
  return { x: box.left + (parseFloat(dot.left) || 0) + size / 2, y: box.top + (parseFloat(dot.top) || 0) + size / 2, size };
}

/**
 * The phase rail (Antonio, 2026-12-10; replaced the strip that sat over the nav bar). From 60rem it is a vertical
 * rail at the left, vertically centred, beside the five bands. As the hero leaves, the hero's own rail of phases
 * turns into it: each dot and name flies from its place in the hero to its place in the rail, tied to the scroll,
 * and runs back if the reader scrolls up. Below 60rem (and under reduced motion) it simply fades in: below 60rem
 * as a pill just under the nav bar. It marks the phase being read and hides after Wrap up.
 * The motion is written to the DOM each frame (CSS variables and transforms), not through React state.
 */
function PhaseRail({ heroRail }: { heroRail: RefObject<HTMLOListElement | null> }) {
  const current = useCurrentPhase();
  const ref = useRef<HTMLElement>(null);
  useScrollFrame(() => {
    const rail = ref.current;
    const hero = heroRail.current;
    const phases = rail?.parentElement;
    const heroSection = hero?.closest("section");
    if (!rail || !hero || !phases || !heroSection) return;

    const vh = window.innerHeight;
    // 0 while the hero fills the screen, 1 once its foot is up at 30% of the viewport.
    const raw = clamp01((0.8 * vh - heroSection.getBoundingClientRect().bottom) / (0.5 * vh));
    const ended = phases.getBoundingClientRect().bottom < vh * 0.5;
    const morph = window.matchMedia("(min-width: 60rem)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const p = morph ? ease(raw) : raw >= 1 ? 1 : 0;

    rail.dataset.state = ended || p === 0 ? "hidden" : p < 1 ? "morphing" : "docked";
    rail.style.setProperty("--p", String(p));
    hero.style.setProperty("--p", String(p));
    hero.classList.toggle("is-morphing", morph && p > 0 && !ended);

    const items = Array.from(rail.querySelectorAll<HTMLElement>(".how-rail-item"));
    const dots = items.map((item) => item.querySelector<HTMLElement>(".how-rail-dot"));
    const names = items.map((item) => item.querySelector<HTMLElement>(".how-rail-name"));
    // Each dot and name's resting place in the rail, read with no transform on.
    for (const el of [...dots, ...names]) if (el) el.style.transform = "";
    if (!morph || p === 0 || p === 1 || ended) return;

    const dockedDots = dots.map((dot) => dot?.getBoundingClientRect());
    const dockedNames = names.map((name) => name?.getBoundingClientRect());
    const heroItems = Array.from(hero.children);
    const k = 1 - p;
    items.forEach((_, i) => {
      const dot = dots[i];
      const name = names[i];
      const docked = dockedDots[i];
      const dockedName = dockedNames[i];
      const heroItem = heroItems[i];
      const heroName = heroItem?.querySelector(".how-steps-name")?.getBoundingClientRect();
      if (!dot || !name || !docked || !dockedName || !heroItem || !heroName) return;
      const from = heroDot(heroItem);
      const dotScale = 1 + (from.size / docked.width - 1) * k;
      dot.style.transform = `translate(${(from.x - (docked.left + docked.width / 2)) * k}px, ${(from.y - (docked.top + docked.height / 2)) * k}px) scale(${dotScale})`;
      const nameScale = 1 + (heroName.height / dockedName.height - 1) * k;
      name.style.transform = `translate(${(heroName.left - dockedName.left) * k}px, ${(heroName.top - dockedName.top) * k}px) scale(${nameScale})`;
    });
  });

  return (
    <nav ref={ref} className="how-rail" data-state="hidden" aria-label="Event phases">
      <ul>
        {PHASES.map((phase) => (
          <li key={phase.id} className="how-rail-item">
            <button
              type="button"
              className={current === phase.id ? "is-current" : undefined}
              aria-current={current === phase.id ? "location" : undefined}
              onClick={() => goToBandTitle(`#${phase.id}`)}
            >
              <span className="how-rail-dot" aria-hidden="true" />
              <span className="how-rail-name">{phase.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function PhaseBand({ phase, index }: { phase: Phase; index: number }) {
  const first = FIRST_STEP[index];
  const last = first + phase.steps.length - 1;
  return (
    <Band
      id={phase.id}
      tone={phase.tone}
      align={index % 2 ? "end" : "start"}
      className={["band-phase", index % 2 ? "band-phase-mirror" : undefined].filter(Boolean).join(" ")}
      title={phase.title}
    >
      <p className="phase-steps">
        <span className="phase-steps-range">
          {first === last ? `Step ${first}` : `Steps ${first} to ${last}`} of {STEP_COUNT}
        </span>
        <span className="phase-steps-names">{phase.steps.join(", ")}</span>
        <span className="phase-ruler" aria-hidden="true">
          {Array.from({ length: STEP_COUNT }, (_, i) => (
            <span key={i} className={i + 1 >= first && i + 1 <= last ? "is-lit" : undefined} />
          ))}
        </span>
      </p>
      {phase.visual}
      <CapabilityList items={phase.features} moreLabel={`in ${phase.name}`} />
      <dl className="phase-who">
        {WHO.map(({ key, label, Icon }) => (
          <div key={key}>
            <dt>
              <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              {label}
            </dt>
            <dd>{phase.who[key]}</dd>
          </div>
        ))}
      </dl>
    </Band>
  );
}

/** How many features are folded, as a word (index = count). */
const COUNT_WORDS = ["None", "One", "Two", "Three", "Four", "Five"];

/**
 * What Bash does in a phase, as the copy doc lists it: the name in bold, then the line. The first few show; the
 * rest fold under "Two more in Plan" (critique F12: a phase band carried a dozen items at once).
 */
function CapabilityList({ items, shown = 3, moreLabel }: { items: Capability[]; shown?: number; moreLabel: string }) {
  const rest = items.slice(shown);
  const renderItem = (capability: Capability) => (
    <li key={capability.name}>
      <strong>{capability.name}</strong> {capability.text}
    </li>
  );
  return (
    <div className="phase-features">
      <ul>{items.slice(0, shown).map(renderItem)}</ul>
      {rest.length > 0 && (
        <details className="phase-more">
          <summary>
            {COUNT_WORDS[rest.length] ?? rest.length} more {moreLabel}
          </summary>
          <ul>{rest.map(renderItem)}</ul>
        </details>
      )}
    </div>
  );
}

const SUPPLIER_FEATURES: Capability[] = [
  { name: "Calendar sync.", text: "One calendar, kept true for every agent that asks." },
  { name: "Price rules.", text: "Set prices by date, size and distance; quotes come out instantly." },
  { name: "Quote assistant.", text: "Answers requests in minutes, in your voice, from your profile." },
  { name: "Scans and a verified badge.", text: "Bash checks you in person and scans your venue or gear." },
  { name: "Crew scheduling.", text: "Who works which event, with call times from the run sheet." },
  { name: "Advances.", text: "Committed money paid early, before the event." },
  { name: "Shared gear pool.", text: "Rent generators, tents and staging from other suppliers when yours are out." },
];

/** Marcos's side, as the page's one red band: the supplier features, his calendar and the ways in. */
function SuppliersBand() {
  return (
    <Band
      tone="red"
      className="band-phase band-suppliers"
      title="Bash has two sides."
      lead="Suppliers run their business on Bash too: fewer useless quotes, money they can count on and a reputation that only grows."
    >
      <SuppliersVisual />
      <CapabilityList items={SUPPLIER_FEATURES} shown={4} moreLabel="for suppliers" />
      <ClosingActions
        className="suppliers-actions"
        own={
          <ComingSoonNote
            label="Join Bash as a supplier"
            note="The supplier side of Bash is coming soon. Open Bash to see the organiser's side."
          />
        }
      />
    </Band>
  );
}
