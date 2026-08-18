/**
 * Home page — Phase 1 surface.
 *
 * Server component by default: it renders the shell + a static hero, then
 * mounts the client-side XpDashboard. The dashboard owns all guest state
 * (XP events) and renders it below. Everything here is static/SEO-friendly;
 * interactivity is scoped to the dashboard subtree.
 */
import Link from "next/link";
import { Map } from "lucide-react";
import { XpDashboard } from "@/components/xp/XpDashboard";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-zinc-950 text-zinc-50">
      <header className="mx-auto w-full max-w-xl px-4 pt-14 text-center">
        <nav className="mb-8 flex justify-center">
          <Link
            href="/roadmaps"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-100"
          >
            <Map className="size-4 text-amber-500" />
            Browse roadmaps
          </Link>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-500">
          TechPath
        </p>
        <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
          Learn. Check in. Level up.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-zinc-400">
          Every roadmap is a living checklist, every check-in earns XP. No
          account needed — your progress lives on this device.
        </p>
      </header>

      <div className="flex-1">
        <XpDashboard />
      </div>
    </div>
  );
}