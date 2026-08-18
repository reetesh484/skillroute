/**
 * Tests for the roadmap DAG algorithms. The seeds are the real payload, so
 * the first suite validates ALL of them (acyclic, known prereqs, sane
 * layering); the later suites exercise the algorithms on small toy DAGs
 * where the expected values are hand-writable.
 */
import { describe, expect, it } from "vitest";
import {
  depthByNode,
  layerColumns,
  nodeWeight,
  topoOrder,
  transitiveDescendants,
  weightsByNode,
} from "./dag";
import { ROADMAPS } from "./seed";
import type { Roadmap, RoadmapNode } from "./types";

/** Build a tiny roadmap from a shorthand spec for focused tests. */
function dag(edges: [string, string[]][], phases: string[] = []): Roadmap {
  const nodes: RoadmapNode[] = edges.map(([id, prereqs], i) => ({
    id,
    title: id,
    blurb: "",
    phase: phases[i] ?? "Stage",
    resources: [],
    prereqs,
  }));
  return { id: "toy", title: "Toy", tagline: "", nodes };
}

describe("seed roadmaps (the real data)", () => {
  it("contains all 10 core roadmaps with unique ids", () => {
    expect(ROADMAPS).toHaveLength(10);
    expect(new Set(ROADMAPS.map((r) => r.id)).size).toBe(10);
  });

  it("every node id is unique within its roadmap", () => {
    for (const roadmap of ROADMAPS) {
      const ids = roadmap.nodes.map((node) => node.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("every roadmap is a valid acyclic DAG (topoOrder does not throw)", () => {
    // topoOrder throws on cycles or unknown prereqs; index.ts already
    // validates at import, so this is belt-and-suspenders.
    for (const roadmap of ROADMAPS) {
      expect(() => topoOrder(roadmap)).not.toThrow();
    }
  });

  it("every roadmap has at least one root (no giant dependency ring)", () => {
    for (const roadmap of ROADMAPS) {
      const roots = roadmap.nodes.filter((node) => node.prereqs.length === 0);
      expect(roots.length).toBeGreaterThan(0);
    }
  });

  it("each roadmap has a sensible number of nodes (8–16)", () => {
    for (const roadmap of ROADMAPS) {
      expect(roadmap.nodes.length).toBeGreaterThanOrEqual(8);
      expect(roadmap.nodes.length).toBeLessThanOrEqual(16);
    }
  });

  it("topological order keeps every prereq before its dependents", () => {
    for (const roadmap of ROADMAPS) {
      const order = topoOrder(roadmap);
      const position = new Map(order.map((id, i) => [id, i]));
      for (const node of roadmap.nodes) {
        for (const prereq of node.prereqs) {
          expect(position.get(prereq)).toBeLessThan(position.get(node.id)!);
        }
      }
    }
  });

  it("layers roughly track phases (a phase maps to at most a few depths)", () => {
    for (const roadmap of ROADMAPS) {
      const depth = depthByNode(roadmap);
      const phasesByDepth = new Map<number, Set<string>>();
      for (const node of roadmap.nodes) {
        const d = depth.get(node.id)!;
        const set = phasesByDepth.get(d) ?? new Set<string>();
        set.add(node.phase);
        phasesByDepth.set(d, set);
      }
      // If a phase spanned 3+ depths it'd signal a broken DAG design.
      for (const set of phasesByDepth.values()) {
        expect(set.size).toBeLessThanOrEqual(2);
      }
    }
  });
});

describe("topoOrder", () => {
  it("returns a valid order for a linear chain", () => {
    const roadmap = dag([
      ["a", []],
      ["b", ["a"]],
      ["c", ["b"]],
    ]);
    expect(topoOrder(roadmap)).toEqual(["a", "b", "c"]);
  });

  it("throws on a cycle", () => {
    const roadmap = dag([
      ["a", ["b"]],
      ["b", ["a"]],
    ]);
    expect(() => topoOrder(roadmap)).toThrow(/cycle/i);
  });

  it("throws when a prereq references a missing node", () => {
    const roadmap = dag([["a", ["ghost"]]]);
    expect(() => topoOrder(roadmap)).toThrow(/unknown prereq/i);
  });
});

describe("depthByNode", () => {
  it("roots are depth 0 and each edge adds one level", () => {
    const roadmap = dag([
      ["a", []],
      ["b", []],
      ["c", ["a", "b"]],
      ["d", ["c"]],
    ]);
    const depth = depthByNode(roadmap);
    expect(depth.get("a")).toBe(0);
    expect(depth.get("b")).toBe(0);
    expect(depth.get("c")).toBe(1);
    expect(depth.get("d")).toBe(2);
  });

  it("depth is the LONGEST path (two prereqs at different depths)", () => {
    const roadmap = dag([
      ["a", []],
      ["b", ["a"]],
      ["c", ["b"]],
      ["d", ["a", "c"]], // a is depth 0, c is depth 2 → d is depth 3
    ]);
    expect(depthByNode(roadmap).get("d")).toBe(3);
  });
});

describe("layerColumns", () => {
  it("groups nodes into ordered depth columns", () => {
    const roadmap = dag([
      ["a", []],
      ["b", []],
      ["c", ["a", "b"]],
      ["d", ["c"]],
    ]);
    const columns = layerColumns(roadmap).map((col) => [...col].sort());
    expect(columns).toEqual([["a", "b"], ["c"], ["d"]]);
  });
});

describe("transitiveDescendants", () => {
  it("finds everything that transitively depends on a node", () => {
    const roadmap = dag([
      ["a", []],
      ["b", ["a"]],
      ["c", ["a"]],
      ["d", ["b", "c"]],
      ["e", ["d"]],
      ["f", []], // unrelated
    ]);
    const descendants = transitiveDescendants(roadmap, "a");
    expect([...descendants].sort()).toEqual(["b", "c", "d", "e"]);
  });

  it("excludes the node itself and returns empty for a leaf", () => {
    const roadmap = dag([
      ["a", []],
      ["b", ["a"]],
    ]);
    expect(transitiveDescendants(roadmap, "a").has("a")).toBe(false);
    expect(transitiveDescendants(roadmap, "b").size).toBe(0);
  });
});

describe("nodeWeight / weightsByNode", () => {
  it("foundational nodes weigh more than leaves", () => {
    const roadmap = dag([
      ["a", []],
      ["b", ["a"]],
      ["c", ["a", "b"]],
      ["d", ["c"]],
    ]);
    const weights = weightsByNode(roadmap);
    // a unblocks b,c,d (3 descendants) → weight 4; d is a leaf → weight 1.
    expect(weights.get("a")).toBe(4);
    expect(weights.get("b")).toBe(3); // unblocks c,d
    expect(weights.get("c")).toBe(2); // unblocks d
    expect(weights.get("d")).toBe(1);
  });

  it("matches the nodeWeight helper directly", () => {
    const roadmap = dag([
      ["a", []],
      ["b", ["a"]],
    ]);
    expect(nodeWeight(roadmap, "a")).toBe(2);
    expect(nodeWeight(roadmap, "b")).toBe(1);
  });
});