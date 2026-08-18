/**
 * RoadmapProgressBar — the weighted completion bar shared by the roadmap
 * list cards and the roadmap detail header. Pure display: width is driven
 * by the derived `pct` passed in; no logic lives here.
 */
interface Props {
  pct: number;
  caption: string;
}

export function RoadmapProgressBar({ pct, caption }: Props) {
  return (
    <div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500 ease-out"
          style={{ width: `${Math.max(0, Math.min(100, pct))}%` }}
        />
      </div>
      <p className="mt-1.5 text-xs font-medium tracking-wide text-zinc-400">
        {caption}
      </p>
    </div>
  );
}