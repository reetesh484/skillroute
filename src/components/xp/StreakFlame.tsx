/**
 * StreakFlame — the habit proof: current streak with a flame, personal best
 * alongside. Pure display of two derived numbers.
 */
import { Flame } from "lucide-react";

interface Props {
  streak: number;
  best: number;
}

export function StreakFlame({ streak, best }: Props) {
  return (
    <div className="flex items-center gap-4 rounded-3xl border border-orange-500/30 bg-orange-500/5 p-5">
      <span
        className={[
          "flex size-12 items-center justify-center rounded-full",
          streak > 0
            ? "bg-gradient-to-br from-orange-400 to-red-500 text-black shadow-lg shadow-orange-500/30"
            : "bg-zinc-800 text-zinc-500",
        ].join(" ")}
      >
        <Flame className="size-6" />
      </span>
      <div>
        <p className="text-2xl font-black leading-none text-orange-400">
          {streak} <span className="text-sm font-semibold text-orange-200/70">day{streak === 1 ? "" : "s"}</span>
        </p>
        <p className="mt-1 text-xs text-zinc-400">
          {streak === 0
            ? "Start today to ignite your streak"
            : `Best: ${best} day${best === 1 ? "" : "s"}`}
        </p>
      </div>
    </div>
  );
}