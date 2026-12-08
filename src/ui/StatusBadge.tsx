import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  CircleCheck,
  Clock,
  CircleDashed,
  CircleExclamationPoint,
  Hourglass,
  type LucideIcon,
} from "lucide-react";
import type { FeatureStatus, PaymentStatus } from "../event-state/eventState";

type Status = FeatureStatus | PaymentStatus;
type Tone = "outline" | "yellow" | "red" | "teal" | "mist" | "grey";

/**
 * Each status as a pill: a tint (or outline), an icon and the label, never colour alone (DESIGN.md, Status badges).
 * A check means money has moved or the feature is Ready: Up to date gets a clock, not a check.
 */
const BADGES: Record<Status, { tone: Tone; Icon: LucideIcon }> = {
  "Not booked": { tone: "outline", Icon: CircleDashed },
  "Awaiting confirmation": { tone: "yellow", Icon: Hourglass },
  "Sinal needed": { tone: "red", Icon: CircleExclamationPoint },
  Ready: { tone: "teal", Icon: CircleCheck },
  "Payment due": { tone: "red", Icon: CircleExclamationPoint },
  "Up to date": { tone: "mist", Icon: Clock },
  "Paid in full": { tone: "teal", Icon: BadgeCheck },
  Included: { tone: "grey", Icon: Building2 },
};

/** A feature's Feature status. Payment status goes through PaymentStatusBadge, which handles "no payments yet". */
export function StatusBadge({ status }: { status: FeatureStatus }) {
  return <Badge status={status} />;
}

function Badge({ status }: { status: Status }) {
  const { tone, Icon } = BADGES[status];
  return (
    <span className={`badge badge-${tone}`}>
      <Icon size={14} strokeWidth={2} aria-hidden="true" />
      {status}
    </span>
  );
}

/**
 * The price of what comes with the venue: a quiet dash, since the Supplier cell beside it already says
 * "Included with venue" (critique F24).
 */
export function IncludedPrice({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span aria-hidden="true">–</span>
      <span className="visually-hidden">in the venue's price</span>
    </span>
  );
}

/** A feature's Payment status: a quiet dash before the request ("no payments yet"), else its badge. */
export function PaymentStatusBadge({ status }: { status: PaymentStatus | null }) {
  if (status === null) {
    return (
      <span className="no-payment-status">
        <span aria-hidden="true">–</span>
        <span className="visually-hidden">no payments yet</span>
      </span>
    );
  }
  return <Badge status={status} />;
}

/**
 * Payment status while the Feature status says Sinal needed: a quiet grey outline badge pointing back at the red
 * badge beside it, so the row has one red badge and no plain text among badges (critique F4, ticket 65 F25).
 */
export function SinalFirstBadge() {
  return (
    <span className="badge badge-outline badge-quiet">
      <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
      Sinal first
    </span>
  );
}
