/**
 * RoadmapList — the browse page: every seeded roadmap as a card with its
 * live weighted progress. Client component because each card must react to
 * the guest progress store (useSyncExternalStore).
 */
"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ChevronRight, Layers } from "lucide-react";
import { ROADMAPS } from "@/lib/roadmaps/seed";
import { roadmapProgress, progressCaption } from "@/lib/roadmaps/progress";
import {
  getProgressSnapshot,
  subscribeToProgress,
} from "@/lib/roadmaps/store";
import { RoadmapProgressBar } from "./RoadmapProgressBar";

export function RoadmapList() {
  const progress = useSyncExternalStore(
    subscribeToProgress,
    getProgressSnapshot,
    () => ({}),
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {ROADMAPS.map((roadmap) => {
        const info = roadmapProgress(roadmap, progress);
        return (
          <Link
            key={roadmap.id}
            href={`/roadmaps/${roadmap.id}`}
            className="group rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 transition-colors hover:border-zinc-600"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-zinc-50">{roadmap.title}</h2>
              <ChevronRight className="size-5 text-zinc-600 transition-transform group-hover:translate-x-1 group-hover:text-zinc-400" />
            </div>
            <p className="mt-1 text-sm text-zinc-400">{roadmap.tagline}</p>

            <div className="mt-4">
              <RoadmapProgressBar
                pct={info.pct}
                caption={progressCaption(info)}
              />
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
              <Layers className="size-3.5" />
              {Object.keys(info.byPhase).length} stages · {info.total} topics
            </p>
          </Link>
        );
      })}
    </div>
  );
}