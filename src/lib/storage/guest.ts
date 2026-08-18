/**
 * Guest session storage — localStorage behind a tiny safe API.
 *
 * Public-first decision: an anonymous visitor can use the whole product
 * with zero sign-up; their progress and XP live in a keyed localStorage
 * bucket on their machine. Accounts (Phase 6) simply move the same logical
 * records server-side.
 *
 * Two realities are guarded here:
 *  1. Server rendering — `window` doesn't exist during SSR, so every read
 *     must return a safe default instead of crashing the route.
 *  2. Corrupt JSON / private-mode quota errors — a broken byte string
 *     must behave like "nothing stored", never like a thrown exception.
 */

const PREFIX = "techpath:";

/** Read + parse a JSON value from the guest bucket. null if absent/corrupt. */
export function readJson<T>(key: string): T | null {
  if (typeof window === "undefined") return null; // SSR guard
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw === null ? null : (JSON.parse(raw) as T);
  } catch {
    // Quota exceeded or unparseable payload → treat as empty, not a crash.
    return null;
  }
}

/** Serialize + store a JSON value in the guest bucket. No-op on SSR. */
export function writeJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return; // SSR guard
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Private mode / quota full: app keeps working in-memory for the session.
  }
}