/**
 * Vitest config.
 *
 * Phase 1 only tests PURE functions (no React rendering, no DOM), so the
 * environment is "node" and we only include `*.test.ts` files. The `@/*`
 * alias is mirrored from tsconfig.json so imports behave identically to
 * the Next.js build.
 */
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});