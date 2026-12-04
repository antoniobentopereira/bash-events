// Holds the one live event state in memory (a reload starts again from the Agent's draft)
// and lets React screens read it and re-render when an action changes it.

import { useSyncExternalStore } from "react";
import { agentsDraft, type EventState } from "./eventState";

let current: EventState = agentsDraft();
const listeners = new Set<() => void>();

/** Apply one event state action, e.g. `act(requestFeature, "buffet")`. */
export function act<Args extends unknown[]>(
  action: (state: EventState, ...args: Args) => EventState,
  ...args: Args
): void {
  current = action(current, ...args);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The current event state; the calling screen re-renders whenever it changes. */
export function useEventState(): EventState {
  return useSyncExternalStore(subscribe, () => current);
}
