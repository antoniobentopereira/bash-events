import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Lock, Ticket, WalletCards } from "lucide-react";
import { VisualCard } from "./blocks";

/*
 * "Money that waits for the work" (Home, ticket 51): an idealised 2035 Wallet, coded for the Site only.
 * Lucas's ticketed party for 1,200: ticket money lands in the event's Wallet and pays four suppliers on
 * their milestones (sinal paid, 50% on the night, the rest the morning after). The last tickets sell as it
 * comes into view, so the money in and the margin tick up to their final figures; under reduced motion
 * (or without IntersectionObserver) the final figures are simply there.
 */

const TICKETS = 1_200;
const TICKET_PRICE = 80;
const TICKING_FROM = 1_104;

/** Each supplier's total; the milestones split it 20% sinal, 50% on the night, 30% the morning after. */
const SUPPLIERS = [
  { feature: "Venue", supplier: "Galpão Gamboa", amount: 22_000 },
  { feature: "Sound and lights", supplier: "Ponto Alto", amount: 17_500 },
  { feature: "Security", supplier: "Guarda Leme", amount: 13_800 },
  { feature: "Bar staff and ice", supplier: "Balcão Sereno", amount: 12_300 },
];

const MILESTONES = [
  { name: "Sinal", share: 0.2, paid: true },
  { name: "On the night", share: 0.5, paid: false },
  { name: "Morning after", share: 0.3, paid: false },
];

const COMMITTED = SUPPLIERS.reduce((sum, row) => sum + row.amount, 0);
const SINAL_PAID = SUPPLIERS.reduce((sum, row) => sum + row.amount * MILESTONES[0].share, 0);

/** Site money, as the copy doc writes it: "R$96,000". */
const money = (amount: number) => `R$${Math.round(amount).toLocaleString("en-US")}`;

/** The tickets sold so far: ticks from TICKING_FROM up to TICKETS once the visual is in view. */
function useTicketsSold() {
  const ref = useRef<HTMLElement>(null);
  const [sold, setSold] = useState(TICKETS);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSold(TICKING_FROM);
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setInterval(() => {
          setSold((now) => {
            const next = Math.min(TICKETS, now + 1 + Math.floor(Math.random() * 4));
            if (next === TICKETS) window.clearInterval(timer);
            return next;
          });
        }, 140);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);
  return { ref, sold };
}

export function WalletFlowVisual() {
  const { ref, sold } = useTicketsSold();
  const moneyIn = sold * TICKET_PRICE;
  const margin = moneyIn - COMMITTED;
  return (
    <VisualCard className="wallet-visual" ref={ref}>
      <div
        role="img"
        aria-label={`Lucas's party for ${TICKETS.toLocaleString("en-US")}: every ticket sold at ${money(TICKET_PRICE)}, ${money(TICKETS * TICKET_PRICE)} in the event's Wallet. Four suppliers, ${money(COMMITTED)} in all, each with its sinal paid and the rest held for the night and the morning after. Margin ${money(TICKETS * TICKET_PRICE - COMMITTED)}.`}
      >
        <div className="wallet-inner" aria-hidden="true">
          <div className="wallet-head">
            <p className="wallet-title">Noite Alta #14 · 1,200 people</p>
            <p className="wallet-meta">Galpão Gamboa, Rio · Saturday 13 October 2035</p>
          </div>

          <div className="wallet-flow">
            <div className="wallet-tickets">
              <p className="wallet-label">
                <Ticket size={14} />
                Tickets
              </p>
              <p className="wallet-figure">
                <span className="wallet-number">{sold.toLocaleString("en-US")}</span> of {TICKETS.toLocaleString("en-US")} sold
              </p>
              <span className="wallet-track">
                <span className="wallet-fill" style={{ "--share": sold / TICKETS } as CSSProperties} />
              </span>
            </div>
            <span className="wallet-arrow">
              <ArrowRight size={18} />
            </span>
            <div className="wallet-box">
              <p className="wallet-label">
                <WalletCards size={14} />
                Wallet
              </p>
              <p className="wallet-figure">
                <strong className="wallet-number">{money(moneyIn)}</strong> in
              </p>
              <p className="wallet-note">
                <Lock size={12} />
                {money(COMMITTED - SINAL_PAID)} held for suppliers
              </p>
            </div>
          </div>

          <div className="wallet-suppliers">
            <p className="wallet-suppliers-head">
              <span>Suppliers</span>
              <span className="wallet-auto">Bash pays on milestones</span>
            </p>
            <ul>
              {SUPPLIERS.map((row) => (
                <li key={row.supplier}>
                  <span className="wallet-supplier">
                    <span className="wallet-supplier-name">{row.supplier}</span>
                    <span className="wallet-supplier-feature">{row.feature}</span>
                  </span>
                  <span className="wallet-number wallet-amount">{money(row.amount)}</span>
                  <span className="wallet-milestones">
                    {MILESTONES.map((step) => (
                      <span
                        key={step.name}
                        className={step.paid ? "is-paid" : undefined}
                        style={{ "--share": step.share } as CSSProperties}
                      />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <p className="wallet-key">
              {MILESTONES.map((step) => (
                <span key={step.name} className={step.paid ? "is-paid" : undefined}>
                  {step.name} {Math.round(step.share * 100)}%{step.paid ? ", paid" : ""}
                </span>
              ))}
            </p>
          </div>

          <div className="wallet-margin">
            <span>Your margin, live</span>
            <strong className="wallet-number">{money(margin)}</strong>
          </div>
        </div>
      </div>
    </VisualCard>
  );
}
