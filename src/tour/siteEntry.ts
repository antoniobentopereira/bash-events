// Take the tour from the Site (ticket 49): the Site's button opens the Platform as Ana with this router
// state, and the Platform's Tour button starts the Tour. Kept apart from the Tour store, so the Site's
// chunk never loads the Platform's code.

/** Router state that asks the Platform to start the Tour on arrival. */
export const TAKE_TOUR_STATE = { takeTour: true } as const;

/** True when the router state came from a Site "Take the tour" button. */
export function wantsTour(state: unknown): boolean {
  return typeof state === "object" && state !== null && (state as { takeTour?: unknown }).takeTour === true;
}
