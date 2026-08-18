/**
 * Tests for the level math — the single most important numeric contract in
 * the app. Covers the edge cases the UI depends on:
 *   - 0 XP (fresh user)          → Level 1
 *   - EXACT threshold boundary   → levels up (100 XP is Level 2)
 *   - one below a threshold      → stays on the previous level
 *   - past the final threshold   → max level, full bar, no next level
 *
 * The "expand loop" cases compress many threshold transitions into data
 * instead of hand-writing each one.
 */
import { describe, expect, it } from "vitest";
import {
  XP_LEVEL_THRESHOLDS,
} from "./constants";
import {
  getLevel,
  getLevelInfo,
  levelIndex,
  levelProgress,
  xpForNextLevel,
} from "./levels";

describe("XP_LEVEL_THRESHOLDS", () => {
  it("starts every user at Level 1 (threshold[0] === 0)", () => {
    expect(XP_LEVEL_THRESHOLDS[0]).toBe(0);
  });

  it("is strictly increasing — a hard requirement for binary search", () => {
    for (let i = 1; i < XP_LEVEL_THRESHOLDS.length; i++) {
      expect(XP_LEVEL_THRESHOLDS[i]).toBeGreaterThan(XP_LEVEL_THRESHOLDS[i - 1]);
    }
  });
});

describe("levelIndex", () => {
  it("returns index 0 for 0 XP", () => {
    expect(levelIndex(0)).toBe(0);
  });

  it("never returns -1, even for absurdly low input", () => {
    expect(levelIndex(-50)).toBe(0); // clamps to the first level, no underflow
  });

  it("levels up exactly AT a threshold boundary", () => {
    expect(levelIndex(100)).toBe(1); // 100 is Level 2
    expect(levelIndex(650)).toBe(3); // 650 is Level 4
  });

  it("stays on the previous level one point BELOW a threshold", () => {
    expect(levelIndex(99)).toBe(0);
    expect(levelIndex(649)).toBe(2);
  });
});

describe("getLevel / xpForNextLevel", () => {
  it("agrees with the array across every boundary", () => {
    for (let i = 0; i < XP_LEVEL_THRESHOLDS.length; i++) {
      expect(getLevel(XP_LEVEL_THRESHOLDS[i])).toBe(i + 1);
    }
  });

  it("returns the next threshold, or null when maxed", () => {
    expect(xpForNextLevel(99)).toBe(100);
    const max = XP_LEVEL_THRESHOLDS[XP_LEVEL_THRESHOLDS.length - 1];
    expect(xpForNextLevel(max)).toBeNull();
  });
});

describe("levelProgress", () => {
  it("is exactly 0 at a threshold floor", () => {
    expect(levelProgress(100)).toBe(0); // just hit Level 2 → 0% of the way to Level 3
  });

  it("is 1.0 past the final threshold (full bar)", () => {
    const max = XP_LEVEL_THRESHOLDS[XP_LEVEL_THRESHOLDS.length - 1];
    expect(levelProgress(max)).toBe(1);
    expect(levelProgress(max + 5000)).toBe(1);
  });

  it("is the midpoint between two thresholds", () => {
    // Level 1: floor 0 → ceiling 100, so 50 XP is exactly halfway
    expect(levelProgress(50)).toBe(0.5);
  });

  it("stays within [0, 1] across a wide sweep of xp", () => {
    for (let xp = 0; xp <= 15000; xp += 7) {
      const p = levelProgress(xp);
      expect(p).toBeGreaterThanOrEqual(0);
      expect(p).toBeLessThanOrEqual(1);
    }
  });
});

describe("getLevelInfo (the UI bundle)", () => {
  it("builds a sane read-model for a fresh user", () => {
    const info = getLevelInfo(0);
    expect(info).toMatchObject({
      level: 1,
      index: 0,
      currentXp: 0,
      levelFloorXp: 0,
      nextLevelXp: 100,
      progress: 0,
      progressPct: 0,
      isMaxLevel: false,
    });
  });

  it("reports maxed state past the last threshold", () => {
    const max = XP_LEVEL_THRESHOLDS[XP_LEVEL_THRESHOLDS.length - 1];
    const info = getLevelInfo(max);
    expect(info.isMaxLevel).toBe(true);
    expect(info.nextLevelXp).toBeNull();
    expect(info.progressPct).toBe(100);
  });

  it("round-trips progressPct against progress", () => {
    expect(getLevelInfo(50).progressPct).toBe(50);
  });
});