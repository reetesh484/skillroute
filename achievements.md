# TechPath — Achievements (plain English)

> What actually got built in each phase, written for humans — no jargon, no
> internal abbreviations. Technical detail lives in `plan.md`; this doc answers
> "what can it do now?".

## Phase 1 — Scaffold + XP level system ✅

**What we set out to do:** get the app running end to end so that earning XP
and leveling up works, even before any roadmaps exist.

**What got achieved:**

- **The app boots.** A Next.js + TypeScript + Tailwind project runs locally with
  `npm run dev` and shows a home page.
- **You can earn XP.** There's a "check in" button. Pressing it adds a record to
  your XP history and gives you points.
- **You have a level.** The app turns your total XP into a level number (level 1,
  level 2, ...), with each level requiring more XP than the last. Levels don't
  run out — there's a ceiling you can hit.
- **You can see progress.** A progress bar shows how close you are to the next
  level, and a banner appears when you level up.
- **Your history is kept.** Every XP event is stored as an entry in a log on your
  device. Your total is *calculated* from that log every time — the log is the
  source of truth, never a stored "current total".
- **No account needed.** All progress lives in your browser's local storage
  (guest mode). Nothing is sent to a server.
- **The math is tested.** 21 automated tests prove the level thresholds, edge
  cases (like exactly reaching a level), and the event-log behavior all work.

**Data shape (in one line):** an append-only list of "XP events" is the source
of truth; your level, progress, and next-level target are all computed from it.

**Rough flow:** press check-in → event saved to device → the level system
re-reads the log → the UI redraws your level and progress bar.