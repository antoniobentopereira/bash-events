import type { CSSProperties } from "react";
import { ArrowDown, BadgeCheck, Mic, Play, Sparkles } from "lucide-react";
import gardenPhoto from "../assets/photos/venue-jardins-palacete-1-640.webp";
import { VisualCard, useReveal } from "./blocks";

/*
 * "Your agent drafts it" (Home, ticket 50): an idealised 2035 Bash screen, coded for the Site only (not a
 * Demo screen). A voice note unfolds into the plan the agent drafted. When it scrolls into view the plan
 * builds once (about 2 s; styles in src/styles/home.css); under reduced motion it is simply there.
 */

/** The agent's plan: 11 features, every pick Bash's Choice, adding up to R$136,400 of a R$140,000 budget. */
const FEATURES = [
  { feature: "Venue", supplier: "Casa Paineira", price: 32_000 },
  { feature: "Catering", supplier: "Quinta Cozinha", price: 41_000 },
  { feature: "Bar", supplier: "Balcão Sereno", price: 12_600 },
  { feature: "Flowers and decor", supplier: "Ateliê Samambaia", price: 11_400 },
  { feature: "Photo and video", supplier: "Luz Lenta", price: 9_800 },
  { feature: "Band", supplier: "Maré Mansa", price: 8_500 },
  { feature: "Sound and lights", supplier: "Ponto Alto", price: 6_200 },
  { feature: "Cake and sweets", supplier: "Doce Ofício", price: 5_800 },
  { feature: "Coordinator", supplier: "Fio da Meada", price: 4_100 },
  { feature: "Celebrant", supplier: "Palavra Dada", price: 3_200 },
  { feature: "Guest shuttle", supplier: "Ladeira Vans", price: 1_800 },
];

const BUDGET = 140_000;
const TOTAL = FEATURES.reduce((sum, row) => sum + row.price, 0);

/** Site money, as the copy doc writes it: "R$136,400". */
const money = (amount: number) => `R$${amount.toLocaleString("en-US")}`;

const VOICE_WAVE_HEIGHTS = [6, 12, 20, 14, 24, 18, 10, 22, 28, 16, 12, 20, 26, 14, 8, 18, 24, 12, 16, 22, 10, 14, 20, 8];

export function AgentDraftVisual() {
  const ref = useReveal<HTMLElement>();
  return (
    <VisualCard className="agent-visual" ref={ref}>
      <div
        role="img"
        aria-label={`A voice note asking for a wedding for 150 in Santa Teresa becomes a plan drafted by the agent: Casa Paineira, free on 28 September, ${FEATURES.length} features, all Bash's Choice, ${money(TOTAL)} of a ${money(BUDGET)} budget, waiting for review.`}
      >
        <div className="agent-visual-inner" aria-hidden="true">
          <div className="agent-voice">
            <p className="agent-voice-label">
              <Mic size={14} />
              Voice note to your agent · 0:12
            </p>
            <div className="agent-voice-bubble">
              <span className="agent-voice-play">
                <Play size={14} />
              </span>
              <span className="agent-voice-wave">
                {VOICE_WAVE_HEIGHTS.map((height, i) => (
                  <span key={i} style={{ height }} />
                ))}
              </span>
              <p className="agent-voice-text">"A wedding for 150 in Santa Teresa, late September, garden feel, around R$140k."</p>
            </div>
          </div>

          <p className="agent-sent">
            <ArrowDown size={14} />
            Sent to Bash by your agent · plan back in 40 s
          </p>

          <div className="agent-plan">
            <p className="agent-plan-banner">
              <Sparkles size={16} />
              Drafted by your agent, please review
            </p>

            <div className="agent-plan-head">
              <p className="agent-plan-title">Wedding for 150</p>
              <p className="agent-plan-meta">Santa Teresa, Rio · Friday 28 September 2035</p>
            </div>

            <div className="agent-venue">
              <img src={gardenPhoto} alt="" width={640} height={400} loading="lazy" decoding="async" />
              <div className="agent-venue-text">
                <p className="agent-venue-name">Casa Paineira</p>
                <p className="agent-venue-why">Garden for 150 · 4.9 from 86 paid weddings</p>
                <span className="agent-free">28 Sep free</span>
              </div>
            </div>

            <div className="agent-features">
              <p className="agent-features-head">
                <span>{FEATURES.length} features</span>
                <span className="agent-choice">
                  <BadgeCheck size={14} />
                  All Bash's Choice
                </span>
              </p>
              <ul className="agent-feature-list">
                {FEATURES.map((row, i) => (
                  <li key={row.feature} style={{ "--i": i } as CSSProperties}>
                    <BadgeCheck size={14} className="agent-feature-mark" />
                    <span className="agent-feature-text">
                      <span className="agent-feature-name">{row.feature}</span>
                      <span className="agent-feature-supplier">{row.supplier}</span>
                    </span>
                    <span className="agent-feature-price">{money(row.price)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="agent-budget">
              <p className="agent-budget-line">
                <span>
                  <strong className="agent-number">{money(TOTAL)}</strong> of <span className="agent-number">{money(BUDGET)}</span>
                </span>
                <span className="agent-budget-left">{money(BUDGET - TOTAL)} to spare</span>
              </p>
              <span className="agent-budget-track">
                <span className="agent-budget-fill" style={{ "--share": TOTAL / BUDGET } as CSSProperties} />
              </span>
            </div>

            <div className="agent-actions">
              <span className="agent-action agent-action-main">Review the plan</span>
              <span className="agent-action">Change something</span>
            </div>
          </div>
        </div>
      </div>
    </VisualCard>
  );
}
