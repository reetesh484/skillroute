import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRoadmap } from "@/lib/roadmaps/seed";
import { RoadmapGraph } from "@/components/roadmaps/RoadmapGraph";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const roadmap = getRoadmap(id);
  if (!roadmap) return { title: "Roadmap not found — TechPath" };
  return {
    title: `${roadmap.title} — TechPath`,
    description: roadmap.tagline,
  };
}

export default async function RoadmapPage({ params }: Props) {
  const { id } = await params;
  const roadmap = getRoadmap(id);
  if (!roadmap) notFound();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-12">
      <RoadmapGraph roadmapId={id} />
    </main>
  );
}