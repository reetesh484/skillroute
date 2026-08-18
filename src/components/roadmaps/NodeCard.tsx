/**
 * NodeCard — one vertex of the roadmap DAG.
 *
 * Collapsed: state badge + title. Expanded (click toggles): the blurb, the
 * free-first resource list, three state actions, and "complete everything
 * below" when the node has transitive descendants. All state transitions
 * call up to the graph's handlers, which own the store writes.
 */
"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  ExternalLink,
  Flag,
  SkipForward,
  Sparkles,
} from "lucide-react";
import type { NodeState, RoadmapNode } from "@/lib/roadmaps/types";

interface Props {
  node: RoadmapNode;
  state: NodeState | undefined;
  descendants: number;
  onSetState: (nodeId: string, state: NodeState) => void;
  onCompleteBelow: (nodeId: string) => void;
}

/** Stable visual metadata per state — keys mirror NodeState. */
const STATE_META: Record<
  NodeState,
  { label: string; Icon: typeof Circle; classes: string }
> = {
  done: {
    label: "Done",
    Icon: Check,
    classes: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
  },
  in_progress: {
    label: "In progress",
    Icon: Circle,
    classes: "border-amber-500/40 bg-amber-500/10 text-amber-400",
  },
  skipped: {
    label: "Skipped",
    Icon: Flag,
    classes: "border-zinc-600 bg-zinc-800/60 text-zinc-400",
  },
};

export function NodeCard({
  node,
  state,
  descendants,
  onSetState,
  onCompleteBelow,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const meta = state ? STATE_META[state] : null;

  return (
    <div
      className={[
        "overflow-hidden rounded-2xl border transition-colors",
        expanded ? "border-zinc-600" : "border-zinc-800 hover:border-zinc-600",
        state === "done" ? "bg-zinc-900/40" : "bg-zinc-900/70",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={() => setExpanded((open) => !open)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left"
      >
        <span
          className={[
            "flex size-8 shrink-0 items-center justify-center rounded-full border",
            meta?.classes ?? "border-zinc-700 bg-zinc-800/60 text-zinc-500",
          ].join(" ")}
        >
          {meta ? <meta.Icon className="size-4" /> : <Sparkles className="size-4" />}
        </span>
        <span
          className={[
            "flex-1 text-sm font-semibold",
            state === "done" ? "text-zinc-400 line-through" : "text-zinc-100",
          ].join(" ")}
        >
          {node.title}
        </span>
        <span className="flex items-center gap-2 text-zinc-500">
          {meta && <span className="text-xs font-medium">{meta.label}</span>}
          {expanded ? (
            <ChevronDown className="size-4" />
          ) : (
            <ChevronRight className="size-4" />
          )}
        </span>
      </button>

      {expanded && (
        <div className="border-t border-zinc-800 px-4 py-3">
          <p className="text-sm leading-relaxed text-zinc-400">{node.blurb}</p>

          {node.resources.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {node.resources.map((resource) => (
                <li key={resource.url}>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 text-sm text-zinc-300 hover:text-amber-400"
                  >
                    <ExternalLink className="size-3.5 shrink-0 text-zinc-600 group-hover:text-amber-400" />
                    {resource.title}
                    {resource.free && (
                      <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-400">
                        free
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            {(
              [
                ["done", "Done", Check],
                ["in_progress", "In progress", Circle],
                ["skipped", "Skipped", Flag],
              ] as const
            ).map(([value, label, Icon]) => (
              <button
                key={value}
                type="button"
                onClick={() => onSetState(node.id, value)}
                className={[
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                  state === value
                    ? "bg-zinc-700 text-zinc-100"
                    : "bg-zinc-800/80 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-100",
                ].join(" ")}
              >
                <Icon className="size-3.5" />
                {label}
              </button>
            ))}

            {descendants > 0 && (
              <button
                type="button"
                onClick={() => onCompleteBelow(node.id)}
                className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/15 px-3 py-1.5 text-xs font-semibold text-teal-300 transition-colors hover:bg-teal-500/25"
              >
                <SkipForward className="size-3.5" />
                Complete below ({descendants})
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}