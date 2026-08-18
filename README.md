# TechPath

Learn tech. Track progress. Level up honestly.

> **Status tracker** for the phase-wise plan. Full details live in `plan.md`. As each phase/task finishes, mark it `✅` here.

## Concept

A public, gamified learning platform where every tech roadmap is a living checklist, every check-in earns XP, and tech levels (L0–L6 coding, S0–S4 system design) are professionally ordered ladders — not invented badges.

- **Public-first:** browse everything without an account. Guest progress in `localStorage`. Accounts (Phase 6) add cloud sync + shareable profile.
- **Out of scope:** badges, leaderboards, leagues.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript + Tailwind v4
- Backend (Phase 6+): Next.js route handlers, Prisma + PostgreSQL, NextAuth, Upstash Redis
- Deploy: Vercel (frontend + API), managed Postgres + Redis

## Phase status

| Phase | Description | Status |
|---|---|---|
| 1 | Scaffold + XP level system | ✅ Done |
| 2 | Roadmaps + progress tracking | ⬜ Not started |
| 3 | Streaks + daily goals | ⬜ Not started |
| 4 | Competency level ladders (L0–L6, S0–S4) | ⬜ Not started |
| 5 | Review drills (spaced repetition) | ⬜ Not started |
| 6 | Accounts + public profiles | ⬜ Not started |
| 7 | AI tutor (optional) | ⬜ Not started |

## Task checklist

### Phase 1 — Scaffold + XP level system ✅
- [x] Scaffold Next.js 15 (App Router) + TS + Tailwind v4
- [x] Folder structure with clean separation (model / derived logic / UI)
- [x] XP data structure + threshold array + binary-search level lookup
- [x] Pure derived logic: `getLevel(xp)`, `levelProgress(xp)`
- [x] UI: XP counter, level progress bar, level-up indicator
- [x] Check-in action awarding XP
- [x] Tests for threshold math

### Phase 2 — Roadmaps + progress tracking
- [ ] Roadmap DAG model (`prereqs`, phases, resources)
- [ ] Seed ~10 core roadmaps (curated, free-first)
- [ ] Node states `done | in_progress | skipped`
- [ ] localStorage persistence
- [ ] Progress bars (`done/total`, prereq-weighted)
- [ ] Layered-column roadmap UI with node cards

### Phase 3 — Streaks + daily goals
- [ ] Activity log (event log) with unique per-user-per-day key
- [ ] Timezone-safe "today"
- [ ] Streak derivation (pure function over log)
- [ ] Daily goal (target XP/day)
- [ ] UI: streak flame, heatmap, goal ring

### Phase 4 — Competency level ladders
- [ ] Coding ladder L0–L6
- [ ] System design ladder S0–S4
- [ ] DAG-gated unlocks (prereqs done + ≥80% own group)
- [ ] Topological ordering (professional order)
- [ ] Per-level skills, level-up project, resources
- [ ] Ladder UI with lock/unlock states

### Phase 5 — Review drills (SRS)
- [ ] SRS state (`easiness`, `interval`, `nextDue` — SM-2)
- [ ] Priority-queue "due now"
- [ ] Flashcard UI
- [ ] XP rewards + daily-goal integration
- [ ] Only completed topics drilled

### Phase 6 — Accounts + public profiles
- [ ] NextAuth (Auth.js) + API route handlers
- [ ] Prisma + PostgreSQL models (User, NodeProgress, Activity)
- [ ] tRPC / typed route handlers — end-to-end typed sync
- [ ] Whole-object diff sync of progress
- [ ] Daily activity sync
- [ ] Upstash Redis for streak/derived-stat caching
- [ ] Public profile `/u/<username>`
- [ ] Deploy on Vercel

### Phase 7 — AI tutor (optional)
- [ ] Vercel AI SDK streaming assistant scoped to roadmap nodes
- [ ] AI-generated practice questions earn XP
- [ ] Reads existing DAG/progress/XP stores — no new core structures

## Verification commands

```bash
npm run dev        # local dev (Next.js)
npm run test       # vitest
npm run build      # next build
npm run lint       # next lint
```