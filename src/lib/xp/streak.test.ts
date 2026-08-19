/**
 * Tests for streak + daily-stat derivations — the Phase 3 numeric contract.
 *
 * Events are built from LOCAL calendar dates (new Date(y, m-1, d, ...)),
 * and `now` is the same local-day instant, so the assertions are valid in
 * any timezone the test machine runs in.
 */
import { describe, expect, it } from "vitest";
import type { XpEvent } from "./types";
import {
  activeDays,
  addDays,
  heatmapWeeks,
  localDateString,
  longestStreak,
  streakDays,
  xpOnDay,
  xpToday,
} from "./streak";

/** Event on a fixed local date (time is normalized to noon to dodge DST). */
const on = (y: number, m: number, d: number, amount = 10): XpEvent => ({
  id: `${y}-${m}-${d}`,
  type: "CHECK_IN",
  amount,
  occurredAt: new Date(y, m, d, 12, 0, 0).toISOString(),
});

const TODAY = new Date(2026, 0, 15, 12, 0, 0); // local 2026-01-15

describe("localDateString", () => {
  it("zero-pads month and day", () => {
    expect(localDateString(new Date(2026, 0, 5, 9, 30))).toBe("2026-01-05");
    expect(localDateString(new Date(2026, 10, 25, 23, 59))).toBe("2026-11-25");
  });

  it("treats an instant just before/after midnight as different days", () => {
    const beforeMidnight = new Date(2026, 0, 14, 23, 59, 59);
    const afterMidnight = new Date(2026, 0, 15, 0, 0, 1);
    expect(localDateString(beforeMidnight)).not.toBe(
      localDateString(afterMidnight),
    );
  });
});

describe("activeDays (no double-credit)", () => {
  it("collapses many events on one day into a single key", () => {
    const events = [
      on(2026, 0, 14, 10),
      on(2026, 0, 14, 50),
      on(2026, 0, 14, 25),
    ];
    expect(activeDays(events)).toEqual(new Set(["2026-01-14"]));
  });

  it("is empty for an empty log", () => {
    expect(activeDays([]).size).toBe(0);
  });
});

describe("streakDays (current streak)", () => {
  it("counts consecutive active days including today", () => {
    const events = [on(2026, 0, 13), on(2026, 0, 14), on(2026, 0, 15)];
    expect(streakDays(events, TODAY)).toBe(3);
  });

  it("keeps the streak alive when today is pending (active through yesterday)", () => {
    const events = [on(2026, 0, 12), on(2026, 0, 13), on(2026, 0, 14)];
    expect(streakDays(events, TODAY)).toBe(3);
  });

  it("resets to 0 when BOTH today and yesterday are inactive", () => {
    const events = [on(2026, 0, 11), on(2026, 0, 12)]; // gap on 13/14
    expect(streakDays(events, TODAY)).toBe(0);
  });

  it("resets to 0 on any gap — a missed day breaks the chain", () => {
    // active 12,13 then gap 14, active 15
    const events = [on(2026, 0, 12), on(2026, 0, 13), on(2026, 0, 15)];
    expect(streakDays(events, TODAY)).toBe(1);
  });

  it("does not double-count a day with many events", () => {
    const events = [
      on(2026, 0, 13),
      on(2026, 0, 14),
      on(2026, 0, 14, 50),
      on(2026, 0, 15),
    ];
    expect(streakDays(events, TODAY)).toBe(3);
  });

  it("is 0 for an empty log", () => {
    expect(streakDays([], TODAY)).toBe(0);
  });
});

describe("longestStreak", () => {
  it("finds the best run across a gap", () => {
    // 1–3 Jan (3) then gap then 6–10 Jan (5)
    const events = [
      on(2026, 0, 1),
      on(2026, 0, 2),
      on(2026, 0, 3),
      on(2026, 0, 6),
      on(2026, 0, 7),
      on(2026, 0, 8),
      on(2026, 0, 9),
      on(2026, 0, 10),
    ];
    expect(longestStreak(events)).toBe(5);
  });

  it("is 0 for an empty log and 1 for a single day", () => {
    expect(longestStreak([])).toBe(0);
    expect(longestStreak([on(2026, 0, 15)])).toBe(1);
  });
});

describe("xpOnDay / xpToday", () => {
  it("sums only that local day's event amounts", () => {
    const events = [on(2026, 0, 14, 25), on(2026, 0, 15, 50), on(2026, 0, 15, 100)];
    expect(xpOnDay(events, "2026-01-15")).toBe(150);
    expect(xpToday(events, TODAY)).toBe(150);
  });

  it("is 0 when nothing happened today", () => {
    expect(xpToday([on(2026, 0, 1)], TODAY)).toBe(0);
  });
});

describe("heatmapWeeks", () => {
  it("returns the requested number of 7-day columns ending with today", () => {
    const weeks = heatmapWeeks([], 16, TODAY);
    expect(weeks).toHaveLength(16);
    for (const week of weeks) expect(week).toHaveLength(7);
    // Last column's last populated cell is today's key.
    const todayKey = localDateString(TODAY);
    expect(weeks[15].some((day) => day.date === todayKey)).toBe(true);
  });

  it("counts events per local day (deduplicated by column placement)", () => {
    const events = [
      on(2026, 0, 15, 10), // today
      on(2026, 0, 15, 50), // same day → count 2
      on(2026, 0, 1), // inside the 16-week window
    ];
    const weeks = heatmapWeeks(events, 16, TODAY);
    const cells = weeks.flat();
    const todayCell = cells.find((day) => day.date === localDateString(TODAY))!;
    const firstOfMonth = cells.find((day) => day.date === "2026-01-01")!;
    expect(todayCell.count).toBe(2);
    expect(firstOfMonth.count).toBe(1);
  });

  it("pads future cells with empty dates and count 0", () => {
    const weeks = heatmapWeeks([], 1, TODAY); // 1 column ending today
    const futureCells = weeks[0].filter((day) => day.date === "");
    expect(futureCells.length).toBe(7 - (TODAY.getDay() + 1));
    for (const cell of futureCells) expect(cell.count).toBe(0);
  });
});

describe("addDays", () => {
  it("returns a NEW date shifted by local days (input untouched)", () => {
    const base = new Date(2026, 0, 15, 12, 0, 0);
    const next = addDays(base, 1);
    expect(next.getDate()).toBe(16);
    expect(base.getDate()).toBe(15);
    expect(next).not.toBe(base);
  });
});
