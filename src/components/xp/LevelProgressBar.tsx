/**
 * LevelProgressBar — pure display of a LevelInfo.
 *
 * Renders the fraction `info.progress` as a width. The math itself lives in
 * src/lib/xp/levels.ts; this component ONLY maps numbers to pixels, which
 * keeps every render deterministic and servers as the single visual contract
 * for "how far to the next level".
 */
import type { LevelInfo } from "@/lib/xp/types";

interface Props {
  info: LevelInfo;
}

export function LevelProgressBar({ info }: Props) {
  // Maxed out → full bar and a closed caption; otherwise show the target.
  const caption = info.isMaxLevel
    ? "MAX LEVEL"
    : `${info.progressPct}% to Level ${info.level + 1}`;

  return (
    <div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-800">
        {/* Width is driven purely by derived progress — no inline business logic. */}
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500 ease-out"
          style={{ width: `${info.progressPct}%` }}
        />
      </div>
      <p className="mt-2 text-xs font-medium tracking-wide text-zinc-400">
        {info.currentXp} XP earned · {caption}
      </p>
    </div>
  );
}