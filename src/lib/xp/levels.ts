/**
 * PURE FUNCTIONS that turn a raw XP number into level information.
 *
 * "Pure" means: same input → same output; no I/O; no state; no randomness.
 * The UI calls these and never re-implements the math, and the test suite
 * can assert exhaustively on integer boundaries because everything here is
 * deterministic.
 */
import { XP_LEVEL_THRESHOLDS } from "./constants";
import type { LevelInfo } from "./types";

/**
 * 0-based level INDEX for a given XP total.
 *
 * Binary search for the RIGHTMOST index whose threshold <= xp. We maintain
 * a half-open range [lo, hi): everything < lo is definitely below xp's
 * reach, everything >= hi is definitely above it. After narrowing, `lo`
 * points just PAST the answer, so we return `lo - 1`.
 *
 * Invariant that keeps this safe: thresholds[0] === 0, so for any xp >= 0
 * the answer is at minimum index 0 — lo can never land on -1. Negative XP
 * (which shouldn't happen, but see the defensive clamp below) is coerced
 * to 0 so callers never observe an underflow index.
 *
 * Walk-through, thresholds = [0, 100, 300, 650], xp = 250:
 *   lo=0 hi=4 → mid=2 → 300 <= 250? no → hi=2
 *   lo=0 hi=2 → mid=1 → 100 <= 250? yes → lo=2
 *   lo=2 hi=2 → stop → return 2 - 1 = 1  (Level 2, since 100 <= 250 < 300)
 */
export function levelIndex(xp: number): number {
  xp = Math.max(0, xp); // clamp: XP is never negative in the event log
  let lo = 0; // answer is at least this far right
  let hi = XP_LEVEL_THRESHOLDS.length; // exclusive upper bound
  while (lo < hi) {
    // `>> 1` is integer division by two — safe here because indexes stay
    // far below 2^31, and it avoids float truncation surprises.
    const mid = (lo + hi) >> 1;
    if (XP_LEVEL_THRESHOLDS[mid] <= xp) {
      lo = mid + 1; // threshold is reachable → answer is at/right of mid
    } else {
      hi = mid; // threshold too high → answer is strictly left of mid
    }
  }
  return lo - 1;
}

/** Convenience: 1-based human level number. */
export function getLevel(xp: number): number {
  return levelIndex(xp) + 1;
}

/**
 * XP required to REACH the next level, or null once the last threshold is
 * beaten (the UI shows a full bar instead of a phantom next level).
 */
export function xpForNextLevel(xp: number): number | null {
  const nextIndex = levelIndex(xp) + 1;
  if (nextIndex >= XP_LEVEL_THRESHOLDS.length) return null;
  return XP_LEVEL_THRESHOLDS[nextIndex];
}

/**
 * Fraction 0..1 of the way from the current level's floor to the next
 * threshold. At max level returns 1 (full bar).
 *
 *     progress(xp) = (xp - floor) / (next - floor)
 *
 * The denominator is always > 0 because thresholds are strictly increasing
 * AND we only divide when next > floor (enforced by tests).
 */
export function levelProgress(xp: number): number {
  const index = levelIndex(xp);
  const next = xpForNextLevel(xp);
  if (next === null) return 1; // maxed → nothing left to progress toward
  const floor = XP_LEVEL_THRESHOLDS[index];
  return (xp - floor) / (next - floor);
}

/**
 * One-call bundle of everything the UI needs, so components read a single
 * stable shape instead of composing primitives themselves.
 */
export function getLevelInfo(xp: number): LevelInfo {
  const index = levelIndex(xp);
  const next = xpForNextLevel(xp);
  const progress = levelProgress(xp);
  return {
    level: index + 1,
    index,
    currentXp: xp,
    levelFloorXp: XP_LEVEL_THRESHOLDS[index],
    nextLevelXp: next,
    progress,
    progressPct: Math.round(progress * 100),
    isMaxLevel: next === null,
  };
}