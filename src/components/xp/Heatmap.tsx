/**
 * Heatmap — GitHub-style activity calendar. Pure display over the derived
 * `heatmapWeeks` grid; each cell is colored by event count intensity.
 */
import type { HeatmapDay } from "@/lib/xp/streak";

interface Props {
  weeks: HeatmapDay[][];
}

/** Stable intensity classes per count bucket — keys are the buckets. */
const INTENSITY: Record<number, string> = {
  0: "bg-zinc-800",
  1: "bg-amber-900/70",
  2: "bg-amber-700/70",
  3: "bg-amber-500/80",
};

function cellClass(day: HeatmapDay): string {
  if (day.date === "") return "bg-zinc-900";
  const bucket = day.count >= 3 ? 3 : day.count;
  return INTENSITY[bucket];
}

export function Heatmap({ weeks }: Props) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
          Activity
        </p>
        <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
          less
          {[0, 1, 2, 3].map((bucket) => (
            <span key={bucket} className={`size-2.5 rounded-sm ${INTENSITY[bucket]}`} />
          ))}
          more
        </div>
      </div>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((day, dayIndex) => (
              <div
                key={dayIndex}
                title={
                  day.date === ""
                    ? undefined
                    : `${day.date}: ${day.count} action${day.count === 1 ? "" : "s"}`
                }
                className={`size-3 rounded-[3px] ${cellClass(day)}`}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-zinc-500">
        Last {weeks.length} weeks · any XP-earning action counts
      </p>
    </div>
  );
}