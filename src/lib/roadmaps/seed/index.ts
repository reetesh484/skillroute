/**
 * Seed registry — the ~10 core roadmaps, loaded in a stable order.
 *
 * Every roadmap in this array is validated at module load (topological
 * order + known prereqs) so a bad seed fails the build/test run loudly
 * instead of corrupting a user's session at runtime.
 */
import { topoOrder } from "../dag";
import type { Roadmap } from "../types";
import { frontendRoadmap } from "./frontend";
import { backendRoadmap } from "./backend";
import { fullstackRoadmap } from "./fullstack";
import { systemDesignRoadmap } from "./system-design";
import { pythonRoadmap } from "./python";
import { jsTsRoadmap } from "./js-ts";
import { devopsRoadmap } from "./devops";
import { dsaRoadmap } from "./dsa";
import { sqlRoadmap } from "./sql";
import { reactRoadmap } from "./react";

export const ROADMAPS: readonly Roadmap[] = [
  frontendRoadmap,
  backendRoadmap,
  fullstackRoadmap,
  systemDesignRoadmap,
  pythonRoadmap,
  jsTsRoadmap,
  devopsRoadmap,
  dsaRoadmap,
  sqlRoadmap,
  reactRoadmap,
];

/** Lookup by stable id. */
const BY_ID = new Map(ROADMAPS.map((roadmap) => [roadmap.id, roadmap]));

export function getRoadmap(id: string): Roadmap | undefined {
  return BY_ID.get(id);
}

/**
 * Eagerly validate every seed at import time: throws on a cyclic DAG or a
 * prereq that references a missing node, so tests and builds catch seed bugs.
 */
for (const roadmap of ROADMAPS) {
  topoOrder(roadmap); // validates cycles AND unknown prereqs
}