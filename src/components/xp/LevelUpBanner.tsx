/**
 * LevelUpBanner — transient celebration when a check-in crosses a threshold.
 *
 * This is pure presentation. The DECISION that a level-up happened lives in
 * the dashboard handler (`beforeLevel < afterLevel`), because only the
 * dashboard owns the before/after snapshots. This component just renders the
 * resulting message dramatically.
 */
import { Trophy } from "lucide-react";

interface Props {
  /** e.g. "Level 3!" — rendered inside the banner. */
  message: string;
}

export function LevelUpBanner({ message }: Props) {
  return (
    <div className="animate-level-up pointer-events-none fixed inset-x-0 top-8 z-50 flex justify-center px-4">
      <div className="flex items-center gap-3 rounded-2xl border border-amber-500/40 bg-zinc-900/95 px-6 py-4 shadow-2xl shadow-amber-500/20">
        <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-black">
          <Trophy className="size-5" />
        </span>
        <div>
          <p className="text-lg font-bold text-amber-300">LEVEL UP</p>
          <p className="text-sm text-zinc-300">You reached {message}</p>
        </div>
      </div>
    </div>
  );
}