import { useEffect, useRef, useState, type CSSProperties } from "react";
import { formatMoney } from "../format";
import {
  AlertTriangle,
  ArrowDownToLine,
  Bot,
  CheckCircle2,
  Clock,
  FileSignature,
  HandCoins,
  Heart,
  Lightbulb,
  Lock,
  QrCode,
  Radio,
  Repeat,
  ShieldCheck,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { VisualCard, useReveal } from "./blocks";
import { Box, Drum, iso } from "./StudioFrame";
import { IsoMaterials, isoFill } from "./isoMaterials";
import festaStill from "../assets/site/scale-festa.webp";

/*
 * The coded 2035 visuals of How it works (ticket 52), one per Event phase and one for the suppliers band.
 * Idealised screens for the Site only, at Platform size. Each is one role="img" with a full description and
 * builds once as it scrolls into view (useReveal); under reduced motion it is simply there.
 * Styles in src/styles/how.css.
 */


/* --- Plan: Ana's festa de 15 anos, feasibility checks beside the venue --- */

/*
 * The venue is a still of the Hero world's festa (Home's scale strip uses the same one, made by
 * scripts/hero-stills.mjs; critique F7): the Plan shows the party the Home hero builds. The neighbours' ring and
 * tag sit on the still at percentages, past the right wall behind the DJ's speakers: set by eye on this still, so
 * check them again whenever scripts/hero-stills.mjs re-makes it.
 */
const PLAN_NOISE = { left: "86%", top: "30%" };
const PLAN_NOISE_TAG = { left: "76%", top: "9%" };

const PLAN_CHECKS = [
  { label: "Exits: 4 of 4 clear", detail: "Crowd flow at 250 guests" },
  { label: "Floor load OK", detail: "Stage and dance floor, 3.1 of 5 kN/m²" },
  { label: "Power: 31 A of 40 A", detail: "Sound and lights circuit" },
  { label: "Capacity: 250 of 280", detail: "Seated with dance floor" },
];

export function PlanVisual() {
  const ref = useReveal<HTMLElement>();
  return (
    <VisualCard className="how-visual how-plan" ref={ref}>
      <div
        role="img"
        aria-label="Feasibility checks for Ana's festa de 15 anos at Casa Amendoeira, beside a drawing of the party in the room: plum carpet, parquet dance floor, round tables, the bar and the DJ under three moving lights. Four checks pass: exits 4 of 4 clear, floor load OK, power 31 of 40 amps, capacity 250 of 280. One warning: sound reaches the neighbours at 52 decibels after 22:00; turn the speakers 15 degrees."
      >
        <div className="how-visual-inner" aria-hidden="true">
          <div className="how-head">
            <p className="how-title-line">Ana's 15 anos · Casa Amendoeira</p>
            <p className="how-meta">Feasibility · 250 guests · Sat 21 Apr, 20:00</p>
          </div>
          <div className="how-plan-body">
            <div className="how-plan-stage">
              <img src={festaStill} alt="" width={720} height={450} loading="lazy" decoding="async" />
              <span className="how-plan-noise" style={PLAN_NOISE}>
                <span className="how-plan-noise-ring" />
              </span>
              <span className="how-plan-tag" style={PLAN_NOISE_TAG}>
                Neighbours · 52 dB
              </span>
            </div>
            <ul className="how-checks">
              {PLAN_CHECKS.map((check, i) => (
                <li key={check.label} style={{ "--i": i } as CSSProperties}>
                  <CheckCircle2 size={16} />
                  <span>
                    <strong>{check.label}</strong>
                    {check.detail}
                  </span>
                </li>
              ))}
              <li className="how-check-warn" style={{ "--i": PLAN_CHECKS.length } as CSSProperties}>
                <AlertTriangle size={16} />
                <span>
                  <strong>Sound reaches the neighbours at 52 dB after 22:00</strong>
                  Turn the speakers 15°
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </VisualCard>
  );
}

/* --- Book: Fernanda's offsite, an agent-to-agent thread, then one page and one signature --- */

const BOOK_THREAD = [
  { from: "Your agent", text: "150 people, 14 and 15 Oct, plenary and 4 breakout rooms. Offer: R$ 140.000.", ours: true },
  { from: "Casa Arpoador's agent", text: "Counter-offer: R$ 152.000 with AV in every room." },
  { from: "Your agent", text: "R$ 148.000 with AV, breakfast both days.", ours: true },
  { from: "Casa Arpoador's agent", text: "Agreed." },
];

const BOOK_SUPPLIERS = [
  { feature: "Venue", supplier: "Casa Arpoador", amount: 148_000 },
  { feature: "Catering", supplier: "Mesa Farta", amount: 61_200 },
  { feature: "AV and sound", supplier: "Ponto Alto", amount: 24_500 },
  { feature: "Facilitation", supplier: "Roda Viva", amount: 22_000 },
  { feature: "Transport", supplier: "Rota Sul", amount: 18_900 },
  { feature: "Welcome kits", supplier: "Feito à Mão", amount: 9_600 },
  { feature: "Photography", supplier: "Luz de Domingo", amount: 6_800 },
];

const MANDATE = 420_000;
const BOOK_TOTAL = BOOK_SUPPLIERS.reduce((sum, row) => sum + row.amount, 0);

export function BookVisual() {
  const ref = useReveal<HTMLElement>();
  return (
    <VisualCard className="how-visual how-book" ref={ref}>
      <div
        role="img"
        aria-label={`Fernanda's offsite for 150. Her company's agent negotiates with the venue's agent: an offer of R$ 140.000, a counter-offer of R$ 152.000, agreed at R$ 148.000, accepted within the Mandate's R$ 420.000. Then a one-page summary of seven suppliers, ${formatMoney(BOOK_TOTAL)} in all, on standard contracts, with one line to sign them all.`}
      >
        <div className="how-visual-inner" aria-hidden="true">
          <div className="how-head">
            <p className="how-title-line">Leadership offsite · 150 people</p>
            <p className="how-meta">Fernanda Reis · Agent for Pago Fácil · 14 and 15 Oct</p>
          </div>

          <ol className="how-thread">
            {BOOK_THREAD.map((message, i) => (
              <li key={i} className={message.ours ? "is-ours" : undefined} style={{ "--i": i } as CSSProperties}>
                <span className="how-thread-from">
                  {message.ours && <Bot size={12} />}
                  {message.from}
                </span>
                <span className="how-thread-text">{message.text}</span>
              </li>
            ))}
          </ol>

          <div className="how-mandate">
            <p>
              <ShieldCheck size={16} />
              <strong>Accepted within Mandate:</strong> <span className="how-number">{formatMoney(148_000)}</span> of{" "}
              <span className="how-number">{formatMoney(MANDATE)}</span>
            </p>
            <span className="how-mandate-track">
              <span style={{ "--share": 148_000 / MANDATE } as CSSProperties} className="how-mandate-venue" />
            </span>
          </div>

          <div className="how-summary">
            <p className="how-summary-head">
              <span>Contract summary · 7 suppliers</span>
              <span className="how-summary-plain">Standard contracts, one page</span>
            </p>
            <ul>
              {BOOK_SUPPLIERS.map((row) => (
                <li key={row.supplier}>
                  <span className="how-summary-name">{row.supplier}</span>
                  <span className="how-summary-feature">{row.feature}</span>
                  <span className="how-number">{formatMoney(row.amount)}</span>
                </li>
              ))}
            </ul>
            <p className="how-sign">
              <FileSignature size={16} />
              <span className="how-sign-line">Sign all 7 · {formatMoney(BOOK_TOTAL)}</span>
              <span className="how-sign-button">Sign all</span>
            </p>
          </div>
        </div>
      </div>
    </VisualCard>
  );
}

/* --- Pay: a wedding Wallet, a chip in landing, milestones and the insurance --- */

const PAY_MILESTONES = [
  { name: "Venue sinal", supplier: "Casarão Santa Teresa", amount: 9_600, state: "Paid" },
  { name: "Buffet sinal", supplier: "Mesa Farta", amount: 7_800, state: "Paid" },
  { name: "Venue balance", supplier: "Casarão Santa Teresa", amount: 38_400, state: "Due 21 Sep" },
  { name: "Buffet balance", supplier: "Mesa Farta", amount: 31_200, state: "Due 21 Sep" },
  { name: "Band and bar", supplier: "Três Tempos · Balcão Sereno", amount: 24_600, state: "Due 28 Sep" },
];

const CHIP_IN = 2_000;
const BALANCE = 138_200;

export function PayVisual() {
  const ref = useReveal<HTMLElement>();
  return (
    <VisualCard className="how-visual how-pay" ref={ref}>
      <div
        role="img"
        aria-label={`A wedding Wallet for Beatriz and Thiago: balance ${formatMoney(BALANCE)}, insured for cancellation, rain and liability. Tia Lúcia chips in ${formatMoney(CHIP_IN)}: "for the bar!". The milestones: two sinais paid, the venue and buffet balances due 21 September, the band and bar due 28 September.`}
      >
        <div className="how-visual-inner" aria-hidden="true">
          <div className="how-head how-head-row">
            <div>
              <p className="how-title-line">Beatriz and Thiago · Wedding for 150</p>
              <p className="how-meta">Santa Teresa · Fri 28 Sep</p>
            </div>
            <span className="how-insured">
              <ShieldCheck size={14} />
              Insured
            </span>
          </div>

          <div className="how-pay-top">
            <div className="how-balance">
              <p className="how-label">
                <Lock size={12} />
                Wallet balance
              </p>
              <p className="how-balance-figure how-number">
                <span className="how-balance-before">{formatMoney(BALANCE - CHIP_IN)}</span>
                <span className="how-balance-after">{formatMoney(BALANCE)}</span>
              </p>
              <p className="how-balance-note">Cancellation, rain and liability cover</p>
            </div>
            <div className="how-chipin">
              <p className="how-label">
                <Heart size={12} />
                Chip in
              </p>
              <p className="how-chipin-text">
                <strong>Tia Lúcia added {formatMoney(CHIP_IN)}:</strong> for the bar!
              </p>
            </div>
          </div>

          <ul className="how-milestones">
            {PAY_MILESTONES.map((row) => (
              <li key={row.name} className={row.state === "Paid" ? "is-paid" : undefined}>
                <span className="how-milestone-name">
                  {row.name}
                  <span>{row.supplier}</span>
                </span>
                <span className="how-number">{formatMoney(row.amount)}</span>
                <span className="how-milestone-state">
                  {row.state === "Paid" ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                  {row.state}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </VisualCard>
  );
}

/* --- Run: a convention's first morning, check-in, run sheet, arrivals and an alert solved --- */

const CHECKED_IN = 8_412;
const CAPACITY = 10_000;

const RUN_SHEET = [
  { time: "08:00", text: "Doors open, Halls A to C", done: true },
  { time: "09:30", text: "Opening keynote, Hall A", done: true },
  { time: "10:30", text: "Coffee restock, exhibitor lounge" },
  { time: "11:00", text: "Panel: the 2036 season, Hall B" },
  { time: "12:00", text: "Lunch service, food court" },
];

/** The first item still to come: the now line sits above it. */
const NEXT = RUN_SHEET.findIndex((row) => !row.done);

/*
 * The pavilion in metres through the Studio's isometric projection: three halls under ribbed metal roofs on a
 * stone apron, the loading dock and the service road where the vans arrive, on mown grass with a row of trees.
 * Hero 2.0's materials at lower detail (isoMaterials.tsx, critique F7), on the Hero world's night blue.
 */
const HALLS = [
  { name: "Hall A", x0: 0, x1: 22, y0: 0, y1: 24, h: 7 },
  { name: "Hall B", x0: 26, x1: 46, y0: 0, y1: 11, h: 6 },
  { name: "Hall C", x0: 26, x1: 46, y0: 13, y1: 24, h: 5 },
];
const DOCK = { x0: 16, x1: 30, y0: 26, y1: 29, h: 1.2 };
const ROAD = { from: 4, to: 54, y: 30 };
/** The road as drawn, run out past both edges of the map; `ROAD.from` and `to` place the vans on it. */
const ROAD_SURFACE = { from: -30, to: 80 };
/** The service road's width either side of its line, the trees beyond it and along the far side. */
const ROAD_HALF = 1.4;
const TREES: [number, number][] = [
  [2, 34.5],
  [9, 34.5],
  [36, 34.5],
  [43, 34.5],
  [50, 34.5],
  [50.5, 4],
  [50.5, 11],
  [50.5, 18],
];
/** The map's stage in drawing units: the halls and the road, with a margin for the tags. */
const MAP = { x: -460, y: -190, width: 1310, height: 1070 };

/** Where a point of the pavilion lands on the map's stage, in percent: for the HTML tags. */
function onMap(x: number, y: number, z = 0): CSSProperties {
  const [px, py] = iso(x, y, z);
  return { left: `${((px - MAP.x) / MAP.width) * 100}%`, top: `${((py - MAP.y) / MAP.height) * 100}%` };
}

const ARRIVALS = [
  { who: "Buffet van", eta: "6 min", x: 20 },
  { who: "Ice", eta: "14 min", x: 49 },
];

/** The check-in count: ticks up to its final figure once the visual is in view; final at once under reduced motion. */
function useCheckIns() {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(CHECKED_IN);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(CHECKED_IN - 180);
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setInterval(() => {
          setCount((now) => {
            const next = Math.min(CHECKED_IN, now + 2 + Math.floor(Math.random() * 6));
            if (next === CHECKED_IN) window.clearInterval(timer);
            return next;
          });
        }, 70);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);
  return { ref, count };
}

export function RunVisual() {
  const reveal = useReveal<HTMLElement>();
  const { ref, count } = useCheckIns();
  return (
    <VisualCard className="how-visual how-run" ref={reveal}>
      <div
        ref={ref}
        role="img"
        aria-label={`A convention's first morning, live at 10:15. Check-in: ${CHECKED_IN.toLocaleString("en-US")} of ${CAPACITY.toLocaleString("en-US")} visitors. The run sheet, with doors open and the keynote done and the coffee restock next. On the venue map the buffet van is 6 minutes out and the ice 14. One alert, resolved by the ops centre: generator 2 down in Hall C, a replacement running since 09:52.`}
      >
        <div className="how-visual-inner" aria-hidden="true">
          <div className="how-head how-head-row">
            <div>
              <p className="how-title-line">Expo Rio Games · Day 1</p>
              <p className="how-meta">Pavilhão Barra, Halls A to C · 10:15</p>
            </div>
            <span className="how-live">
              <Radio size={12} />
              Live
            </span>
          </div>

          <div className="how-run-grid">
            <div className="how-checkin">
              <p className="how-label">
                <QrCode size={12} />
                Checked in
              </p>
              <p className="how-checkin-figure">
                <strong className="how-number">{count.toLocaleString("en-US")}</strong> of {CAPACITY.toLocaleString("en-US")}
              </p>
              <span className="how-track">
                <span style={{ "--share": count / CAPACITY } as CSSProperties} />
              </span>
            </div>

            <div className="how-map">
              <div className="how-map-stage">
                <svg viewBox={`${MAP.x} ${MAP.y} ${MAP.width} ${MAP.height}`}>
                  <IsoMaterials prefix="run" unit={20} use={["grass", "paving", "roof"]} />
                  <Box x0={-40} x1={80} y0={-60} y1={60} z0={-0.4} z1={0} tone="white" top={isoFill("run", "grass")} />
                  <Box x0={ROAD_SURFACE.from} x1={ROAD_SURFACE.to} y0={ROAD.y - ROAD_HALF} y1={ROAD.y + ROAD_HALF} z1={0.02} tone="concrete" />
                  <line
                    className="how-map-road"
                    x1={iso(ROAD_SURFACE.from, ROAD.y)[0]}
                    y1={iso(ROAD_SURFACE.from, ROAD.y)[1]}
                    x2={iso(ROAD_SURFACE.to, ROAD.y)[0]}
                    y2={iso(ROAD_SURFACE.to, ROAD.y)[1]}
                  />
                  <Box x0={-2} x1={48} y0={-2} y1={26} z1={0.06} tone="white" top={isoFill("run", "paving")} />
                  <Box {...DOCK} z1={DOCK.h} tone="slate" />
                  {HALLS.map((hall) => (
                    <Box key={hall.name} x0={hall.x0} x1={hall.x1} y0={hall.y0} y1={hall.y1} z1={hall.h} top={isoFill("run", "roof")} />
                  ))}
                  <Box x0={1} x1={1.6} y0={24.2} y1={24.6} z0={1.5} z1={5.5} tone="red" />
                  <Box x0={5} x1={5.6} y0={24.2} y1={24.6} z0={1.5} z1={5.5} tone="red" />
                  {TREES.map(([x, y]) => (
                    <Drum key={`${x}-${y}`} x={x} y={y} r={1.5} h={2.2} z0={0.6} tone="tree" />
                  ))}
                </svg>
                {HALLS.map((hall) => (
                  <span key={hall.name} className="how-map-hall" style={onMap((hall.x0 + hall.x1) / 2, (hall.y0 + hall.y1) / 2, hall.h)}>
                    {hall.name}
                  </span>
                ))}
                <span className="how-map-dock" style={onMap(DOCK.x1 + 3.5, (DOCK.y0 + DOCK.y1) / 2)}>
                  Dock
                </span>
                {ARRIVALS.map((pin, i) => (
                  <span key={pin.who} className="how-map-pin" style={{ ...onMap(pin.x, ROAD.y), "--i": i } as CSSProperties}>
                    <Truck size={12} />
                    {pin.who} · {pin.eta}
                  </span>
                ))}
              </div>
            </div>

            <ol className="how-sheet">
              {RUN_SHEET.map((row, i) => (
                <li key={row.time} className={row.done ? "is-done" : i === NEXT ? "is-next" : undefined}>
                  {i === NEXT && (
                    <span className="how-sheet-now">
                      <span>Now 10:15</span>
                    </span>
                  )}
                  <span className="how-number how-sheet-time">{row.time}</span>
                  <span>{row.text}</span>
                </li>
              ))}
            </ol>

            <div className="how-alert">
              <Zap size={16} />
              <p>
                <strong>Generator 2 down, Hall C</strong>
                Replacement running since 09:52 · Resolved by the ops centre
              </p>
              <CheckCircle2 size={16} className="how-alert-done" />
            </div>
          </div>
        </div>
      </div>
    </VisualCard>
  );
}

/* --- Wrap up: Lucas's party the morning after, margin out, ratings in, the memory kept --- */

const RATINGS = [
  { supplier: "Galpão Gamboa", feature: "Venue", score: 4.9 },
  { supplier: "Ponto Alto", feature: "Sound and lights", score: 4.8 },
  { supplier: "Guarda Leme", feature: "Security", score: 4.9 },
  { supplier: "Balcão Sereno", feature: "Bar staff and ice", score: 4.4 },
  { supplier: "DJ Maré Cheia", feature: "Music", score: 5.0 },
];

export function WrapUpVisual() {
  const ref = useReveal<HTMLElement>();
  return (
    <VisualCard className="how-visual how-wrap" ref={ref}>
      <div
        role="img"
        aria-label="Lucas's monthly party, Noite Alta #13, the morning after: every milestone closed with proof of delivery, margin R$ 41.300 withdrawn. Five supplier ratings, from 4.4 to 5.0. An Event memory card: ice ran out at 01:40, order 30% more. And Plan it again, for Noite Alta #14 on 13 October."
      >
        <div className="how-visual-inner" aria-hidden="true">
          <div className="how-head how-head-row">
            <div>
              <p className="how-title-line">Noite Alta #13 · The morning after</p>
              <p className="how-meta">Galpão Gamboa · 1,500 people · Sun 16 Sep, 09:40</p>
            </div>
            <span className="how-closed">
              <CheckCircle2 size={14} />
              Closed
            </span>
          </div>

          <div className="how-margin">
            <p className="how-label">
              <ArrowDownToLine size={12} />
              Margin withdrawn
            </p>
            <p className="how-margin-figure how-number">{formatMoney(41_300)}</p>
            <p className="how-margin-note">All 15 milestones closed with proof of delivery</p>
          </div>

          <div className="how-ratings">
            <p className="how-ratings-head">
              <span>Ratings</span>
              <span className="how-ratings-note">From a paid, completed event</span>
            </p>
            <ul>
              {RATINGS.map((row, i) => (
                <li key={row.supplier} style={{ "--i": i } as CSSProperties}>
                  <span className="how-summary-name">{row.supplier}</span>
                  <span className="how-summary-feature">{row.feature}</span>
                  <span className="how-rating">
                    <Star size={12} />
                    <span className="how-number">{row.score.toFixed(1)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="how-memory">
            <p className="how-label">
              <Lightbulb size={12} />
              Event memory
            </p>
            <p className="how-memory-text">Ice ran out at 01:40: order 30% more.</p>
            <p className="how-again">
              <Repeat size={14} />
              <span>
                Plan it again <span className="how-again-for">Noite Alta #14 · 13 Oct</span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </VisualCard>
  );
}

/* --- Suppliers: Marcos's calendar for May 2035, a request quoted instantly, an advance --- */

/** May 2035, day by day: weekends booked, two weekdays filled by corporate events, one request in. */
const MAY_FIRST_WEEKDAY = (new Date(2035, 4, 1).getDay() + 6) % 7; // Monday first
const MAY_DAYS = 31;
const CORPORATE = new Set([10, 23]);
const REQUEST_DAY = 17;

function dayState(day: number): "booked" | "corporate" | "request" | "free" {
  const weekday = (MAY_FIRST_WEEKDAY + day - 1) % 7;
  if (weekday >= 5) return "booked";
  if (CORPORATE.has(day)) return "corporate";
  if (day === REQUEST_DAY) return "request";
  return "free";
}

export function SuppliersVisual() {
  const ref = useReveal<HTMLElement>();
  const cells = [...Array(MAY_FIRST_WEEKDAY).fill(null), ...Array.from({ length: MAY_DAYS }, (_, i) => i + 1)];
  return (
    <VisualCard className="how-visual how-suppliers" ref={ref}>
      <div
        role="img"
        aria-label="Marcos's supplier calendar for May 2035: every weekend booked, two weekdays filled by corporate events. A new request for Thursday 17 May, a product launch for 300, answered with an instant quote of R$ 14.800. And a card: advance available, R$ 18.000."
      >
        <div className="how-visual-inner" aria-hidden="true">
          <div className="how-head how-head-row">
            <div>
              <p className="how-title-line">Ponto Alto · Sound and lights</p>
              <p className="how-meta">Marcos · Jacarepaguá · May 2035</p>
            </div>
            <span className="how-verified">
              <ShieldCheck size={14} />
              Verified
            </span>
          </div>

          <div className="how-calendar">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
              <span key={i} className="how-calendar-weekday">
                {day}
              </span>
            ))}
            {cells.map((day, i) =>
              day === null ? (
                <span key={`blank-${i}`} />
              ) : (
                <span key={day} className={`how-day is-${dayState(day)}`} style={{ "--i": i } as CSSProperties}>
                  {day}
                </span>
              ),
            )}
          </div>
          <p className="how-calendar-key">
            <span className="is-booked">Booked</span>
            <span className="is-corporate">Corporate</span>
            <span className="is-request">Request</span>
          </p>

          <div className="how-supplier-cards">
            <div className="how-request">
              <p className="how-label">
                <Bot size={12} />
                New request · Thu 17 May
              </p>
              <p className="how-request-text">Product launch for 300, Barra</p>
              <p className="how-quote">
                Instant quote <strong className="how-number">{formatMoney(14_800)}</strong>
                <span>from your price rules</span>
              </p>
            </div>
            <div className="how-advance">
              <p className="how-label">
                <HandCoins size={12} />
                Advance available
              </p>
              <p className="how-advance-figure how-number">{formatMoney(18_000)}</p>
              <span className="how-advance-button">Take it now</span>
            </div>
          </div>
        </div>
      </div>
    </VisualCard>
  );
}
