import { ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * A screen that is not built, or not used for this event: a short state with a way back, never a dead end.
 * Used by the 3D Studio, Ticketing and Agents.
 */
export default function ModuleComingSoon({
  title,
  label,
  text,
  Icon,
}: {
  title: string;
  label: string;
  text: string;
  Icon: LucideIcon;
}) {
  return (
    <>
      <section className="card coming-soon">
        <span className="coming-soon-icon">
          <Icon size={28} aria-hidden="true" />
        </span>
        <span className="badge badge-outline">{label}</span>
        <h1>{title}</h1>
        <p>{text}</p>
        <Link to="/platform/event" className="btn">
          Back to the Event overview
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </>
  );

}
