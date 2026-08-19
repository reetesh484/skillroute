# TechPath — Phase-wise Plan

> **Core rule:** store events and dependencies (source of truth), compute stats on read (derived). Never the reverse.
> Progress status is tracked in `README.md`.

## Product concept

A public, gamified learning platform. Every tech roadmap is a living checklist, every check-in earns XP, and skill levels are real, professionally-ordered ladders (L0–L6 coding, S0–S4 system design) — not invented badges.

**Public-first:** no signup to browse anything. Guest progress lives in `localStorage`. Optional accounts (Phase 6) add cloud sync + shareable public profile.

**Out of scope:** badges/achievements, leaderboards, leagues. (Removed by user decision.)

---

## Phase 1 — Scaffold + XP level system ✅ DONE

Goal: project boots; earning XP and leveling up works end to end; user reviews the data structures and flow.

- [x] Scaffold **Next.js 16 (App Router) + TypeScript + Tailwind v4**
- [x] Folder structure: `src/lib` (data model + derived logic), `src/components` (presentation), `src/app` (routes)
- [x] **XP data structure:** single cumulative `xpTotal` DERIVED from an append-only `XpEvent[]` log (localStorage). Level thresholds as a monotonic sorted array `[0,100,300,650,…]`; level lookup = binary search `O(log n)`
- [x] **Derived logic:** `levelIndex(xp)`, `getLevel(xp)`, `xpForNextLevel(xp)`, `levelProgress(xp)`, `getLevelInfo(xp)` — pure functions in `src/lib/xp/levels.ts`
- [x] **Guest store:** `src/lib/storage/guest.ts` (SSR-safe localStorage) + event log with `useSyncExternalStore` subscription (same-tab CustomEvent + cross-tab `storage`)
- [x] UI: level badge, XP counter, progress bar, level-up banner, check-in button, activity feed (`src/components/xp`)
- [x] Check-in action awarding XP via `recordXpEvent("CHECK_IN")` (amount auto-stamped from `XP_REWARDS`)
- [x] Tests: 21 passing — threshold boundaries, exact-castle xp, max level, sweep `[0,1]` progress, event log write/append/SSR

Data structures: `number[]` (thresholds) + binary search, `XpEvent[]` (append-only log), derived `LevelInfo` read-model. <br/>
Flow: **recordXpEvent → localStorage → useSyncExternalStore → totalXp → getLevelInfo → render**.

---

## Phase 2 — Roadmaps + progress tracking ✅ DONE

Goal: browse roadmaps as interactive checklists with progress bars; progress persists for guests.

- [x] Roadmap content model as **DAG (adjacency list)**: `node { id, title, phase, resources[], prereqs[] }`
- [x] Seed 10 core roadmaps (Frontend, Backend, Full Stack, System Design, Python, JS/TS, DevOps, DSA, SQL, React) from curated roadmap.sh structure + linked resources (free-first)
- [x] Node states: `done | in_progress | skipped` — flat map `progress[roadmapId][nodeId]`
- [x] localStorage persistence: one flat object keyed `"<roadmap>:<node>"` (KBs total)
- [x] Progress bar = `done / total`, weighted so prerequisite nodes > leaves
- [x] Roadmap graph UI: layered columns by depth (stage → stage), node cards + connector lines
- [x] Expand/collapse per node; mark descendants done

Data structures: DAG adjacency list (roadmap), flat `Map` (user progress).

---

## Phase 3 — Streaks + daily goals ✅ DONE

Goal: consistent daily habit loop.

- [x] **Activity log (event log):** append-only `(userId, date)` with unique per-user-per-day key. Streak = scan backward over consecutive days from today — recomputable, timezone-safe
- [x] "Today" computed in user's local timezone, never server UTC
- [x] Streak derivation: pure function over the log; cache result (Redis later, Phase 6)
- [x] Daily goal: target XP per day + completion state
- [x] UI: streak flame, heatmap calendar (GitHub-style), daily goal ring
- [x] Edge cases: midnight rollover, missed day resets streak, no double-credit same day

Data structures: append-only log table (`Set`/rows of dates), derived streak, `number` daily goal.

---

## Phase 4 — Competency level ladders (L0–L6, S0–S4)

Goal: the differentiator — levels that represent real, professionally-ordered ability.

- [ ] Coding ladder L0 Onboarding → L6 Principal (see table in plan below)
- [ ] System design ladder S0 Foundations → S4 Real World
- [ ] **DAG-gated levels:** level unlocks only when all prereq nodes in prior levels are `done` AND ≥80% of nodes in its own group are done
- [ ] **Topological ordering** (Kahn's algorithm) enforces the professional recommended order
- [ ] Each level lists verifiable skills (checkbox nodes), a level-up project, and professional resources (free-first)
- [ ] UI: ladder view per skill area, lock/unlock states, per-level progress
- [ ] Sources: roadmap.sh leveling, junior/mid/senior/staff job-level descriptions, System Design Primer, DDIA, freeCodeCamp, Gaurav Sen

Data structures: DAG over skill nodes, derived unlock state via traversal from changed node.

### Coding ladder
| Level | Name | Verifiable ability |
|---|---|---|
| L0 | Onboarding | Follow a tutorial end-to-end |
| L1 | CS Foundations | Data structures, complexity, Git basics |
| L2 | Independent Builder | Build real projects, debug, write tests |
| L3 | Production-Ready | Idiomatic code, reviews, DSA patterns |
| L4 | Senior | Architecture, trade-offs, mentoring, distributed basics |
| L5 | Staff | Cross-team impact, system design depth, design docs |
| L6 | Principal | Org-wide technical strategy |

### System design ladder
| Level | Name | Core content |
|---|---|---|
| S0 | Foundations | Client-server, HTTP, DNS, REST, SQL vs NoSQL |
| S1 | Building Blocks | Caching, load balancing, queues, sharding, CDN |
| S2 | Case Studies | URL shortener, Twitter, chat, news feed |
| S3 | Deep Dive | DDIA topics, consensus, replication, Kafka |
| S4 | Real World | Google SRE patterns, classic papers, postmortems |

---

## Phase 5 — Review drills (spaced repetition)

Goal: retention — reviewing past topics earns XP and protects streaks.

- [ ] Per-topic SRS state: `{ easiness, interval, nextDue }` (SM-2)
- [ ] "Due now" = min-heap keyed on `nextDue` (or indexed query)
- [ ] Flashcard UI: topic → question → reveal → self-grade → update SRS state → reschedule
- [ ] Review answers award XP; integrate with daily goal
- [ ] Tie into completed roadmap nodes (only completed topics get drilled)

Data structures: SRS record per topic, priority queue (min-heap) on `nextDue`.

---

## Phase 6 — Accounts + public profiles

Goal: cloud sync, shareable public profile. (Full-JS backend — no Django.)

- [ ] **NextAuth (Auth.js)** for auth; route handlers behind `src/app/api`
- [ ] **Prisma + PostgreSQL** (managed Postgres) — schema models for User, NodeProgress, Activity; `nodeProgress` with composite unique `(userId, roadmapId, nodeId)`
- [ ] **tRPC** (or typed route handlers) for end-to-end typed sync
- [ ] Server-side **whole-object diff sync** of progress (POST changed set, not per-node requests)
- [ ] Daily activity rows pushed to server (keeps streak source of truth)
- [ ] **Redis (Upstash)** for streak/derived-stat caching
- [ ] Public profile `/u/<username>`: roadmap completion %, level ladders, streak — no auth required to view (SSG colocated with Next.js)
- [ ] Deploy: **Vercel** (frontend + API), managed Postgres + Upstash Redis

Data structures: Prisma `NodeProgress` rows (composite key), `Activity` rows, Redis ZSET/strings.

---

## Phase 7 — AI tutor (optional, stretch)

Leverage the Next.js pick: modern AI integration is where the stack pays off.

- [ ] Vercel AI SDK: streaming chat/quiz assistant scoped to the active roadmap node
- [ ] Generative UI: AI-proposed practice questions earn XP
- [ ] Prequisite: stable Phase 1–5 core — keep optional and out of the critical path

Data structures: unchanging — AI layer reads the same DAG/progress/XP stores.

---

## General principles

- **Pure derivation:** components render; pure functions compute level, streak, mastery, progress. No logic in JSX.
- **Events in, stats out:** append events; compute reads. Invalidate/refresh derived caches on write.
- **Free-first resources:** always flag free options before paid.
- **Public-first UX:** guest usable from second zero; account is optional upgrade.
- **Reviewable increments:** each phase ends with working code the user reads before the next phase starts.
