/**
 * Tiny builders that keep the 10 seed roadmaps dense and uniform.
 * A resource is expressed as `[title, url, free]`; free-first means we only
 * set `free: false` for clearly-paid extras, defaulting to free.
 */
import type { RoadmapNode, RoadmapResource } from "../types";

export function r(title: string, url: string, free = true): RoadmapResource {
  return { title, url, free };
}

interface NodeSpec {
  id: string;
  title: string;
  blurb: string;
  phase: string;
  prereqs?: string[];
  resources?: RoadmapResource[];
}

export function n(spec: NodeSpec): RoadmapNode {
  return {
    id: spec.id,
    title: spec.title,
    blurb: spec.blurb,
    phase: spec.phase,
    prereqs: spec.prereqs ?? [],
    resources: spec.resources ?? [],
  };
}