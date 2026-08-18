/**
 * CheckInButton — the "press a button, earn XP" habit loop, capped at once
 * per day.
 *
 * Three visual states:
 *   active          → gradient CTA "Check in (+25 XP)"
 *   pending         → "Granting XP…" during the brief write pull-in
 *   checkedInToday  → DISABLED ✓ "Checked in today"
 *
 * Flow: click → parent's checkIn() → recordXpEvent("CHECK_IN") → the derived
 * total rises → the dashboard re-renders with a fresh `checkedInToday=true`,
 * flipping this button into its disabled state for the rest of the day.
 * The cap itself is enforced by the derived `hasCheckedInToday` read — this
 * component only reflects it visually.
 */
import { Check, PartyPopper } from "lucide-react";
import { XP_REWARDS } from "@/lib/xp/constants";

interface Props {
  /** Invoked by the parent dashboard; owns persistence + level-up detection. */
  onCheckIn: () => void;
  /** Locked while the "you earned XP" pull-in is animating. */
  pending?: boolean;
  /** Already checked in today → button is disabled for the rest of the day. */
  checkedInToday?: boolean;
}

export function CheckInButton({
  onCheckIn,
  pending = false,
  checkedInToday = false,
}: Props) {
  const disabled = pending || checkedInToday;

  return (
    <button
      type="button"
      onClick={onCheckIn}
      disabled={disabled}
      aria-disabled={disabled}
      className={[
        "inline-flex items-center gap-3 rounded-2xl px-6 py-4 text-lg font-semibold",
        "transition-all duration-200 active:scale-95 disabled:cursor-not-allowed",
        checkedInToday
          ? "bg-zinc-800 text-zinc-400"
          : "bg-gradient-to-br from-amber-400 to-orange-500 text-black shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 disabled:opacity-60",
      ].join(" ")}
    >
      {checkedInToday ? (
        <>
          <Check className="size-6" />
          Checked in today
        </>
      ) : (
        <>
          <PartyPopper className="size-6" />
          {pending ? "Granting XP…" : `Check in (+${XP_REWARDS.CHECK_IN} XP)`}
        </>
      )}
    </button>
  );
}