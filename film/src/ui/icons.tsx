/*
 * The Platform's status icons, drawn small for the film (lucide's check-circle and alert-triangle shapes): teal for
 * done, yellow for a warning, as the Platform's badges are.
 */
export const Check = ({ size = 16, colour = "var(--teal)" }: { size?: number; colour?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "none" }}>
    <circle cx={12} cy={12} r={11} fill={colour} />
    <path d="M7 12.5 L10.5 16 L17 8.5" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Warn = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "none" }}>
    <path d="M12 2.5 L23 21.5 H1 Z" fill="var(--yellow)" stroke="var(--night-blue)" strokeWidth={1.2} strokeLinejoin="round" />
    <path d="M12 9 V14.5" stroke="var(--night-blue)" strokeWidth={2.4} strokeLinecap="round" />
    <circle cx={12} cy={18} r={1.4} fill="var(--night-blue)" />
  </svg>
);

/** A dashed ring: a check still waiting. */
export const Pending = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "none" }}>
    <circle cx={12} cy={12} r={10} fill="none" stroke="var(--grey-300)" strokeWidth={2} strokeDasharray="3 3" />
  </svg>
);
