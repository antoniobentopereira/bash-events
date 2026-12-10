/*
 * The riff drop, shots 7 to 9 (B16.1 to B19.1, 30.4 to 36.25 s), on night blue:
 *   7, "1,200 a day": on the drop the pack's point bursts into 1,200 dots that fill a huge "1,200", held for two
 *      beats while the swarm starts drawing the club behind it (B16.2); on B16.3 the figure moves up into the corner
 *      (the dots carry across every beat cut) as the club is drawn a part a beat (TennisShots.tsx);
 *   8, "Contract.": the stalls' outline becomes a contract card's edge; the word alone for two beats; the card fills
 *      on B17.3, its two signatures tick, the stamp lands on B17.4;
 *   9, "Pay.": the card folds into a coin that drops into the Wallet; the word for two beats; on B18.3 the Wallet:
 *      ticket money flows in, the supplier rows turn Paid on the beats and the count runs to 26; from B18.4.5 its
 *      rows thin to lines over the club (wireframe, then turning real: TennisShots.tsx), and it leaves on B19.1.
 */
import { useVideoConfig } from "remotion";
import { BEAT, bar } from "../beats";
import { toScreen } from "../festa/cameras";
import { rng } from "../festa/crowd";
import { clamp, easeIn, easeInOut, easeOut, lerp, spring, vis } from "../motion";
import { C, CROWD, FONT } from "../theme";
import { CONTRACT_CARD, ContractCard } from "../ui/ContractCard";
import { Title } from "../ui/Title";
import { WALLET_CARD, WalletCard } from "../ui/WalletCard";
import { useFigureDots } from "./figureDots";
import { shot7Camera, STALLS_BOX } from "./TennisShots";

const DROP = bar(16);
/** The swarm starts drawing the club behind the figure on B16.2; the figure goes to the corner on B16.3. */
const SMALL = bar(16, 3);
const BEHIND = bar(16, 2);
const CONTRACT = bar(17);
const PAY = bar(18);
const WALLET_IN = bar(18, 3);
const OUT = bar(19);

/* ---------- Shot 7: "1,200" ---------- */

/** A drop's huge figure: its text, size and centre, how many dots fill it, and its moments (film seconds). */
export type FigureSpec = {
  text: string;
  size: number;
  cx: number;
  cy: number;
  count: number;
  /** The drop (the point bursts), the swarm starting behind it, its move into the corner, and when it leaves. */
  drop: number;
  behind: number;
  small: number;
  leave: number;
  seed: number;
};

const FIG: FigureSpec = { text: "1,200", size: 300, cx: 640, cy: 318, count: 1200, drop: DROP, behind: BEHIND, small: SMALL, leave: CONTRACT, seed: 7 };
/** Where the figure goes on its third beat: small in the top left corner, the world drawn behind it. */
const CORNER = { cx: 196, cy: 92, k: 0.3 };
const CENTRE: [number, number] = [640, 360];

/**
 * The drop's hero type (craft rule 6): on the drop the pack's point bursts into dots that fill a huge Switzer figure,
 * "a day" under it; it steps back a little as the swarm starts drawing behind it, moves into the corner on its third
 * beat (the dots carry across the beat cuts), and flies apart when it leaves.
 */
export function DropFigure({ t, fig }: { t: number; fig: FigureSpec }) {
  const dots = useFigureDots(fig.text, fig.size, fig.cx, fig.cy, fig.count);
  if (!dots || t < fig.drop || t > fig.leave + 0.3) return null;
  const r = rng(fig.seed);
  const fc: [number, number] = [(dots.box.x0 + dots.box.x1) / 2, (dots.box.y0 + dots.box.y1) / 2];
  // To the corner, quickly (a beat cut: the dots are what carries across it).
  const m = easeInOut(clamp((t - fig.small + 0.06) / 0.22));
  const k = lerp(1, CORNER.k, m);
  const c: [number, number] = [lerp(fc[0], CORNER.cx, m), lerp(fc[1], CORNER.cy, m)];
  // They leave flying outward and fading.
  const leave = easeIn(clamp((t - fig.leave) / 0.22));
  const width = (dots.box.x1 - dots.box.x0) * k;
  const aDay = { x: c[0] + width / 2 + lerp(-width / 2 - 70, 14, m), y: lerp(fc[1] + 150, c[1] - 14, m), size: lerp(56, 26, m) };
  return (
    <>
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        {dots.points.map(([x, y], i) => {
          const d = Math.hypot(x - CENTRE[0], y - CENTRE[1]);
          const burst = spring(t - fig.drop - (d / 700) * 0.14 - r() * 0.04, 17, 0.88);
          const tx = c[0] + (x - fc[0]) * k;
          const ty = c[1] + (y - fc[1]) * k;
          const px = lerp(CENTRE[0], tx, burst) + (tx - c[0]) * leave * 0.8;
          const py = lerp(CENTRE[1], ty, burst) + (ty - c[1]) * leave * 0.8;
          // While the world is drawn behind it, still huge, the figure steps back a little so the line reads.
          const behind = 1 - 0.3 * clamp((t - fig.behind) / 0.12) * (1 - m);
          return <circle key={i} cx={px} cy={py} r={lerp(3.1, 1.4, m)} style={{ fill: CROWD[i % CROWD.length], opacity: clamp(burst * 3) * (1 - leave) * behind }} />;
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          left: aDay.x,
          top: aDay.y - aDay.size / 2,
          font: `600 ${aDay.size}px/1 ${FONT.text}`,
          color: C.white,
          whiteSpace: "nowrap",
          opacity: clamp((t - fig.drop - 0.12) / 0.15) * (1 - leave),
        }}
      >
        a day
      </div>
    </>
  );
}

/* ---------- Shot 8: "Contract." ---------- */

const CARD = { x: (1280 - CONTRACT_CARD.w) / 2, y: (720 - CONTRACT_CARD.h) / 2 + 20 };
const CARD_FILL = bar(17, 3);

/** A word alone on night blue on its downbeat (craft rule 6), for two beats. */
function Word({ t, at, text }: { t: number; at: number; text: string }) {
  const end = at + 2 * BEAT;
  if (t < at - 0.02 || t > end + 0.2) return null;
  const v = vis(t, at, end - 0.12, 0.12);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        width: 1280,
        top: 300,
        textAlign: "center",
        font: `600 120px/1 ${FONT.text}`,
        color: C.white,
        opacity: v.o,
        filter: v.blur > 0.05 ? `blur(${v.blur}px)` : undefined,
        transform: `translateY(${v.dy}px) scale(${0.96 + 0.04 * v.e})`,
      }}
    >
      {text}
    </div>
  );
}

/** The food stalls' outline (as the last beat cut framed them) growing into the contract card's edge. */
function StallsToCard({ t }: { t: number }) {
  const { width, height } = useVideoConfig();
  if (t < CONTRACT - 0.05 || t > CARD_FILL + 0.25) return null;
  const key = shot7Camera(CONTRACT - 0.001);
  const pts = STALLS_BOX.map((p) => toScreen(key, p, width, height));
  const from = { x0: Math.min(...pts.map((p) => p.x)), x1: Math.max(...pts.map((p) => p.x)), y0: Math.min(...pts.map((p) => p.y)), y1: Math.max(...pts.map((p) => p.y)) };
  const u = easeInOut(clamp((t - CONTRACT) / (CARD_FILL - CONTRACT)));
  const x0 = lerp(from.x0, CARD.x, u);
  const y0 = lerp(from.y0, CARD.y, u);
  const w = lerp(from.x1 - from.x0, CONTRACT_CARD.w, u);
  const h = lerp(from.y1 - from.y0, CONTRACT_CARD.h, u);
  const o = 1 - clamp((t - CARD_FILL - 0.05) / 0.2);
  return (
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      <rect x={x0} y={y0} width={w} height={h} rx={lerp(2, 16, u)} style={{ fill: "none", stroke: C.mist, strokeWidth: 2, opacity: o }} />
    </svg>
  );
}

/* ---------- Shot 9: "Pay." and the Wallet ---------- */

const WALLET = { x: 96, y: 150 };
const PAID_AT = [bar(18, 3), bar(18, 3.5), bar(18, 4), bar(18, 4.5)];
const ROWS_OUT = { from: bar(18, 4.5), to: OUT };
/** Where the coin lands: the Wallet's count. */
const COIN_TO: [number, number] = [WALLET.x + 44, WALLET.y + 62];
const rowY = (i: number) => WALLET.y + WALLET_CARD.head + i * WALLET_CARD.rowH + WALLET_CARD.rowH / 2;

/** The contract card at B18.1 folds shut into a coin, which falls into the Wallet as it opens. */
function Coin({ t }: { t: number }) {
  if (t < PAY || t > WALLET_IN + 0.15) return null;
  const fold = easeIn(clamp((t - PAY) / 0.16));
  const fall = clamp((t - PAY - 0.12) / (WALLET_IN - PAY - 0.12));
  const x = lerp(640, COIN_TO[0], easeInOut(fall));
  const y = lerp(360, COIN_TO[1], easeIn(fall)) - Math.sin(Math.PI * fall) * 60;
  const r = lerp(0, 22, clamp(fold * 1.4));
  return (
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      <circle cx={x} cy={y} r={r} style={{ fill: C.yellow, stroke: C.night, strokeWidth: 2 }} />
      <text x={x} y={y + 5} textAnchor="middle" style={{ font: `600 14px ${FONT.numbers}`, fill: C.night, opacity: clamp(fold * 2 - 1) }}>
        R$
      </text>
    </svg>
  );
}

/** Ticket money: dots from the gates (the left edge) into the Wallet; each row sends its dots out as it is paid. */
const FLOW_IN = Array.from({ length: 40 }, (_, i) => {
  const r = rng(300 + i);
  return { y: 160 + r() * 380, at: WALLET_IN + r() * (OUT - WALLET_IN - 0.3), dur: 0.38 + r() * 0.2, colour: CROWD[i % CROWD.length] };
});

function Flow({ t }: { t: number }) {
  if (t < WALLET_IN || t > OUT + 0.6) return null;
  const into: [number, number] = [WALLET.x + 200, WALLET.y + 64];
  return (
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      {FLOW_IN.map((d, i) => {
        const u = (t - d.at) / d.dur;
        if (u < 0 || u > 1) return null;
        const e = easeInOut(u);
        return <circle key={`in${i}`} cx={lerp(-10, into[0], e)} cy={lerp(d.y, into[1], e)} r={3.4} style={{ fill: d.colour, opacity: clamp(u / 0.1) * (1 - clamp((u - 0.85) / 0.15)) }} />;
      })}
      {PAID_AT.flatMap((at, row) =>
        Array.from({ length: 6 }, (_, k) => {
          const u = (t - at - k * 0.05) / 0.5;
          if (u < 0 || u > 1) return null;
          const e = easeOut(u);
          const y0 = rowY(row);
          return <circle key={`out${row}-${k}`} cx={lerp(WALLET.x + WALLET_CARD.w - 30, 1300, e)} cy={y0 + (k - 2.5) * 5 * e} r={3.2} style={{ fill: C.teal, opacity: 1 - clamp((u - 0.8) / 0.2) }} />;
        }),
      )}
    </svg>
  );
}

/* ---------- The drop ---------- */

export function Drop({ t }: { t: number }) {
  const paid = Math.round(26 * easeOut(clamp((t - WALLET_IN) / (OUT - WALLET_IN - 0.1))));
  const cardOn = t >= CARD_FILL - 0.02 && t < PAY + 0.17;
  const fill = easeOut(clamp((t - CARD_FILL) / 0.18));
  const fold = easeIn(clamp((t - PAY) / 0.16));
  return (
    <>
      <DropFigure t={t} fig={FIG} />
      <Title t={t} from={DROP + 0.1} to={CONTRACT} text="An amateur tennis open" size={26} bottom={48} />
      <StallsToCard t={t} />
      <Word t={t} at={CONTRACT} text="Contract." />
      {cardOn && (
        <div style={{ position: "absolute", inset: 0, transform: `scaleY(${1 - fold})`, transformOrigin: `640px ${CARD.y + CONTRACT_CARD.h / 2}px`, opacity: 1 - fold }}>
          <ContractCard t={t} x={CARD.x} y={CARD.y} appear={CARD_FILL} signAt={CARD_FILL + 0.12} confirmAt={bar(17, 3.5)} stampAt={bar(17, 4)} fill={fill} />
        </div>
      )}
      <Word t={t} at={PAY} text="Pay." />
      <Coin t={t} />
      <Flow t={t} />
      <WalletCard t={t} x={WALLET.x} y={WALLET.y} appear={WALLET_IN} leave={OUT} paidAt={PAID_AT} paid={paid} rowsOut={easeInOut(clamp((t - ROWS_OUT.from) / (ROWS_OUT.to - ROWS_OUT.from)))} />
    </>
  );
}

export const DROP_TIMES = { DROP, SMALL, CONTRACT, CARD_FILL, PAY, WALLET_IN, OUT, PAID_AT };
