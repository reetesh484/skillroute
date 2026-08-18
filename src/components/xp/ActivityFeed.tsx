/**
 * ActivityFeed — the "what happened" ledger.
 *
 * Renders the newest events first (sorted by recentEvents, not here) as a
 * simple read-out. This is the visible proof of the event log: every row IS
 * an XpEvent row, which is exactly the source-of-truth record persisted to
 * localStorage. Human labels + colors map one-to-one to XpEventType.
 */
import { Check, CircleCheckBig, Flame } from "lucide-react";
import type { XpEvent, XpEventType } from "@/lib/xp/types";

/** Stable presentation metadata per event type — keys mirror the data model. */
const TYPE_META: Record<
  XpEventType,
  { label: string; Icon: typeof Flame }
> = {
  CHECK_IN: { label: "Daily check-in", Icon: Flame },
  NODE_COMPLETE: { label: "Roadmap node done", Icon: CircleCheckBig },
  REVIEW_CORRECT: { label: "Review correct", Icon: Check },
};

interface Props {
  events: XpEvent[];
}

/** Compact relative time (minutes/hours/days ago) for the feed. */
function timeAgo(iso: string): string {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function ActivityFeed({ events }: Props) {
  if (events.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-700 p-6 text-center text-sm text-zinc-500">
        No activity yet — check in to earn your first XP.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-zinc-800">
      {events.map((event) => {
        const meta = TYPE_META[event.type];
        const Icon = meta.Icon;
        return (
          <li key={event.id} className="flex items-center gap-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-zinc-800 text-amber-400">
              <Icon className="size-4" />
            </span>
            <span className="flex-1 text-sm font-medium text-zinc-200">
              {meta.label}
            </span>
            <span className="text-xs text-zinc-500">{timeAgo(event.occurredAt)}</span>
            <span className="w-10 text-right text-sm font-semibold text-amber-400">
              +{event.amount}
            </span>
          </li>
        );
      })}
    </ul>
  );
}