import { ArrowDownToLine, TriangleExclamationPoint } from "lucide-react";
import { useId, useState } from "react";
import { stillToPay, walletBalance, withdraw } from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { announce } from "../ui/Announcer";

/**
 * Withdraw any amount from the Wallet, at any time: a slider and an amount field kept in step. A scale
 * under the slider shows, before Ana gets there, where the free money ends and the money still to pay on
 * signed contracts begins; past that line the amount turns peach and a warning explains the shortfall.
 */
export function WithdrawPanel({ primary }: { primary: boolean }) {
  const state = useEventState();
  const balance = walletBalance(state);
  const owed = stillToPay(state);
  /** What can come out and still leave enough for every signed contract. */
  const free = Math.max(0, balance - owed);
  const [picked, setPicked] = useState<number | null>(null);
  const amount = Math.min(picked ?? free, balance);
  const left = balance - amount;
  const short = Math.max(0, owed - left);
  /** This withdrawal takes money that signed contracts still need. */
  const crossesLine = amount > free;
  const id = useId();

  if (balance <= 0) {
    return (
      <section className="card withdraw">
        <p className="muted-text">Nothing in the Wallet to withdraw.</p>
      </section>
    );
  }

  function pick(value: number) {
    setPicked(Math.max(0, Math.min(Math.round(value) || 0, balance)));
  }

  function confirm() {
    act(withdraw, amount);
    announce(`${formatMoney(amount)} withdrawn to Ana's bank account.`);
    setPicked(null);
  }

  const freeShare = (free / balance) * 100;

  return (
    <section className={crossesLine ? "card withdraw withdraw-short" : "card withdraw"} aria-labelledby={`${id}-title`}>
      <div className="withdraw-head">
        <h3 id={`${id}-title`}>Take money out</h3>
        <label className="withdraw-amount">
          <span className="visually-hidden">Amount to withdraw, in reais</span>
          <span aria-hidden="true">R$</span>
          {/* Text, not a number field, so the amount reads "60.000" like every figure; only digits count. */}
          <input
            type="text"
            inputMode="numeric"
            value={amount.toLocaleString("pt-BR")}
            onChange={(event) => pick(Number(event.target.value.replace(/\D/g, "")))}
            className="numbers"
            aria-describedby={`${id}-result`}
          />
        </label>
      </div>

      <input
        type="range"
        className="withdraw-slider"
        min={0}
        max={balance}
        step={100}
        value={amount}
        onChange={(event) => pick(event.target.valueAsNumber)}
        aria-label="Amount to withdraw"
        aria-valuetext={formatMoney(amount)}
        aria-describedby={`${id}-result`}
      />

      {/* The line Ana should not cross, drawn before she reaches it. */}
      <div className="withdraw-scale" aria-hidden="true">
        <span className="withdraw-scale-free" style={{ width: `${freeShare}%` }} />
        <span className="withdraw-scale-owed" />
      </div>
      <div className="withdraw-legend">
        <span>
          <span className="legend-dot legend-free" aria-hidden="true" />
          Free to withdraw <span className="numbers">{formatMoney(free)}</span>
        </span>
        {owed > 0 && (
          <span>
            <span className="legend-dot legend-owed" aria-hidden="true" />
            Still to pay on signed contracts <span className="numbers">{formatMoney(owed)}</span>
          </span>
        )}
      </div>

      <div className="withdraw-picks">
        {free > 0 && free < balance && (
          <button type="button" className="btn-small" onClick={() => pick(free)} aria-pressed={amount === free}>
            Free amount
          </button>
        )}
        <button type="button" className="btn-small" onClick={() => pick(balance)} aria-pressed={amount === balance}>
          Everything
        </button>
      </div>

      <div id={`${id}-result`} aria-live="polite">
        {crossesLine ? (
          <p className="withdraw-warning">
            <TriangleExclamationPoint size={16} aria-hidden="true" />
            <span>
              This leaves <span className="numbers">{formatMoney(left)}</span>,{" "}
              <strong>
                <span className="numbers">{formatMoney(short)}</span> short
              </strong>{" "}
              of what you still owe on signed contracts. Payments the Wallet cannot cover wait until you fund it
              again.
            </span>
          </p>
        ) : (
          <p className="withdraw-result">
            Leaves <span className="numbers">{formatMoney(left)}</span> in the Wallet
            {short > 0 ? (
              <>
                , <span className="numbers">{formatMoney(short)}</span> short of what you still owe on signed contracts.
                Fund it so payments can go out.
              </>
            ) : owed > 0 ? (
              ", enough for every signed contract."
            ) : (
              "."
            )}
          </p>
        )}
      </div>

      <button type="button" className={primary ? "btn-primary" : undefined} disabled={amount <= 0} onClick={confirm}>
        <ArrowDownToLine size={16} aria-hidden="true" />
        <span>
          Withdraw <span className="numbers">{formatMoney(amount)}</span>
          {crossesLine && " anyway"}
        </span>
      </button>
    </section>
  );
}
