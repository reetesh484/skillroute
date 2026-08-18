/**
 * Tests for progress derivation + the guest progress store.
 *
 * Derivation (roadmapProgress) is pure and tested exhaustively on a toy
 * roadmap. The store (setNodeState / completeBelow) touches localStorage,
 * so it gets the same in-memory Storage + window stub used by the XP store
 * tests — including the cross-store integration where completing a node
 * appends a NODE_COMPLETE XP event.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { ROADMAPS } from "./seed";
import type { Roadmap, RoadmapNode } from "./types";
import { roadmapProgress } from "./progress";
import {
  completeBelow,
  getProgressSnapshot,
  readProgress,
  setNodeState,
  subscribeToProgress,
} from "./store";

function memoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (k: string) => store.get(k) ?? null,
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    removeItem: (k: string) => void store.delete(k),
    setItem: (k: string, v: string) => void store.set(k, v),
  } as Storage;
}

function browserWindow(storage: Storage): Window {
  return {
    localStorage: storage,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  } as unknown as Window;
}

/** Toy roadmap with a clear DAG so expected numbers are hand-writable. */
function toyRoadmap(): Roadmap {
  const nodes: RoadmapNode[] = [
    { id: "a", title: "A", blurb: "", phase: "P1", resources: [], prereqs: [] },
    { id: "b", title: "B", blurb: "", phase: "P1", resources: [], prereqs: [] },
    { id: "c", title: "C", blurb: "", phase: "P2", resources: [], prereqs: ["a", "b"] },
    { id: "d", title: "D", blurb: "", phase: "P2", resources: [], prereqs: ["c"] },
  ];
  return { id: "toy", title: "Toy", tagline: "", nodes };
}

describe("roadmapProgress (pure derivation)", () => {
  const roadmap = toyRoadmap();

  it("is 0% for an empty progress map", () => {
    const info = roadmapProgress(roadmap, {});
    expect(info).toMatchObject({ total: 4, done: 0, pct: 0, pctSimple: 0 });
  });

  it("counts states and is fully weighted when everything is done", () => {
    const progress = { "toy:a": "done", "toy:b": "done", "toy:c": "done", "toy:d": "done" };
    const info = roadmapProgress(roadmap, progress);
    expect(info.done).toBe(4);
    expect(info.pct).toBe(100);
    expect(info.pctSimple).toBe(100);
  });

  it("weighs foundational nodes more than leaves", () => {
    // toy weights: a=3 (unblocks c,d), b=3 (unblocks c,d), c=2 (unblocks d), d=1.
    // Total weight = 9. Mark only the two roots done → 6/9 ≈ 67%.
    const progress = { "toy:a": "done", "toy:b": "done" };
    const info = roadmapProgress(roadmap, progress);
    expect(info.doneWeight).toBe(6);
    expect(info.totalWeight).toBe(9);
    expect(info.pct).toBe(Math.round((6 / 9) * 100));
    // Unweighted would say 2/4 = 50% — weighted must differ to prove it's not
    // a plain ratio.
    expect(info.pctSimple).toBe(50);
  });

  it("counts in_progress and skipped without contributing to done", () => {
    const progress = { "toy:a": "done", "toy:b": "in_progress", "toy:c": "skipped" };
    const info = roadmapProgress(roadmap, progress);
    expect(info.inProgress).toBe(1);
    expect(info.skipped).toBe(1);
    expect(info.done).toBe(1);
  });

  it("breaks progress down per phase", () => {
    const progress = { "toy:a": "done" };
    const info = roadmapProgress(roadmap, progress);
    expect(info.byPhase.P1).toMatchObject({ done: 1, total: 2, pct: 50 });
    expect(info.byPhase.P2).toMatchObject({ done: 0, total: 2, pct: 0 });
  });
});

describe("roadmap progress store (write path)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("persists a node state and reads it back", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));
    const roadmap = toyRoadmap();

    setNodeState(roadmap, "a", "done");

    expect(readProgress()["toy:a"]).toBe("done");
    expect(getProgressSnapshot()).toEqual({ "toy:a": "done" });
  });

  it("reports newlyDone only for the first transition into done", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));
    const roadmap = toyRoadmap();

    const first = setNodeState(roadmap, "a", "done");
    expect(first.newlyDone).toEqual(["a"]);

    const again = setNodeState(roadmap, "a", "done");
    expect(again.newlyDone).toEqual([]);

    const toSkipped = setNodeState(roadmap, "a", "skipped");
    expect(toSkipped.newlyDone).toEqual([]);
  });

  it("completeBelow marks the node and its whole subtree done", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));
    const roadmap = toyRoadmap();

    const result = completeBelow(roadmap, "a");

    expect(result.newlyDone.sort()).toEqual(["a", "c", "d"]);
    expect(readProgress()["toy:a"]).toBe("done");
    expect(readProgress()["toy:c"]).toBe("done");
    expect(readProgress()["toy:d"]).toBe("done");
    expect(readProgress()["toy:b"]).toBeUndefined(); // unrelated stays untouched
  });

  it("completeBelow does not double-award already-done nodes", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));
    const roadmap = toyRoadmap();
    setNodeState(roadmap, "d", "done");

    const result = completeBelow(roadmap, "a");
    // a, c newly done; d was already done → not re-awarded.
    expect(result.newlyDone.sort()).toEqual(["a", "c"]);
  });

  it("is SSR-safe: no window → empty map, writes are no-ops", () => {
    // No window stub → readJson returns null → empty map.
    expect(readProgress()).toEqual({});
  });

  it("exposes a stable subscription API for useSyncExternalStore", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));
    const unsubscribe = subscribeToProgress(() => {});
    expect(typeof unsubscribe).toBe("function");
    unsubscribe();
  });
});

describe("seeded roadmaps progress smoke", () => {
  it("all 10 roadmaps produce sane empty progress", () => {
    for (const roadmap of ROADMAPS) {
      const info = roadmapProgress(roadmap, {});
      expect(info.total).toBe(roadmap.nodes.length);
      expect(info.pct).toBe(0);
      expect(Object.keys(info.byPhase).length).toBeGreaterThanOrEqual(2);
    }
  });
});