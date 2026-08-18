/**
 * TYPES for the roadmap system (Phase 2).
 *
 * The golden rule carries over from Phase 1: "store events and dependencies
 * (source of truth); compute stats on read." A roadmap is STATIC content —
 * the DAG of nodes and their prereqs is the source of truth; a user's
 * progress is DERIVED state keyed off it and stored separately.
 *
 * A roadmap is an ADJACENCY LIST: each node knows its `prereqs` (the ids of
 * nodes that must be done first). That single structure lets us derive:
 *   - a valid topological order (Kahn's algorithm)
 *   - layering by depth (longest path from a root)
 *   - transitive descendants ("complete everything below")
 *   - prereq-weighted progress (foundational nodes weigh more)
 */

/** A node's user state. Derived read over the flat progress map. */
export type NodeState = "done" | "in_progress" | "skipped";

/** A linked resource on a node. Free-first: `free` flags paid extras. */
export interface RoadmapResource {
  title: string;
  url: string;
  free: boolean;
}

/** One vertex in the roadmap DAG. */
export interface RoadmapNode {
  /** Unique within the roadmap, stable across edits (used as a map key). */
  id: string;
  title: string;
  /** One-line "what you'll learn here" — kept short on purpose. */
  blurb: string;
  /** Human stage label (e.g. "Basics", "Core", "Advanced"). */
  phase: string;
  /** Free-first linked material. */
  resources: RoadmapResource[];
  /** DAG adjacency list — ids of nodes that must be done first. */
  prereqs: string[];
}

/** A complete roadmap: a DAG of nodes plus presentation metadata. */
export interface Roadmap {
  id: string;
  title: string;
  tagline: string;
  /** Flat vertex set; ordering in the array is only a fallback presentation. */
  nodes: RoadmapNode[];
}

/**
 * Derived read-model for a roadmap's progress. Never stored — recomputed
 * from the roadmap DAG + the user's flat progress map on every read.
 */
export interface RoadmapProgressInfo {
  total: number;
  done: number;
  inProgress: number;
  skipped: number;
  /** Weighted totals: foundational (prereq-heavy) nodes count for more. */
  totalWeight: number;
  doneWeight: number;
  /** Weighted completion, 0–100, rounded. This drives the bars. */
  pct: number;
  /** Simple unweighted done/total, 0–100, rounded. */
  pctSimple: number;
  /** Per-phase breakdown so a roadmap shows stage-by-stage progress. */
  byPhase: Record<string, { done: number; total: number; pct: number }>;
}
