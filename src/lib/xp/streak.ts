/**
 * Streak + daily stats — PURE derivations over the existing XP event log
 * (Phase 3). No new storage: the append-only event log already carries a
 * timestamp per event, so "which local days were active" is a projection.
 *
 * GOLDEN RULE respected: streaks are never stored. Every read recomputes
 * consecutive active days by scanning the log, so a refunded event or a
 * corrected timestamp fixes the streak automatically, and the math is
 * directly unit-testable.
 *
 * TIMEZONE RULE: "today" and every day key are the USER's local calendar
 * day (getFullYear/getMonth/getDate), never server UTC — exactly like the
 * once-per-day check-in cap in Phase 1.
 */
import type { XpEvent } from "./types";

/**
 * Local calendar-day key "YYYY-MM-DD" for an instant. Two events at 23:59
 * and 00:01 land on different keys; two events separated by an hour never
 * double-credit the same day.
 */
export function localDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Copy shifted by a number of LOCAL calendar days (DST-safe). */
export function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

/**
 * The set of active local day keys in the log — the "append-only
 * (userId, date) with unique per-user-per-day key" from the plan. A day
 * counts once no matter how many events it holds (no double-credit).
 */
export function activeDays(events: XpEvent[]): Set<string> {
  const days = new Set<string>();
  for (const event of events) {
    days.add(localDateString(new Date(event.occurredAt)));
  }
  return days;
}

/**
 * Current streak: consecutive active days ending today — or ending
 * YESTERDAY when today hasn't seen activity yet (the streak is still alive
 * until local midnight). A missed day anywhere resets it to 0.
 */
export function streakDays(events: XpEvent[], now: Date = new Date()): number {
  const days = activeDays(events);
  let cursor = now;
  if (!days.has(localDateString(cursor))) {
    cursor = addDays(cursor, -1); // today pending → streak survives from yesterday
  }
  let count = 0;
  while (days.has(localDateString(cursor))) {
    count++;
    cursor = addDays(cursor, -1);
  }
  return count;
}

/**
 * Longest streak ever observed — the personal best shown next to the
 * flame. Computed over the sorted distinct active days.
 */
export function longestStreak(events: XpEvent[]): number {
  const keys = [...activeDays(events)].sort();
  if (keys.length === 0) return 0;

  // Day ordinals (ms/86400000 rounded) make consecutive-day math DST-proof.
  const ordinal = (key: string): number => {
    const [y, m, d] = key.split("-").map(Number);
    return Math.round(new Date(y, m - 1, d).getTime() / 86400000);
  };

  let best = 1;
  let run = 1;
  let prev = ordinal(keys[0]);
  for (let i = 1; i < keys.length; i++) {
    const current = ordinal(keys[i]);
    if (current === prev + 1) {
      run++;
    } else {
      run = 1;
    }
    if (run > best) best = run;
    prev = current;
  }
  return best;
}

/** Sum of XP earned on a specific local day key. */
export function xpOnDay(events: XpEvent[], day: string): number {
  return events.reduce((sum, event) => {
    return localDateString(new Date(event.occurredAt)) === day
      ? sum + event.amount
      : sum;
  }, 0);
}

/** Today's XP total (local calendar day). */
export function xpToday(events: XpEvent[], now: Date = new Date()): number {
  return xpOnDay(events, localDateString(now));
}

export interface HeatmapDay {
  /** "YYYY-MM-DD" local, or "" for a padded empty cell in the first column. */
  date: string;
  /** Number of events that day (0 = inactive). */
  count: number;
}

/**
 * GitHub-style heatmap grid: `weeks` columns of 7 days each (Sun→Sat), the
 * LAST column always containing today. Days before the first full week are
 * padded with empty cells. Counts are per-local-day, deduplicated by key.
 */
export function heatmapWeeks(
  events: XpEvent[],
  weeks = 16,
  now: Date = new Date(),
): HeatmapDay[][] {
  const counts = new Map<string, number>();
  for (const event of events) {
    const key = localDateString(new Date(event.occurredAt));
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  const today = addDays(now, 0);
  const todayWeekday = today.getDay(); // 0 = Sunday
  // Sunday that begins the current week (the last column's start).
  const lastColStart = addDays(today, -todayWeekday);

  const columns: HeatmapDay[][] = [];
  for (let column = 0; column < weeks; column++) {
    const colStart = addDays(lastColStart, (column - (weeks - 1)) * 7);
    const week: HeatmapDay[] = [];
    for (let day = 0; day < 7; day++) {
      const date = addDays(colStart, day);
      if (date.getTime() > today.getTime()) {
        week.push({ date: "", count: 0 }); // future padding
        continue;
      }
      const key = localDateString(date);
      week.push({ date: key, count: counts.get(key) ?? 0 });
    }
    columns.push(week);
  }
  return columns;
}
