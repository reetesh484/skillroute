/**
 * DAG algorithms over a roadmap — the derived-geometry half of Phase 2.
 *
 * Every function here is PURE: given a roadmap it returns depth/order/
 * descendant information with zero I/O, so the test suite can exhaustively
 * assert on the seeding quality (no cycles, sane layering, known weights).
 *
 * Edge direction: `prereqs[node]` points BACKWARD to what must come first.
 * A node's DEPTH is the longest path from any root to it, which makes
 * depth-ordered columns a faithful "stage → stage" rendering.
 */
import type { Roadmap, RoadmapNode } from "./types";

/** Fast lookup by id; throws if a prereq references a missing node. */
function indexNodes(roadmap: Roadmap): Map<string, RoadmapNode> {
  const byId = new Map(roadmap.nodes.map((node) => [node.id, node]));
  for (const node of roadmap.nodes) {
    for (const prereq of node.prereqs) {
      if (!byId.has(prereq)) {
        throw new Error(
          `Roadmap "${roadmap.id}": node "${node.id}" has unknown prereq "${prereq}"`,
        );
      }
    }
  }
  return byId;
}

/**
 * Valid topological order of node ids (Kahn's algorithm). Throws on any
 * cycle — a cyclic roadmap is a seeding bug and must fail loudly at load.
 */
export function topoOrder(roadmap: Roadmap): string[] {
  indexNodes(roadmap); // validate unknown prereqs BEFORE walking the graph
  const indegree = new Map<string, number>();
  const dependents = new Map<string, string[]>();
  for (const node of roadmap.nodes) {
    indegree.set(node.id, node.prereqs.length);
    dependents.set(node.id, []);
  }
  for (const node of roadmap.nodes) {
    for (const prereq of node.prereqs) {
      dependents.get(prereq)!.push(node.id);
    }
  }

  const queue = roadmap.nodes
    .filter((node) => node.prereqs.length === 0)
    .map((node) => node.id);
  const order: string[] = [];
  while (queue.length > 0) {
    const id = queue.shift()!;
    order.push(id);
    for (const next of dependents.get(id)!) {
      const remaining = indegree.get(next)! - 1;
      indegree.set(next, remaining);
      if (remaining === 0) queue.push(next);
    }
  }
  if (order.length !== roadmap.nodes.length) {
    throw new Error(
      `Roadmap "${roadmap.id}" contains a cycle — every node must be reachable topologically`,
    );
  }
  return order;
}

/**
 * Depth of each node = 1 + max(prereq depths), roots = 0. Columns are
 * grouped by this value so a roadmap renders as ordered stages. Requires a
 * valid DAG (callers should let topoOrder throw first, or rely on depth
 * being idempotent after topoOrder succeeds).
 */
export function depthByNode(roadmap: Roadmap): Map<string, number> {
  const byId = indexNodes(roadmap);
  const depth = new Map<string, number>();
  const visit = (id: string): number => {
    const cached = depth.get(id);
    if (cached !== undefined) return cached;
    const node = byId.get(id)!;
    const d =
      node.prereqs.length === 0
        ? 0
        : Math.max(...node.prereqs.map((p) => visit(p))) + 1;
    depth.set(id, d);
    return d;
  };
  for (const node of roadmap.nodes) visit(node.id);
  return depth;
}

/**
 * Layered columns: `columns[d]` = ids of all nodes at depth d, ordered by
 * the roadmap's declaration order for stability. This is the DAG rendered
 * as "stage → stage".
 */
export function layerColumns(roadmap: Roadmap): string[][] {
  const depth = depthByNode(roadmap);
  const columns = new Map<number, string[]>();
  for (const node of roadmap.nodes) {
    const d = depth.get(node.id)!;
    const list = columns.get(d) ?? [];
    list.push(node.id);
    columns.set(d, list);
  }
  return Array.from(columns.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([, ids]) => ids);
}

/**
 * Every node that (transitively) depends on `id` — i.e. the nodes that get
 * completed for free when you "complete everything below" this one. The
 * node itself is NOT included.
 */
export function transitiveDescendants(
  roadmap: Roadmap,
  id: string,
): Set<string> {
  const dependents = new Map<string, string[]>();
  for (const node of roadmap.nodes) {
    dependents.set(node.id, []);
  }
  for (const node of roadmap.nodes) {
    for (const prereq of node.prereqs) {
      dependents.get(prereq)!.push(node.id);
    }
  }
  const seen = new Set<string>();
  const stack = [...(dependents.get(id) ?? [])];
  while (stack.length > 0) {
    const current = stack.pop()!;
    if (seen.has(current)) continue;
    seen.add(current);
    stack.push(...(dependents.get(current) ?? []));
  }
  return seen;
}

/**
 * Progress weight of a node = 1 + (number of nodes that depend on it,
 * transitively). Leaves weigh 1; foundational nodes that unblock many
 * others weigh more. Summed weights drive the weighted progress bar so a
 * completed "HTTP & DOM" card moves the bar more than a completed leaf.
 */
export function nodeWeight(roadmap: Roadmap, id: string): number {
  return 1 + transitiveDescendants(roadmap, id).size;
}

/** All node weights keyed by id — computed once per roadmap read. */
export function weightsByNode(roadmap: Roadmap): Map<string, number> {
  const weights = new Map<string, number>();
  for (const node of roadmap.nodes) {
    weights.set(node.id, nodeWeight(roadmap, node.id));
  }
  return weights;
}
