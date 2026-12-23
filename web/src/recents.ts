/**
 * What you last opened on this device.
 *
 * It used to be a row on Home, offering you back what you had just seen. It is there now
 * for the opposite reason: what is suggested to you, and Fresh finds above all, leaves out
 * what you have already looked at, and the server only knows that of a video you played for
 * long enough to have a place in it. Everything else is known only here.
 */

const KEY = "oppai.recents.v1";

/** How many opens are remembered. The latest are what a suggestion must not repeat. */
const MAX_RECENTS = 24;

export interface RecentOpen {
  id: number;
  at: number;
}

/** Reads the list newest-first, dropping anything malformed. */
export function loadRecents(): RecentOpen[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((entry): entry is RecentOpen =>
        !!entry && typeof entry === "object"
        && typeof (entry as RecentOpen).id === "number" && Number.isFinite((entry as RecentOpen).id)
        && typeof (entry as RecentOpen).at === "number" && Number.isFinite((entry as RecentOpen).at))
      .sort((a, b) => b.at - a.at)
      .slice(0, MAX_RECENTS);
  } catch {
    // A private window, cleared site data, or a foreign value under our key. None of
    // those is a reason for Home to fail to render.
    return [];
  }
}

/**
 * Records that an item was opened, and returns the new list.
 *
 * An item already in the list moves to the front rather than appearing twice: the
 * question is what has been seen, and the same film three times is one answer.
 */
export function noteOpened(id: number, now = Date.now()): RecentOpen[] {
  const next = [{ id, at: now }, ...loadRecents().filter((entry) => entry.id !== id)].slice(0, MAX_RECENTS);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked. The list is a convenience; losing it costs nothing.
  }
  return next;
}

/** Drops an item from the list — for one that has been deleted from the library. */
export function forgetOpened(id: number): RecentOpen[] {
  const next = loadRecents().filter((entry) => entry.id !== id);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* see noteOpened */
  }
  return next;
}
