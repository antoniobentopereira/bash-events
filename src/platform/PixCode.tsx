/** Modules per side of the mock Pix QR. */
const SIZE = 25;

/** A fixed pseudo-random pattern, so the mock code looks the same every time. */
function modules(): [number, number][] {
  let seed = 2035;
  const random = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= SIZE - 8 && y < 8) || (x < 8 && y >= SIZE - 8);
  const cells: [number, number][] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!inFinder(x, y) && random() < 0.48) cells.push([x, y]);
    }
  }
  return cells;
}

const CELLS = modules();
const FINDERS: [number, number][] = [
  [0, 0],
  [SIZE - 7, 0],
  [0, SIZE - 7],
];

/** A mock Pix QR code in night blue on white. It encodes nothing; its label says so to screen readers. */
export function PixCode() {
  return (
    <svg className="pix-code" viewBox={`-2 -2 ${SIZE + 4} ${SIZE + 4}`} role="img" aria-label="Pix QR code (a demo, it encodes nothing)">
      <rect x={-2} y={-2} width={SIZE + 4} height={SIZE + 4} fill="var(--white)" />
      {FINDERS.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 0.5} y={y + 0.5} width={6} height={6} rx={1.2} fill="none" stroke="currentColor" strokeWidth={1} />
          <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.6} fill="currentColor" />
        </g>
      ))}
      {CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} rx={0.2} fill="currentColor" />
      ))}
    </svg>
  );
}
