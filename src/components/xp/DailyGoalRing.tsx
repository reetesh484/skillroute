/**
 * DailyGoalRing — an SVG ring showing today's XP vs the daily goal. Pure
 * display of a derived fraction; width/arc are driven by progress.
 */
interface Props {
  todayXp: number;
  goal: number;
}

export function DailyGoalRing({ todayXp, goal }: Props) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(1, goal > 0 ? todayXp / goal : 0);
  const done = progress >= 1;

  return (
    <div className="flex items-center gap-4 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-5">
      <div className="relative size-20 shrink-0">
        <svg viewBox="0 0 80 80" className="size-20 -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            strokeWidth="8"
            className="stroke-zinc-800"
          />
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            className={
              done
                ? "stroke-emerald-400 transition-all duration-500"
                : "stroke-teal-400 transition-all duration-500"
            }
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center">
          {done ? (
            <span className="text-lg font-black text-emerald-400">✓</span>
          ) : (
            <span className="text-sm font-bold text-zinc-100">
              {Math.round(progress * 100)}%
            </span>
          )}
        </span>
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
          Daily goal
        </p>
        <p className="mt-1 text-sm text-zinc-300">
          {todayXp} / {goal} XP today
        </p>
        <p className="text-xs text-zinc-500">
          {done ? "Goal reached — nice work!" : `${goal - todayXp} XP to go`}
        </p>
      </div>
    </div>
  );
}