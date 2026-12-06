import { Armchair, Brush, Car, Check, ChefHat, Clock, Lightbulb, Mic, Projector, ShieldCheck, Snowflake, Sofa, Trees, Truck, UserCheck, Waves, Wine, Zap, type LucideIcon } from "lucide-react";

/** The icon for a thing a Package includes: by keyword, a check when nothing fits better. */
const ICONS: [RegExp, LucideIcon][] = [
  [/clean/i, Brush],
  [/generator/i, Zap],
  [/tables|chairs/i, Armchair],
  [/air-cond/i, Snowflake],
  [/until|end time|hours/i, Clock],
  [/pool/i, Waves],
  [/kitchen|buffet|food/i, ChefHat],
  [/secur|guard|staff/i, ShieldCheck],
  [/valet|car/i, Car],
  [/bar|drink/i, Wine],
  [/stage|speaker|microphone|sound/i, Mic],
  [/projector|screen/i, Projector],
  [/lounge|sofa|furniture/i, Sofa],
  [/garden|lawn/i, Trees],
  [/light|lamp/i, Lightbulb],
  [/coordinator|host/i, UserCheck],
  [/loading|van|transfer|shuttle/i, Truck],
];

export function includeIcon(text: string): LucideIcon {
  return ICONS.find(([pattern]) => pattern.test(text))?.[1] ?? Check;
}

/** "What's included" as icon chips. */
export function IncludeChips({ items }: { items: string[] }) {
  return (
    <ul className="include-chips">
      {items.map((item) => {
        const Icon = includeIcon(item);
        return (
          <li key={item}>
            <Icon size={14} aria-hidden="true" />
            {item}
          </li>
        );
      })}
    </ul>
  );
}
