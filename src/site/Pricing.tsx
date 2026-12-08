import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Band, ClosingActions, ComingSoonNote, TakeTourLink, VisualCard } from "./blocks";

/*
 * Pricing (ticket 53, stage 6). Words from docs/site-copy.md, "3. Pricing"; styles in src/styles/pricing.css.
 * A night hero that carries the three plans, How Bash earns with one price split as a bar, Ana's party in
 * reais as the page's one red band, the supplier price list and an open FAQ.
 * Band rhythm: night hero, paper, red, mist, paper, then the night footer.
 * Ana's numbers are written, not computed: they are the Demo's Tour end state (Guardian's tip applied,
 * Casa Amendoeira), as tested in src/event-state/eventState.test.ts (plan R$ 122.500, commission R$ 13.460).
 */

const TALK_TO_US_NOTE =
  "Sales isn't part of this demo. Open Bash to see the organiser's side.";

/** One of the three Bash plans (GLOSSARY "Bash plan"; "Plan" alone is the Event phase). */
type BashPlan = {
  id: string;
  name: string;
  price: ReactNode;
  audience: string;
  /** "Everything in Personal, plus:" on the plans that build on another. */
  includes?: string;
  points: string[];
  featured?: boolean;
};

const BASH_PLANS: BashPlan[] = [
  {
    id: "personal",
    name: "Personal",
    price: <span className="plan-price-word">Free</span>,
    audience: "For families, friends and anyone planning their own event.",
    points: [
      "No service fee, ever.",
      "Your agent, the 3D Studio, contracts and the Wallet.",
      "A Guardian on every event: shared under R$ 50.000, named above it.",
      "24/7 ops centre on the night.",
    ],
    featured: true,
  },
  {
    id: "business",
    name: "Business",
    price: (
      <>
        <span className="plan-price-from">from</span>{" "}
        <span className="plan-price-number">R$ 1.500</span>{" "}
        <span className="plan-price-from">a month</span>
      </>
    ),
    audience: "For companies, producers and planners.",
    includes: "Everything in Personal, plus:",
    points: [
      "Negotiated supplier discounts.",
      "Seats, roles and approvals.",
      "Company agents with spending limits.",
      "Invoicing, notas fiscais and exports.",
      "A priority Guardian team that knows your rules.",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: <span className="plan-price-word">Custom</span>,
    audience: "For conventions, festivals, tournaments and large companies.",
    includes: "Everything in Business, plus:",
    points: [
      "A dedicated team of 3 to 10+, led by former big-event organisers.",
      "Permits, zoning and authorities.",
      "Custom contracts, API and MCP access, insurance.",
      "Ops SLA on the day.",
    ],
  },
];

const EARNINGS = [
  {
    name: "Supplier commission.",
    text: "12% of the price. 10% for verified or high-volume suppliers. About 5% on a supplier's own repeat clients, so bringing them to Bash costs little.",
  },
  {
    name: "Ticket fee.",
    text: "0 to 5%, and free when the event already pays Bash another way.",
  },
  {
    name: "Business and Enterprise plans.",
    text: "A subscription or a retainer.",
  },
  {
    name: "Advances and insurance.",
    text: "A monthly rate on money advanced to suppliers; a share of the premium on cover bought at checkout.",
  },
];

/** Who a share of a price goes to: the supplier, or Bash as commission. */
type Recipient = "supplier" | "bash";

/** Ana's figures, written once: the rows and the bar both read them. */
/** The Tour, named for the party this page prices. */
const ANA_TOUR = "Take the tour of Ana's party";

const ANA = {
  plan: "R$ 122.500",
  suppliers: "R$ 109.040",
  supplierCount: 12,
  commission: "R$ 13.460",
};

/** `swatch` ties a row to its part of the bar above; `word` keeps a value that is not a number out of Switzer. */
const ANA_ROWS: {
  label: string;
  value: string;
  note?: string;
  swatch?: Recipient;
  word?: boolean;
}[] = [
  { label: "Ana's plan", value: ANA.plan, note: "R$ 7.500 under budget" },
  { label: "Ana's fee to Bash", value: "R$ 0" },
  {
    label: "Suppliers paid",
    value: "12",
    note: "generator and cleaning came with the venue",
  },
  { label: "Suppliers received", value: ANA.suppliers, swatch: "supplier" },
  {
    label: "Commission suppliers paid Bash",
    value: ANA.commission,
    swatch: "bash",
    note: "10% from the verified venue and buffet, 12% from the rest",
  },
  {
    label: "Her Guardian",
    value: "Named",
    word: true,
    note: "because the event is above R$ 50.000",
  },
];

/** `free` sets the line larger: what costs a supplier nothing. */
const SUPPLIER_PRICES: { item: string; price: string; free?: boolean }[] = [
  { item: "Listing, profile and verification", price: "Free", free: true },
  { item: "3D scan of your venue or gear", price: "Free", free: true },
  {
    item: "Calendar, price rules, quote assistant and crew scheduling",
    price: "Free",
    free: true,
  },
  {
    item: "Commission",
    price:
      "Only on bookings paid through Bash (12%, 10% verified or high volume, about 5% on your own repeat clients)",
  },
  { item: "Advances", price: "From 1.2% a month on the amount advanced" },
];

const FAQ: { question: string; answer: ReactNode }[] = [
  {
    question: "Why is Personal free?",
    answer:
      "Suppliers pay Bash a commission out of their price. It costs them less than chasing quotes and unpaid Pix.",
  },
  {
    question: "Are prices higher on Bash?",
    answer:
      "No. Suppliers charge the same on and off Bash; it is part of being listed.",
  },
  {
    question: "What does the Guardian cost?",
    answer: "Nothing extra. A Guardian is included on every plan.",
  },
  {
    question: "Can I get my money back from the Wallet?",
    answer: "Yes, anything not committed to a signed contract, any time.",
  },
  {
    question: "What if a supplier doesn't show up?",
    answer:
      "The ops centre sends a replacement, and the money for the missing work stays protected.",
  },
  {
    question: "Can my own agent use Bash?",
    answer: (
      <>
        Yes. Give it a Mandate and it books within it. See{" "}
        <Link to="/for-agents">For agents</Link>.
      </>
    ),
  },
  {
    question: "Do I pay to sell tickets?",
    answer:
      "0 to 5%, and nothing when your event already pays Bash another way.",
  },
];

export function Pricing() {
  return (
    <>
      <section className="pricing-hero" aria-labelledby="pricing-title">
        <div className="pricing-hero-inner">
          <h1 id="pricing-title" className="site-display pricing-title">
            Free to plan. Free to party.
          </h1>
          <p className="pricing-lead">
            On Personal you pay suppliers' prices and nothing else. Companies
            and big events choose a plan that fits.
          </p>
          <ul className="plans" aria-label="Bash plans">
            {BASH_PLANS.map((plan) => (
              <li key={plan.id}>
                <BashPlanCard plan={plan} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EarnsBand />
      <AnaBand />
      <SuppliersBand />
      <FaqBand />
    </>
  );
}

function BashPlanCard({ plan }: { plan: BashPlan }) {
  const titleId = `plan-${plan.id}`;
  return (
    <article
      className={["plan", plan.featured ? "plan-featured" : undefined]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={titleId}
    >
      <h2 id={titleId} className="plan-name">
        {plan.name}
      </h2>
      <p className="plan-price">{plan.price}</p>
      <p className="plan-audience">{plan.audience}</p>
      {plan.includes && <p className="plan-includes">{plan.includes}</p>}
      <ul className="plan-points">
        {plan.points.map((point) => (
          <li key={point}>
            <Check size={18} strokeWidth={2} aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
      <div className="plan-action">
        {plan.featured ? (
          <Link to="/sign-in" className="btn btn-primary site-pill">
            Open Bash
          </Link>
        ) : (
          <ComingSoonNote label="Talk to us" note={TALK_TO_US_NOTE} />
        )}
      </div>
    </article>
  );
}

/** One price split as a bar: what the supplier keeps and Bash's commission inside it. */
function SplitBar({
  label,
  total,
  parts,
  showKey = true,
}: {
  label: string;
  total: string;
  /** `inline` labels the segment inside the bar (Ana's statement, critique F24). */
  parts: { who: string; amount: string; share: number; to: Recipient; inline?: string }[];
  /** Off where the rows below already name and price each part (Ana's statement). */
  showKey?: boolean;
}) {
  return (
    <div className="split" role="img" aria-label={label}>
      <p className="split-total" aria-hidden="true">
        {total}
      </p>
      <div className="split-bar" aria-hidden="true">
        {parts.map((part) => (
          <span
            key={part.who}
            className={`split-${part.to}`}
            style={{ flexGrow: part.share }}
          >
            {part.inline && <span className="split-inline">{part.inline}</span>}
          </span>
        ))}
      </div>
      {showKey && (
        <dl className="split-key" aria-hidden="true">
          {parts.map((part) => (
            <div key={part.who} className={`split-key-${part.to}`}>
              <dt>{part.who}</dt>
              <dd>{part.amount}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

function EarnsBand() {
  return (
    <Band
      tone="paper"
      className="band-earns"
      title="How Bash earns."
      lead="Mostly from suppliers, inside the prices you already see. Here is all of it."
    >
      <VisualCard
        className="earns-visual"
        caption="The buffet's price already holds Bash's commission. Ana pays R$ 32.000, as listed."
      >
        <p className="earns-visual-head">
          <span>Buffet</span>
          <span>Sabor de Quintal · verified</span>
        </p>
        <SplitBar
          label="Buffet R$ 32.000 = R$ 28.800 to the supplier + R$ 3.200 to Bash (10%, verified)"
          total="R$ 32.000"
          parts={[
            {
              who: "To the supplier",
              amount: "R$ 28.800",
              share: 90,
              to: "supplier",
            },
            {
              who: "To Bash (10%, verified)",
              amount: "R$ 3.200",
              share: 10,
              to: "bash",
            },
          ]}
        />
      </VisualCard>
      <ul className="price-rows earns-rows">
        {EARNINGS.map((row) => (
          <li key={row.name}>
            <strong>{row.name}</strong> {row.text}
          </li>
        ))}
      </ul>
      <p className="earns-note">
        Suppliers set their own prices and charge the same on and off Bash. You
        never pay a fee on top.
      </p>
    </Band>
  );
}

/**
 * Ana's festa de 15 anos in reais, the page's one red band: the Demo's numbers as a statement. The title, lead and
 * line share the band's left edge, the statement on the right (critique F24); the bar names its two parts inside.
 */
function AnaBand() {
  return (
    <Band
      tone="red"
      className="band-ana"
      title="Ana's party, in reais."
      lead="Sofia's festa de 15 anos. 250 guests in Barra da Tijuca, 14 features, a budget of R$ 130.000, on Personal."
    >
      <figure className="ana-statement">
        <SplitBar
          label={`Ana's plan ${ANA.plan} = ${ANA.suppliers} to ${ANA.supplierCount} suppliers + ${ANA.commission} commission to Bash`}
          total={ANA.plan}
          parts={[
            {
              who: "Suppliers received",
              amount: ANA.suppliers,
              share: 109_040,
              to: "supplier",
              inline: `${ANA.supplierCount} suppliers · ${ANA.suppliers}`,
            },
            {
              who: "Commission to Bash",
              amount: ANA.commission,
              share: 13_460,
              to: "bash",
              inline: "Bash",
            },
          ]}
          showKey={false}
        />
        <dl className="ana-rows">
          {ANA_ROWS.map((row) => (
            <div key={row.label}>
              <dt>
                {row.swatch && (
                  <span
                    className={`ana-swatch split-${row.swatch}`}
                    aria-hidden="true"
                  />
                )}
                {row.label}
              </dt>
              <dd>
                <span
                  className={
                    row.word ? "ana-value ana-value-word" : "ana-value"
                  }
                >
                  {row.value}
                </span>
                {row.note && <span className="ana-note">{row.note}</span>}
              </dd>
            </div>
          ))}
        </dl>
        <figcaption className="ana-caption">
          Sofia's festa · Casa Amendoeira · 21 April 2035
        </figcaption>
      </figure>
      <div className="ana-aside">
        <p className="ana-line">
          Bash's {ANA.commission} commission pays for Juliana, Ana's named
          Guardian, the ops centre on the night and the protection on every
          payment.
        </p>
        <ClosingActions tourLabel={ANA_TOUR} />
      </div>
    </Band>
  );
}

function SuppliersBand() {
  return (
    <Band
      tone="mist"
      className="band-supplier-prices"
      title="For suppliers: pay only when you're paid."
    >
      <dl className="tariff">
        {SUPPLIER_PRICES.map((row) => (
          <div key={row.item} className={row.free ? "tariff-free" : undefined}>
            <dt>{row.item}</dt>
            <dd>{row.price}</dd>
          </div>
        ))}
      </dl>
    </Band>
  );
}

function FaqBand() {
  return (
    <Band
      tone="paper"
      align="end"
      className="band-faq"
      title="Questions about money."
    >
      <dl className="faq">
        {FAQ.map((item) => (
          <div key={item.question}>
            <dt>{item.question}</dt>
            <dd>{item.answer}</dd>
          </div>
        ))}
      </dl>
      <p className="faq-more">
        Still curious? <TakeTourLink label={ANA_TOUR} />
      </p>
    </Band>
  );
}
