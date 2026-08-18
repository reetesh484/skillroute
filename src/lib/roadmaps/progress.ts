/**
 * Progress derivation — the READ side of roadmap progress (Phase 2).
 *
 * Pure function: given the STATIC roadmap (the DAG) + the user's flat
 * progress map, return the derived read-model the UI renders. It never
 * mutates or stores anything. Weighted completion means foundational nodes
 * (more transitive dependents) pull the bar harder than leaves — see dag.ts.
 */
import { weightsByNode } from "./dag";
import type { Roadmap, RoadmapProgressInfo } from "./types";

/** Node id from a flat-map key of the form "<roadmapId>:<nodeId>". */
export function nodeIdFromKey(key: string): string {
  return key.slice(key.indexOf(":") + 1);
}

/**
 * Derived completion for one roadmap.
 *
 * `progress` is the flat map `{ "<roadmapId>:<nodeId>": NodeState }` (see
 * store.ts); nodes absent from the map simply count as untouched.
 */
export function roadmapProgress(
  roadmap: Roadmap,
  progress: Record<string, string>,
): RoadmapProgressInfo {
  const weights = weightsByNode(roadmap);
  const byPhase: Record<string, { done: number; total: number; pct: number }> =
    {};

  let total = 0;
  let done = 0;
  let inProgress = 0;
  let skipped = 0;
  let totalWeight = 0;
  let doneWeight = 0;

  for (const node of roadmap.nodes) {
    const state = progress[`${roadmap.id}:${node.id}`];
    const weight = weights.get(node.id)!;
    total++;
    totalWeight += weight;
    if (state === "done") {
      done++;
      doneWeight += weight;
    } else if (state === "in_progress") {
      inProgress++;
    } else if (state === "skipped") {
      skipped++;
    }

    const phase = byPhase[node.phase] ?? { done: 0, total: 0, pct: 0 };
    phase.total++;
    if (state === "done") phase.done++;
    byPhase[node.phase] = phase;
  }

  for (const phase of Object.values(byPhase)) {
    phase.pct = Math.round((phase.done / phase.total) * 100);
  }

  return {
    total,
    done,
    inProgress,
    skipped,
    totalWeight,
    doneWeight,
    pct: totalWeight === 0 ? 0 : Math.round((doneWeight / totalWeight) * 100),
    pctSimple: total === 0 ? 0 : Math.round((done / total) * 100),
    byPhase,
  };
}

/** Shared subtitle text for progress bars, reused by list + graph. */
export function progressCaption(info: RoadmapProgressInfo): string {
  return `${info.done}/${info.total} nodes done · ${info.pct}% weighted`;
}
