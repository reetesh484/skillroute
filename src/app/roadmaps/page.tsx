import type { Metadata } from "next";
import { RoadmapList } from "@/components/roadmaps/RoadmapList";

export const metadata: Metadata = {
  title: "Roadmaps — TechPath",
  description:
    "Browse interactive tech roadmaps as living checklists. Progress is tracked per node and persisted on your device — no account needed.",
};

export default function RoadmapsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-500">
          Roadmaps
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-zinc-50">
          Pick a path, start checking boxes
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">
          Every roadmap is a living checklist. Complete nodes, watch your
          weighted progress climb, and earn XP along the way. Progress lives
          on this device — no account needed.
        </p>
      </header>
      <RoadmapList />
    </main>
  );
}