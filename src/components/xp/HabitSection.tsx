/**
 * HabitSection — Phase 3 orchestrator: streak flame + daily goal ring +
 * activity heatmap, all derived live from the XP event log and the stored
 * daily-goal setting.
 *
 * DATA FLOW (all derived, nothing cached):
 *   events (from the dashboard's useSyncExternalStore) + goal (its own store)
 *     ▼
 *   streakDays(events) · longestStreak(events) · xpToday(events)
 *   heatmapWeeks(events)
 *     ▼
 *   pure display components render
 */
"use client";

import { useState, useSyncExternalStore } from "react";
import { Minus, Plus } from "lucide-react";
import type { XpEvent } from "@/lib/xp/types";
import {
  getDailyGoalSnapshot,
  setDailyGoal,
  subscribeToDailyGoal,
} from "@/lib/goals/store";
import {
  heatmapWeeks,
  longestStreak,
  streakDays,
  xpToday,
} from "@/lib/xp/streak";
import { StreakFlame } from "./StreakFlame";
import { DailyGoalRing } from "./DailyGoalRing";
import { Heatmap } from "./Heatmap";

const GOAL_STEP = 25;

interface Props {
  events: XpEvent[];
}

export function HabitSection({ events }: Props) {
  const goal = useSyncExternalStore(
    subscribeToDailyGoal,
    getDailyGoalSnapshot,
    () => 100,
  );
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(goal);

  const streak = streakDays(events);
  const best = longestStreak(events);
  const today = xpToday(events);
  const weeks = heatmapWeeks(events);

  const save = (value: number) => {
    const stored = setDailyGoal(value);
    setDraft(stored);
    setEditing(false);
  };

  return (
    <section className="mt-6 space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <StreakFlame streak={streak} best={best} />
        <DailyGoalRing todayXp={today} goal={goal} />
      </div>

      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
          Daily goal setting
        </h2>
        {!editing ? (
          <button
            type="button"
            onClick={() => {
              setDraft(goal);
              setEditing(true);
            }}
            className="text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
          >
            Edit ({goal} XP)
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDraft((value) => Math.max(25, value - GOAL_STEP))}
              className="flex size-7 items-center justify-center rounded-full bg-zinc-800 text-zinc-300 transition-colors hover:bg-zinc-700"
              aria-label="Decrease goal"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-16 text-center text-sm font-bold text-zinc-100">
              {draft} XP
            </span>
            <button
              type="button"
              onClick={() => setDraft((value) => value + GOAL_STEP)}
              className="flex size-7 items-center justify-center rounded-full bg-zinc-800 text-zinc-300 transition-colors hover:bg-zinc-700"
              aria-label="Increase goal"
            >
              <Plus className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => save(draft)}
              className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25"
            >
              Save
            </button>
          </div>
        )}
      </div>

      <Heatmap weeks={weeks} />
    </section>
  );
}