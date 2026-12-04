import {
  BadgeCheck,
  CircleCheck,
  CircleDashed,
  CircleExclamationPoint,
  Hourglass,
  type LucideIcon,
} from "lucide-react";
import type { FeatureStatus, PaymentStatus } from "../event-state/eventState";

type Status = FeatureStatus | PaymentStatus;
type Tone = "outline" | "yellow" | "red" | "teal" | "mist";

/** Each status as a pill: a tint (or outline), an icon and the label, never colour alone (DESIGN.md, Status badges). */
const BADGES: Record<Status, { tone: Tone; Icon: LucideIcon }> = {
  "Not booked": { tone: "outline", Icon: CircleDashed },
  "Awaiting confirmation": { tone: "yellow", Icon: Hourglass },
  "Sinal needed": { tone: "red", Icon: CircleExclamationPoint },
  Ready: { tone: "teal", Icon: CircleCheck },
  "Payment due": { tone: "red", Icon: CircleExclamationPoint },
  "Up to date": { tone: "mist", Icon: CircleCheck },
  "Paid in full": { tone: "teal", Icon: BadgeCheck },
};

export function StatusBadge({ status }: { status: Status }) {
  const { tone, Icon } = BADGES[status];
  return (
    <span className={`badge badge-${tone}`}>
      <Icon size={14} strokeWidth={2} aria-hidden="true" />
      {status}
    </span>
  );
}
