/**
 * RoadmapGraph — the Phase 2 centerpiece: a DAG rendered as layered columns
 * (stage → stage) with live, persistent node states.
 *
 * DATA FLOW:
 *   useSyncExternalStore(subscribeToProgress, getProgressSnapshot)
 *     ▼
 *   progress (flat map) + ROADMAP (static DAG)
 *     ▼  (pure derivation)
 *   roadmapProgress(...)  →  weighted bar
 *   layerColumns(...)     →  ordered depth columns
 *   transitiveDescendants(...) → "complete below" counts
 *     ▼
 *   NodeCards render; actions call setNodeState / completeBelow, which
 *   persist + (for done transitions) append NODE_COMPLETE XP events.
 */
"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getRoadmap } from "@/lib/roadmaps/seed";
import { layerColumns, transitiveDescendants } from "@/lib/roadmaps/dag";
import { progressCaption, roadmapProgress } from "@/lib/roadmaps/progress";
import {
  completeBelow,
  getProgressSnapshot,
  setNodeState,
  subscribeToProgress,
} from "@/lib/roadmaps/store";
import { RoadmapProgressBar } from "./RoadmapProgressBar";
import { NodeCard } from "./NodeCard";
import type { NodeState } from "@/lib/roadmaps/types";

interface Props {
  roadmapId: string;
}

export function RoadmapGraph({ roadmapId }: Props) {
  const roadmap = getRoadmap(roadmapId);
  const progress = useSyncExternalStore(
    subscribeToProgress,
    getProgressSnapshot,
    () => ({} as Record<string, string>),
  );

  if (!roadmap) return null; // caller (server page) handles notFound

  const info = roadmapProgress(roadmap, progress);
  const columns = layerColumns(roadmap);
  const nodesById = new Map(roadmap.nodes.map((node) => [node.id, node]));

  const onSetState = (nodeId: string, state: NodeState) =>
    setNodeState(roadmap, nodeId, state);
  const onCompleteBelow = (nodeId: string) => completeBelow(roadmap, nodeId);

  return (
    <div>
      <header className="mb-6">
        <Link
          href="/roadmaps"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
        >
          <ArrowLeft className="size-4" />
          All roadmaps
        </Link>
        <h1 className="text-2xl font-black tracking-tight text-zinc-50">
          {roadmap.title}
        </h1>
        <p className="mt-1 text-sm text-zinc-400">{roadmap.tagline}</p>
        <div className="mt-4">
          <RoadmapProgressBar pct={info.pct} caption={progressCaption(info)} />
        </div>
      </header>

      <div className="overflow-x-auto pb-6">
        <div className="flex min-w-max items-stretch gap-3">
          {columns.map((column, columnIndex) => {
            const phaseName = nodesById.get(column[0])?.phase;
            const phaseInfo = phaseName ? info.byPhase[phaseName] : null;
            return (
              <div key={columnIndex} className="flex items-stretch gap-3">
                <div className="w-64 shrink-0 space-y-3">
                  <div className="px-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Stage {columnIndex + 1}
                    </p>
                    <p className="text-xs text-zinc-600">
                      {phaseName}
                      {phaseInfo &&
                        ` · ${phaseInfo.done}/${phaseInfo.total} done`}
                    </p>
                  </div>
                  {column.map((nodeId) => {
                    const node = nodesById.get(nodeId)!;
                    const state = progress[`${roadmap.id}:${nodeId}`] as
                      | NodeState
                      | undefined;
                    return (
                      <NodeCard
                        key={nodeId}
                        node={node}
                        state={state}
                        descendants={transitiveDescendants(roadmap, nodeId).size}
                        onSetState={onSetState}
                        onCompleteBelow={onCompleteBelow}
                      />
                    );
                  })}
                </div>

                {/* Connector line between stages */}
                {columnIndex < columns.length - 1 && (
                  <div className="flex w-6 shrink-0 items-center justify-center">
                    <div className="h-px w-full bg-gradient-to-r from-zinc-600 to-zinc-700" />
                    <div className="absolute ml-3 size-1.5 rounded-full bg-zinc-500" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}