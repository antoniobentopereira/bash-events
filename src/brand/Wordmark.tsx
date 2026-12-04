/**
 * The "bash" wordmark: a coral-pink neon outline, made in code (styles in src/styles/wordmark.css;
 * size it with --wordmark-size). `onDark` makes the tube glow; on light surfaces it is a plain outline.
 * `small` (under about 32px, the Platform top bar) tightens the glow so the letters stay open.
 */
export function Wordmark({ onDark = false, small = false }: { onDark?: boolean; small?: boolean }) {
  const className = ["wordmark", onDark && "wordmark-on-dark", small && "wordmark-small"].filter(Boolean).join(" ");
  return (
    <span className={className} role="img" aria-label="Bash">
      <span className="wordmark-fill" aria-hidden="true">
        bash
      </span>
    </span>
  );
}
