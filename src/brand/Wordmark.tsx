/**
 * The "bash" wordmark, made in code (styles in src/styles/wordmark.css; size it with --wordmark-size).
 * `onDark` adds the white sticker outline used on dark surfaces; on light surfaces there is none.
 */
export function Wordmark({ onDark = false }: { onDark?: boolean }) {
  const word = "bash";
  return (
    <span
      className={onDark ? "wordmark wordmark-sticker" : "wordmark"}
      data-text={word}
      role="img"
      aria-label="Bash"
    >
      <span className="wordmark-fill" aria-hidden="true">
        {word}
      </span>
    </span>
  );
}
