import { Star } from "lucide-react";

/** A star and the rating out of 5, in numbers; the label says it all for screen readers. */
export function Rating({ value }: { value: number }) {
  return (
    <span className="rate" role="img" aria-label={`Rated ${value.toFixed(1)} out of 5`}>
      <Star size={14} aria-hidden="true" />
      <span className="numbers" aria-hidden="true">
        {value.toFixed(1)}
      </span>
    </span>
  );
}
