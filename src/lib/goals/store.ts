/**
 * Daily goal — a user setting, not an event.
 *
 * Unlike XP and streaks (which are DERIVED from the event log), the daily
 * XP target is an input the user chooses, so it IS stored — as a single
 * number in localStorage, exposed through the same stable-snapshot +
 * subscription pattern as the other guest stores so the UI stays live.
 */
import { readJson, writeJson } from "@/lib/storage/guest";

/** Sensible starting target: ~2 node completions, or a check-in + 3 nodes. */
export const DEFAULT_DAILY_GOAL = 100;

/** localStorage key for the goal (namespaced by guest.ts PREFIX). */
const GOAL_KEY = "daily-goal";

/** Same-tab CustomEvent fired after the goal changes. */
const GOAL_CHANGE_EVENT = "techpath:daily-goal:change";

/** Module-level cache of the parsed goal — the STABLE snapshot ref. */
let cachedGoal: number | null = null;

/** Read the target. Missing/corrupt → the default, never an error. */
export function readDailyGoal(): number {
  const value = readJson<number>(GOAL_KEY);
  return typeof value === "number" && value > 0 ? value : DEFAULT_DAILY_GOAL;
}

/** Stable snapshot for React (useSyncExternalStore equality contract). */
export function getDailyGoalSnapshot(): number {
  if (cachedGoal === null) cachedGoal = readDailyGoal();
  return cachedGoal;
}

/** Subscribe to goal changes (same-tab event + cross-tab storage). */
export function subscribeToDailyGoal(onChange: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== `techpath:${GOAL_KEY}`) return;
    cachedGoal = null;
    onChange();
  };
  window.addEventListener(GOAL_CHANGE_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(GOAL_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

/** Persist a new target. Clamped to a sane range. Returns the stored value. */
export function setDailyGoal(goal: number): number {
  const clamped = Math.max(1, Math.min(10000, Math.round(goal)));
  writeJson(GOAL_KEY, clamped);
  cachedGoal = clamped;
  window.dispatchEvent(new Event(GOAL_CHANGE_EVENT));
  return clamped;
}
