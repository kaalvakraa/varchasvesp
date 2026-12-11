/**
 * Whether a person has already taken (or skipped) the first-visit tour (QA-B-012: once per user, skippable). There is no per-user
 * preferences store on the server, so it is kept in this browser's storage under a key for the user: on a shared browser each person
 * gets the tour once, and a new browser shows it once more. The old browser-wide flag ("varchasv_tour_seen") is not read, because it
 * did not say who saw the tour.
 */
export interface TourStore { getItem(key: string): string | null; setItem(key: string, value: string): void }

export const tourSeenKey = (userId: string) => `varchasv_tour_seen:${userId}`;

function browserStore(): TourStore | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

export function tourAlreadySeen(userId: string, store: TourStore | null = browserStore()): boolean {
  try {
    return store?.getItem(tourSeenKey(userId)) === "1";
  } catch {
    return false;
  }
}

export function markTourSeen(userId: string, store: TourStore | null = browserStore()): void {
  try {
    store?.setItem(tourSeenKey(userId), "1");
  } catch {
    /* a private window with storage blocked just repeats the tour next time, which is harmless */
  }
}
