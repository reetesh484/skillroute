/**
 * TYPES for the XP system.
 *
 * The golden rule that guides this whole codebase:
 *   "store events and dependencies (source of truth); compute stats on read."
 * The `XpEvent` log below is the source of truth. Totals, levels and
 * progress are always DERIVED from it — never stored alongside it — so a
 * refund, a backfill, or a bug can be replayed and recomputed.
 */

/** The kinds of activity that grant XP. Each maps to a fixed amount. */
export type XpEventType =
  | "CHECK_IN" // daily check-in: the core habit loop (Phase 1)
  | "NODE_COMPLETE" // finished a roadmap node (Phase 2)
  | "REVIEW_CORRECT"; // answered a spaced-repetition drill correctly (Phase 5)

/** A single XP-awarding action, appended to the guest event log. */
export interface XpEvent {
  /** Unique id: `${type}-${timestamp}-${random}` — safe for React keys. */
  id: string;
  type: XpEventType;
  /** XP granted. Denormalized onto the event so sums need no join/lookup. */
  amount: number;
  /** ISO 8601 timestamp of the action, client clock. */
  occurredAt: string;
}

/**
 * Derived read-model handed to the UI. Never stored — recomputed from
 * the event log + thresholds on every render via `getLevelInfo(xp)`.
 */
export interface LevelInfo {
  /** 1-based human level number (e.g. "Level 4"). */
  level: number;
  /** 0-based index into the thresholds array (what the binary search returns). */
  index: number;
  /** Lifetime total XP. */
  currentXp: number;
  /** XP required just to be holding this level. */
  levelFloorXp: number;
  /** XP required to reach the NEXT level. null when maxed out. */
  nextLevelXp: number | null;
  /** Fraction 0..1 from the current floor to the next threshold. */
  progress: number;
  /** progress * 100 rounded, ready for a width/% readout. */
  progressPct: number;
  /** True when past the final threshold — bar stays full. */
  isMaxLevel: boolean;
}