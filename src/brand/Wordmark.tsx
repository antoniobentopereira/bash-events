/**
 * The "bash" wordmark: a coral-pink neon outline, made in code (styles in src/styles/wordmark.css;
 * size it with --wordmark-size). `onDark` makes the tube glow; on light surfaces it is a plain outline.
 */
export function Wordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className={onDark ? "wordmark wordmark-on-dark" : "wordmark"} role="img" aria-label="Bash">
      <span className="wordmark-fill" aria-hidden="true">
        bash
      </span>
    </span>
  );
}
