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

---

## Phase 2 — Roadmaps + progress tracking ✅

**What we set out to do:** turn roadmaps into living, interactive checklists
that anyone can browse without an account, with progress that sticks around.

**What got achieved:**

- **Roadmaps to browse.** Ten of them — Frontend, Backend, Full Stack, System
  Design, Python, JavaScript/TypeScript, DevOps, Data Structures & Algorithms,
  SQL, and React. They're on their own page (linked from the home screen).
- **Each roadmap is a real skill path, not a list.** Topics are ordered so
  foundational things come first: each topic knows what it depends on, so the
  app arranges topics into stages (stage 1 → stage 2 → …) the way
  roadmap.sh does. The order is enforced by a "no loops" rule — a roadmap can
  never tell you to learn B before A and A before B.
- **Every topic is a checkbox with three states.** Done, In progress, or
  Skipped. Click a card to open it; you can mark any state or skip a topic.
- **Progress that persists.** Your ticks live in this device's browser
  storage, exactly like your XP — no account, no server.
- **Progress bars that tell the truth.** Each roadmap shows how far you are.
  The math is *weighted*: early, foundational topics (the ones everything
  else builds on) move the bar more than later, leaf topics — so "HTML done"
  counts more than "optional bonus topic done".
- **Bulk completion.** Any card has a "Complete below" button that marks that
  topic *and every topic that depends on it* as done.
- **Completed topics earn XP.** Finishing a topic logs a "roadmap node done"
  event, which awards XP through the same system as check-ins — your level
  counter on the home page goes up as you clear roadmaps.
- **Bad roadmaps can't ship.** Automated checks validate all ten roadmaps:
  no loops, no missing prerequisites, every topic used exactly once. A
  broken seed fails the build instead of confusing a user.
- **Tests.** 54 passing — DAG math (ordering, depth, layering, weights,
  transitive dependents), progress weighting, storage writes, and the 10
  real roadmaps as a validation suite.

**Data shape (in one line):** each roadmap is a DAG where topics are nodes and
"must be done first" links are edges; your progress is a flat list of
`roadmap:topic → state` pairs stored on your device.

**Rough flow:** open a roadmap → columns of topic cards by stage → click a card
to expand it → mark it done → event saved → weighted progress bar + your XP
recompute → everything redraws.

---

## Phase 3 — Streaks + daily goals ✅

**What we set out to do:** turn occasional learning into a daily habit — show
consistency, make a daily target explicit, and celebrate sticking with it.

**What got achieved:**

- **A streak.** The app counts your consecutive active days — the days you
  earned any XP — and shows it as a flame. Miss a day and the flame resets;
  today still counts if you haven't acted yet (the streak is "alive" until
  midnight).
- **Personal best.** Your longest streak ever sits right next to the flame.
- **Daily goal ring.** A circular progress ring shows today's XP against a
  target you choose (default 100 XP, adjustable in 25-XP steps). It fills as
  you check in and complete roadmap nodes, and shows "goal reached" when done.
- **An activity heatmap.** A GitHub-style calendar of your last 16 weeks —
  each square is a day, colored by how many actions you took. Hover to see
  the date and count.
- **One source of truth.** Nothing new is stored for streaks or the heatmap —
  both are *computed* from the XP event log you already have (the "events in,
  stats out" rule). The only new stored value is your goal number, because a
  target is a choice, not a fact.
- **Timezone-safe and honest.** "Today" and every day in the heatmap are your
  local calendar days, not server time. Doing five things in one day counts as
  one day (no double-credit); a day with nothing counts as a gap and breaks
  the chain.
- **Tests.** 77 passing, including the streak edge cases: midnight rollover,
  missed-day reset, "today pending" grace, deduplication, and the goal store's
  defaults/clamping/corruption handling.

**Data shape (in one line):** streaks and heatmap are projections of the
existing event log (a day is active if any event occurred that local day); the
daily goal is one stored number.

**Rough flow:** earn XP any day → the log gains a timestamped event → streak,
today's XP, and the heatmap recompute from it → flame, ring, and grid redraw.