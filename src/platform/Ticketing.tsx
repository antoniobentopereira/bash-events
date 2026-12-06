import { Ticket } from "lucide-react";
import { ACTIVE_EVENT } from "../data";
import { formatLongDate } from "../dates";
import { BackLink } from "../ui/BackLink";

/** Ticketing is real for ticketed parties; this private event is by invitation, so it says so, calmly. */
export default function Ticketing() {
  return (
    <>
      <BackLink />
      <section className="card ticketing">
        <div className="ticketing-text">
          <span className="coming-soon-icon">
            <Ticket size={28} aria-hidden="true" />
          </span>
          <span className="badge badge-outline">Not used for this event</span>
          <h1>Ticketing</h1>
          <p>Sofia's festa is by invitation, so there is nothing to sell. Guests confirm their place in Guests.</p>
          <p>For a ticketed party, Ticketing would sell the tickets and check them in at the door.</p>
        </div>
        <div className="ticket-preview" role="img" aria-label={`Preview of a ticket: ${ACTIVE_EVENT.name}, ${formatLongDate(ACTIVE_EVENT.date)}, with a QR code`}>
          <div className="ticket-preview-main">
            <span className="ticket-preview-kicker">Example ticket</span>
            <strong>{ACTIVE_EVENT.name}</strong>
            <span>{formatLongDate(ACTIVE_EVENT.date)}</span>
            <span>{ACTIVE_EVENT.startTime}</span>
          </div>
          <svg className="ticket-preview-qr" viewBox="0 0 7 7" aria-hidden="true">
            {QR.flatMap((row, y) => [...row].map((c, x) => (c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)))}
          </svg>
        </div>
      </section>
    </>
  );
}

const QR = ["1110111", "1010101", "1110110", "0001011", "1101101", "0101010", "1110101"];
