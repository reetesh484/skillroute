/**
 * JavaScript / TypeScript roadmap — the language and its typed superset,
 * modern enough for the current ecosystem.
 */
import type { Roadmap } from "../types";
import { n, r } from "./_helpers";

export const jsTsRoadmap: Roadmap = {
  id: "js-ts",
  title: "JavaScript & TypeScript",
  tagline: "Master the language powering the modern web",
  nodes: [
    n({
      id: "syntax",
      title: "Core syntax",
      blurb: "Values, types, operators, and control flow.",
      phase: "Foundations",
      resources: [
        r("javascript.info", "https://javascript.info/"),
        r("MDN: JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"),
      ],
    }),
    n({
      id: "functions",
      title: "Functions & scope",
      blurb: "Closures, hoisting, and this-binding.",
      phase: "Foundations",
      prereqs: ["syntax"],
      resources: [
        r("javascript.info: Functions", "https://javascript.info/function-basics"),
      ],
    }),
    n({
      id: "objects",
      title: "Objects & prototypes",
      blurb: "How JS objects, prototypes, and classes really work.",
      phase: "Foundations",
      prereqs: ["functions"],
      resources: [
        r("javascript.info: Objects", "https://javascript.info/object"),
        r("MDN: Inheritance", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain"),
      ],
    }),
    n({
      id: "async",
      title: "Asynchronous JS",
      blurb: "Promises, async/await, and the event loop.",
      phase: "Core",
      prereqs: ["objects"],
      resources: [
        r("MDN: Promises", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises"),
        r("Event loop (Loupe)", "https://www.jsv9000.app/"),
      ],
    }),
    n({
      id: "esnext",
      title: "Modern ES features",
      blurb: "Destructuring, spread, optional chaining, modules.",
      phase: "Core",
      prereqs: ["objects"],
      resources: [
        r("javascript.info: ES modern", "https://javascript.info/modules"),
      ],
    }),
    n({
      id: "types",
      title: "TypeScript types",
      blurb: "Interfaces, unions, generics, and narrowing.",
      phase: "Core",
      prereqs: ["esnext"],
      resources: [
        r("TypeScript handbook", "https://www.typescriptlang.org/docs/handbook/intro.html"),
      ],
    }),
    n({
      id: "ts-advanced",
      title: "Advanced TypeScript",
      blurb: "Utility types, conditional types, and type gymnastics.",
      phase: "Advanced",
      prereqs: ["types"],
      resources: [
        r("TypeScript deep dive (free)", "https://basarat.gitbook.io/typescript"),
      ],
    }),
    n({
      id: "tooling",
      title: "Tooling & modules",
      blurb: "npm, bundlers, and how modules are resolved.",
      phase: "Advanced",
      prereqs: ["types"],
      resources: [
        r("Vite docs", "https://vite.dev/guide/"),
        r("npm docs", "https://docs.npmjs.com/"),
      ],
    }),
    n({
      id: "runtime",
      title: "Node.js runtime",
      blurb: "Modules, streams, and the server-side environment.",
      phase: "Advanced",
      prereqs: ["async", "tooling"],
      resources: [
        r("Node.js learn", "https://nodejs.org/en/learn"),
      ],
    }),
    n({
      id: "testing",
      title: "Testing JS/TS",
      blurb: "Unit testing with Vitest and assertion best practices.",
      phase: "Advanced",
      prereqs: ["tooling"],
      resources: [
        r("Vitest", "https://vitest.dev/guide/"),
      ],
    }),
  ],
};