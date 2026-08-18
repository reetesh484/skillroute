/**
 * XP event log (guest, client-side).
 *
 * DATA FLOW of Phase 1:
 *
 *   user action  ──►  recordXpEvent(type)        (WRITE / append-only)
 *                          │
 *                          ▼
 *                   localStorage: "techpath:xp-events"  →  XpEvent[]
 *                          │
 *                          ▼
 *                    totalXp(events)  ──►  getLevelInfo(xp)   (READ / derived)
 *                          │
 *                          ▼
 *                      React renders the result
 *
 * KEY DESIGN CHOICE
 * -----------------
 * The event log is the SINGLE source of truth; total XP is DERIVED by
 * summing `amount` over it. We never store "current XP" as its own field.
 * If a future feature refunds or deletes events the total corrects itself,
 * and the invariant "total = Σ events" is directly testable.
 *
 * Immutability: every write returns a NEW array (spread), never mutating
 * the snapshot a component is currently rendering — that keeps React state
 * diffing trivial and free of stale references.
 *
 * SUBSCRIPTION (for useSyncExternalStore)
 * ---------------------------------------
 * localStorage itself can't notify React when it changes, so this module
 * doubles as a tiny external store:
 *   - getXpEventsSnapshot()  → a STABLE cached array reference (cache is
 *     invalidated on write), which useSyncExternalStore requires — a fresh
 *     array each call would look like "always changed" and loop forever.
 *   - subscribeToXpEvents()  → listens to a same-tab CustomEvent dispatched
 *     by every write, plus the browser's cross-tab `storage` event. This is
 *     how the dashboard stays live across two open tabs for free.
 */
import { XP_REWARDS } from "./constants";
import type { XpEvent, XpEventType } from "./types";
import { readJson, writeJson } from "@/lib/storage/guest";

/** localStorage key for the log (namespaced by the guest.ts PREFIX). */
const EVENTS_KEY = "xp-events";

/** CustomEvent fired (same tab) after the log changes. */
const EVENTS_CHANGE_EVENT = "techpath:xp-events:change";

/** Module-level cache of the parsed log — the STABLE snapshot reference. */
let cachedEvents: XpEvent[] | null = null;

/** Read the log. Missing/corrupt storage → empty log, never an error. */
export function readEvents(): XpEvent[] {
  return readJson<XpEvent[]>(EVENTS_KEY) ?? [];
}

/**
 * Stable snapshot for React. Caches the parse so consecutive calls return
 * the SAME array reference (useSyncExternalStore equality contract). Callers
 * must invalidate the cache after any write.
 */
export function getXpEventsSnapshot(): XpEvent[] {
  if (cachedEvents === null) cachedEvents = readEvents();
  return cachedEvents;
}

/**
 * Subscribe to log changes. Returns an unsubscribe function for React.
 * Handles both same-tab writes (CustomEvent) and other-tab edits (storage).
 */
export function subscribeToXpEvents(onChange: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== `techpath:${EVENTS_KEY}`) return;
    cachedEvents = null; // another tab wrote → re-parse on next read
    onChange();
  };
  window.addEventListener(EVENTS_CHANGE_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(EVENTS_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

/**
 * Append one XP event and persist it.
 *
 * The amount is looked up from the single XP_REWARDS table at WRITE time
 * and stamped onto the event (denormalized) — so a later change to the
 * reward curve rewrites history gracefully instead of moving the goalposts.
 *
 * Returns the new array so callers can update state in the same breath.
 */
export function recordXpEvent(
  type: XpEventType,
  now: Date = new Date(),
): XpEvent[] {
  // Read the FRESH persisted log (not the cached snapshot): the cache is a
  // React-read optimization; writes should always build on reality.
  const events = readEvents();
  const event: XpEvent = {
    // timestamp + random suffix keeps ids unique even for two events in the
    // same millisecond (e.g. rapid double-check-in).
    id: `${type}-${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    amount: XP_REWARDS[type],
    occurredAt: now.toISOString(),
  };
  const next = [...events, event];
  writeJson(EVENTS_KEY, next);
  cachedEvents = next; // refresh the stable snapshot BEFORE notifying
  window.dispatchEvent(new Event(EVENTS_CHANGE_EVENT));
  return next;
}

/** Lifetime XP = Σ all event amounts. O(n); trivial at guest scale. */
export function totalXp(events: XpEvent[] = readEvents()): number {
  return events.reduce((sum, e) => sum + e.amount, 0);
}

/**
 * Recent events, newest first — feeds the activity feed UI.
 * ISO strings sort lexicographically AND chronologically (both
 * zero-padded), so a plain localeCompare is a valid reverse-chronologic sort.
 */
export function recentEvents(events: XpEvent[], limit = 8): XpEvent[] {
  return [...events]
    .sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))
    .slice(0, limit);
}

/**
 * True when a CHECK_IN already landed on the current LOCAL calendar day —
 * the once-per-day cap. It is a derived read over the log, so it can never
 * disagree with what the user actually earned.
 *
 * Timezone correctness: `occurredAt` is stored as UTC (ISO 8601). Comparing
 * it against "today" in raw UTC would let a user check in "early" across the
 * date line and double-dip in their real evening. Instead we convert both
 * timestamps to LOCAL wall-clock parts (getFullYear/getMonth/getDate) and
 * compare those, which is exactly how the user perceives their own day.
 */
export function hasCheckedInToday(
  events: XpEvent[],
  now: Date = new Date(),
): boolean {
  return events.some(
    (e) => e.type === "CHECK_IN" && isSameLocalDay(e.occurredAt, now),
  );
}

/** Are two instants on the same calendar day in the USER's timezone? */
function isSameLocalDay(occurredAtIso: string, now: Date): boolean {
  const then = new Date(occurredAtIso);
  return (
    then.getFullYear() === now.getFullYear() &&
    then.getMonth() === now.getMonth() &&
    then.getDate() === now.getDate()
  );
}