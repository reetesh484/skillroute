/**
 * Guest roadmap-progress store (Phase 2).
 *
 * Follows the exact pattern established by the XP event store: a flat JSON
 * object in localStorage behind a stable-snapshot + subscription API for
 * useSyncExternalStore. The flat object is keyed "<roadmapId>:<nodeId>" →
 * NodeState, so the whole progress bucket stays a few KB total.
 *
 * WRITE side (setNodeState / completeBelow):
 *   - updates the flat map
 *   - for every node newly transitioned to "done", appends a NODE_COMPLETE
 *     XP event. Node completion is an EVENT (source of truth), and XP is a
 *     derived stat — so this store leans on the Phase 1 event log rather
 *     than storing XP anywhere itself. The dashboard's XP counter updates
 *     reactively because it already subscribes to the xp-events store.
 */
import { recordXpEvent } from "@/lib/xp/events";
import { transitiveDescendants } from "./dag";
import type { Roadmap } from "./types";
import { readJson, writeJson } from "@/lib/storage/guest";

/** localStorage key for the whole progress bucket (namespaced by guest.ts). */
const PROGRESS_KEY = "roadmap-progress";

/** Same-tab CustomEvent fired after any progress write. */
const PROGRESS_CHANGE_EVENT = "techpath:roadmap-progress:change";

/** Module-level cache of the parsed flat map — the STABLE snapshot ref. */
let cachedProgress: Record<string, string> | null = null;

/** Read the flat progress map. Missing/corrupt storage → empty map. */
export function readProgress(): Record<string, string> {
  return readJson<Record<string, string>>(PROGRESS_KEY) ?? {};
}

/** Stable snapshot for React (useSyncExternalStore equality contract). */
export function getProgressSnapshot(): Record<string, string> {
  if (cachedProgress === null) cachedProgress = readProgress();
  return cachedProgress;
}

/** Subscribe to progress changes (same-tab event + cross-tab storage). */
export function subscribeToProgress(onChange: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== `techpath:${PROGRESS_KEY}`) return;
    cachedProgress = null;
    onChange();
  };
  window.addEventListener(PROGRESS_CHANGE_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(PROGRESS_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function persist(next: Record<string, string>): Record<string, string> {
  writeJson(PROGRESS_KEY, next);
  cachedProgress = next;
  window.dispatchEvent(new Event(PROGRESS_CHANGE_EVENT));
  return next;
}

/** Newly-done node ids appended to the XP log (empty when nothing changed). */
function awardNodeXp(newlyDone: string[]): void {
  // Amount is auto-stamped onto the event by recordXpEvent.
  newlyDone.forEach(() => recordXpEvent("NODE_COMPLETE"));
}

/**
 * Set one node's state. `newlyDone` (in the returned object) lists every
 * node that just transitioned into "done" — the WRITE returns facts so the
 * caller can read level-ups without re-deriving.
 */
export function setNodeState(
  roadmap: Roadmap,
  nodeId: string,
  state: string,
): { progress: Record<string, string>; newlyDone: string[] } {
  const progress = readProgress();
  const key = `${roadmap.id}:${nodeId}`;
  const previous = progress[key];

  if (previous === state) return { progress, newlyDone: [] };

  const next = { ...progress };
  if (state === undefined || state === null) delete next[key];
  else next[key] = state;

  const newlyDone = state === "done" && previous !== "done" ? [nodeId] : [];
  awardNodeXp(newlyDone);
  return { progress: persist(next), newlyDone };
}

/**
 * Mark a node done AND all nodes that transitively depend on it. Each node
 * newly transitioned to "done" awards a NODE_COMPLETE XP event, so the bulk
 * action is as honest as the manual one.
 */
export function completeBelow(
  roadmap: Roadmap,
  nodeId: string,
): { progress: Record<string, string>; newlyDone: string[] } {
  const ids = new Set([nodeId, ...transitiveDescendants(roadmap, nodeId)]);
  const progress = readProgress();
  const next = { ...progress };
  const newlyDone: string[] = [];
  for (const id of ids) {
    const key = `${roadmap.id}:${id}`;
    if (next[key] !== "done") {
      next[key] = "done";
      newlyDone.push(id);
    }
  }
  awardNodeXp(newlyDone);
  return { progress: persist(next), newlyDone };
}

/** Clear a roadmap's progress entirely (test / reset helper). */
export function resetRoadmapProgress(roadmapId: string): void {
  const progress = readProgress();
  const next: Record<string, string> = {};
  for (const key of Object.keys(progress)) {
    if (!key.startsWith(`${roadmapId}:`)) next[key] = progress[key];
  }
  persist(next);
}