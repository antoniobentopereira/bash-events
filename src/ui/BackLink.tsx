import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

/** The quiet "back" link at the top of a Platform screen. */
export function BackLink({ to = "/platform/event", children = "Event overview" }: { to?: string; children?: string }) {
  return (
    <p>
      <Link to={to} className="back-link">
        <ArrowLeft size={16} aria-hidden="true" />
        {children}
      </Link>
    </p>
  );
}
