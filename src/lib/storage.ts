/**
 * `localStorage` that never throws. Private windows and blocked storage make
 * even reading it an exception; everything kept here is a convenience, so a
 * failure simply means the visit starts fresh.
 */
export function readStored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStored(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // nothing to do: it lasts for this visit only
  }
}
