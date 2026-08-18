/**
 * XP thresholds and per-action rewards — the tunable numbers of the app.
 *
 * XP_LEVEL_THRESHOLDS is the core data structure of the level system:
 * a MONOTONIC (non-decreasing) SORTED array where index `i` holds the
 * minimum XP required to HOLD level `i + 1`.
 *
 *     index:    0     1     2      3       4       ...
 *     XP:      [0,   100,   300,   650,    1200,   ...]
 *               ^                                 ^
 *         Level 1 holds from 0 XP          Level 5 needs 1200 XP
 *
 * Why an array + binary search instead of a counter?
 *   1. A level is a RANGE over XP, so "level = f(xp)" is a lookup, not a
 *      stored number — no drift, no cached inconsistency.
 *   2. Sorted + monotonic makes EVERY lookup O(log n) (binary search),
 *      regardless of how many levels we add later.
 *   3. It reads as a pure table, so tuning feels like editing constants.
 *
 * The curve is Duolingo-flavored: early thresholds are small so new users
 * hit a satisfying "Level 2!" within minutes; later ones grow aggressively
 * so a high level carries real signal about sustained effort.
 */
export const XP_LEVEL_THRESHOLDS: readonly number[] = [
  0, // Level 1  — everyone starts here
  100, // Level 2
  300, // Level 3
  650, // Level 4
  1200, // Level 5
  2000, // Level 6
  3200, // Level 7
  5000, // Level 8
  7500, // Level 9
  10000, // Level 10 — current cap
] as const;

/**
 * XP granted per action type.
 *
 * One object, keyed by `XpEventType`, so events and rewards can never
 * disagree: `recordXpEvent` reads the amount from here at write time and
 * stamps it onto the event (denormalized on purpose, see types.ts).
 */
export const XP_REWARDS = {
  CHECK_IN: 25, // once per day — enforced by hasCheckedInToday (see events.ts)
  NODE_COMPLETE: 50, // finishing a roadmap node (Phase 2)
  REVIEW_CORRECT: 15, // a correct spaced-repetition answer (Phase 5)
} as const;

/** Type of the rewards table — found via its own keys, no manual literals. */
export type XpRewards = typeof XP_REWARDS;