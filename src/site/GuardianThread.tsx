import type { CSSProperties } from "react";
import { CheckCircle2, CloudRain, Radio } from "lucide-react";
import { VisualCard, useReveal } from "./blocks";

/*
 * "A person answers for it" (Home, ticket 51): an idealised 2035 Guardian thread, coded for the Site only.
 * The final day of an amateur tennis tournament: the ops centre flags rain, Juliana answers and moves the
 * trophy ceremony, and the timeline ticks through to "Solved, organiser told". The steps land one by one as
 * it scrolls into view; under reduced motion they are simply there.
 */

const STEPS = [
  { time: "15:12", text: "Ops centre flags rain over Court 1" },
  { time: "15:13", text: "Juliana takes it" },
  { time: "15:19", text: "Ceremony moved under the clubhouse roof; tent crew arrives 16:05" },
  { time: "15:24", text: "Solved, organiser told", done: true },
];

export function GuardianThreadVisual() {
  const ref = useReveal<HTMLElement>();
  return (
    <VisualCard className="site-guardian-visual" ref={ref}>
      <div
        role="img"
        aria-label="A Guardian thread on the final day of an amateur tennis tournament. An alert: rain from 16:40, 80%. Juliana, the Guardian, replies: the trophy ceremony moves under the clubhouse roof, and a tent crew is on the way. Twelve minutes later the timeline reads: solved, organiser told."
      >
        <div className="site-guardian-inner" aria-hidden="true">
          <div className="site-guardian-head">
            <p className="site-guardian-title">Copa Lagoa amateur open · Final day</p>
            <span className="site-guardian-live">
              <Radio size={12} />
              Live
            </span>
          </div>

          <div className="site-guardian-alert">
            <CloudRain size={18} />
            <p>
              <strong>Rain from 16:40, 80%</strong>
              The trophy ceremony is at 17:00 on Court 1, in the open.
            </p>
          </div>

          <div className="site-guardian-message">
            <span className="site-guardian-avatar">J</span>
            <div>
              <p className="site-guardian-who">
                <strong>Juliana</strong>
                <span className="site-guardian-badge">Your Guardian</span>
              </p>
              <p className="site-guardian-bubble">Trophy ceremony moves under the clubhouse roof; tent crew on the way.</p>
            </div>
          </div>

          <ol className="site-guardian-steps">
            {STEPS.map((step, i) => (
              <li key={step.time} className={step.done ? "is-done" : undefined} style={{ "--i": i } as CSSProperties}>
                <span className="site-guardian-time">{step.time}</span>
                <span className="site-guardian-dot">{step.done && <CheckCircle2 size={16} />}</span>
                <span className="site-guardian-step">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </VisualCard>
  );
}
