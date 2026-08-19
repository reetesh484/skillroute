/**
 * XpDashboard — the Phase 1 orchestrator and the only component that owns
 * mutable guest state.
 *
 * DATA FLOW (top to bottom):
 *
 *   useSyncExternalStore(subscribeToXpEvents, getXpEventsSnapshot)
 *     │   the log is the single source of truth; React subscribes to it
 *     ▼
 *   events (XpEvent[])  ──►  totalXp(events)  ──►  getLevelInfo(xp)
 *                                    │                     │  (READ: pure derivation)
 *                                    ▼                     ▼
 *                           LevelProgressBar          badge / counter / feed
 *
 *   click [Check in] ──► checkIn()
 *        compute beforeLevel  (from current snapshot)
 *        recordXpEvent("CHECK_IN")   (WRITE: append → localStorage → notify)
 *        compute afterLevel          (from the returned array)
 *        after > before  →  setLevelUp("Level N!")   (transient banner)
 *
 * KEY RULE ON DISPLAY:
 * We NEVER store level or total XP as state. Every render derives them from
 * the `events` snapshot live. That single source of truth is what makes the
 * tests meaningful and the UI impossible to desync.
 *
 * WHY useSyncExternalStore instead of useState + useEffect?
 *   - No setState-in-effect (it's the canonical external-store hook).
 *   - No hydration mismatch: server snapshot is [], client shows the log.
 *   - Free cross-tab sync via the module's storage listener.
 */
"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { ActivityFeed } from "./ActivityFeed";
import { CheckInButton } from "./CheckInButton";
import { HabitSection } from "./HabitSection";
import { LevelProgressBar } from "./LevelProgressBar";
import { LevelUpBanner } from "./LevelUpBanner";
import { getLevel, getLevelInfo } from "@/lib/xp/levels";
import {
  getXpEventsSnapshot,
  hasCheckedInToday,
  recentEvents,
  recordXpEvent,
  subscribeToXpEvents,
} from "@/lib/xp/events";
import type { XpEvent } from "@/lib/xp/types";

const LEVEL_UP_DISMISS_MS = 3500;
const CHECK_IN_FLASH_MS = 250;

export function XpDashboard() {
  // The event log, reactively. Empty array is the SSR/server snapshot so
  // server markup and first client paint agree (no hydration warning).
  const events = useSyncExternalStore(
    subscribeToXpEvents,
    getXpEventsSnapshot,
    () => [],
  );

  // Transient UI state — deliberately NOT part of the store.
  const [pending, setPending] = useState(false);
  const [levelUp, setLevelUp] = useState<string | null>(null);
  const levelUpTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const checkIn = () => {
    // Defensive cap guard: the button is disabled, but never reward a call
    // that slipped in anyway (e.g. queued click from before the re-render).
    if (hasCheckedInToday(events)) return;

    // 1. Snapshot level BEFORE the write so we can detect a threshold cross.
    const beforeLevel = getLevel(totalXpOf(events));
    setPending(true);

    // Tiny yield so the "Granting XP…" pull-in is visible before the write.
    setTimeout(() => {
      // 2. Append the event (source of truth). Returns the new log, which
      //    doubles as the after-state — no need to re-read anything.
      const next = recordXpEvent("CHECK_IN");
      setPending(false);

      // 3. Re-derive after the write:
      const afterLevel = getLevel(totalXpOf(next));
      if (afterLevel > beforeLevel) {
        setLevelUp(`Level ${afterLevel}`);
        if (levelUpTimer.current) clearTimeout(levelUpTimer.current);
        levelUpTimer.current = setTimeout(
          () => setLevelUp(null),
          LEVEL_UP_DISMISS_MS,
        );
      }
    }, CHECK_IN_FLASH_MS);
  };

  // Derived read-model — recomputed fresh every render from the event log.
  const info = getLevelInfo(totalXpOf(events));
  const feed = recentEvents(events);
  // Once-per-day cap: becomes true the instant today's check-in lands and
  // stays true until local midnight, flipping the button disabled.
  const checkedInToday = hasCheckedInToday(events);

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10">
      {levelUp && <LevelUpBanner message={levelUp} />}

      <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium tracking-wide text-zinc-400">
              Progress level
            </p>
            {/* Level number is the 1-based human label; `index` is internal. */}
            <p className="mt-1 text-4xl font-black text-zinc-50">
              Level {info.level}
            </p>
          </div>
          <div className="rounded-2xl bg-zinc-800 px-4 py-2 text-right">
            <p className="text-2xl font-bold text-amber-400">
              {info.currentXp}
            </p>
            <p className="text-xs font-medium text-zinc-500">total XP</p>
          </div>
        </div>

        <div className="mt-6">
          <LevelProgressBar info={info} />
        </div>

        <div className="mt-8 flex justify-center">
          <CheckInButton
            onCheckIn={checkIn}
            pending={pending}
            checkedInToday={checkedInToday}
          />
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-2 px-1 text-sm font-semibold uppercase tracking-wider text-zinc-500">
          Habit
        </h2>
        <HabitSection events={events} />
      </section>

      <section className="mt-6">
        <h2 className="mb-2 px-1 text-sm font-semibold uppercase tracking-wider text-zinc-500">
          Recent activity
        </h2>
        <ActivityFeed events={feed} />
      </section>
    </main>
  );
}

/** Sum of event amounts — the derived XP total, kept next to its consumer. */
function totalXpOf(events: XpEvent[]): number {
  return events.reduce((sum, e) => sum + e.amount, 0);
}