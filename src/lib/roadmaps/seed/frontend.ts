/**
 * Frontend roadmap — from "what is a web page?" to a production-grade
 * frontend engineer. Mirrors roadmap.sh/frontend in spirit, free-first.
 */
import type { Roadmap } from "../types";
import { n, r } from "./_helpers";

export const frontendRoadmap: Roadmap = {
  id: "frontend",
  title: "Frontend",
  tagline: "HTML → CSS → JS → the modern web platform",
  nodes: [
    n({
      id: "html",
      title: "HTML & semantics",
      blurb: "Markup, document structure, forms, and semantic elements.",
      phase: "Basics",
      resources: [
        r("MDN: HTML", "https://developer.mozilla.org/en-US/docs/Web/HTML"),
        r("freeCodeCamp: Responsive Web Design", "https://www.freecodecamp.org/learn/2022/responsive-web-design/"),
        r("The Odin Project: HTML Foundations", "https://www.theodinproject.com/paths/foundations/courses/foundations"),
      ],
    }),
    n({
      id: "css",
      title: "CSS fundamentals",
      blurb: "Selectors, box model, specificity, and the cascade.",
      phase: "Basics",
      resources: [
        r("MDN: CSS", "https://developer.mozilla.org/en-US/docs/Web/CSS"),
        r("CSS-Tricks Almanac", "https://css-tricks.com/almanac/"),
      ],
    }),
    n({
      id: "js-basics",
      title: "JavaScript basics",
      blurb: "Values, types, functions, objects, and control flow.",
      phase: "Basics",
      resources: [
        r("javascript.info", "https://javascript.info/"),
        r("MDN: JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"),
        r("freeCodeCamp: JS Algorithms & Data Structures", "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/"),
      ],
    }),
    n({
      id: "http-dom",
      title: "HTTP & the DOM",
      blurb: "How pages are fetched and how the browser builds the DOM.",
      phase: "Core",
      prereqs: ["html", "js-basics"],
      resources: [
        r("MDN: The Document Object Model", "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model"),
        r("MDN: HTTP overview", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview"),
      ],
    }),
    n({
      id: "git",
      title: "Version control with Git",
      blurb: "Commits, branches, remotes, and collaboration flows.",
      phase: "Core",
      prereqs: ["js-basics"],
      resources: [
        r("Pro Git book (free)", "https://git-scm.com/book/en/v2"),
        r("GitHub Skills", "https://skills.github.com/"),
      ],
    }),
    n({
      id: "css-layout",
      title: "Responsive layout",
      blurb: "Flexbox, Grid, and building layouts that adapt to any screen.",
      phase: "Core",
      prereqs: ["css"],
      resources: [
        r("MDN: CSS Grid Layout", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout"),
        r("Flexbox Froggy (game)", "https://flexboxfroggy.com/"),
      ],
    }),
    n({
      id: "js-dom",
      title: "DOM manipulation & events",
      blurb: "Selecting, updating, and responding to user interaction.",
      phase: "Core",
      prereqs: ["js-basics", "http-dom"],
      resources: [
        r("javascript.info: DOM tree", "https://javascript.info/dom-nodes"),
        r("MDN: Events", "https://developer.mozilla.org/en-US/docs/Web/Events"),
      ],
    }),
    n({
      id: "browsers",
      title: "Browsers & the web platform",
      blurb: "Rendering pipeline, devtools, storage, and platform APIs.",
      phase: "Core",
      prereqs: ["http-dom", "css"],
      resources: [
        r("MDN: Web APIs", "https://developer.mozilla.org/en-US/docs/Web/API"),
        r("Google: How browsers work", "https://web.dev/articles/howbrowserswork"),
      ],
    }),
    n({
      id: "build-tools",
      title: "Build tools & bundlers",
      blurb: "Modules, npm, transpilers, and why bundlers exist.",
      phase: "Advanced",
      prereqs: ["git", "js-dom"],
      resources: [
        r("npm docs", "https://docs.npmjs.com/"),
        r("Vite docs", "https://vite.dev/guide/"),
      ],
    }),
    n({
      id: "testing",
      title: "Frontend testing",
      blurb: "Unit, integration, and end-to-end tests for UI code.",
      phase: "Advanced",
      prereqs: ["build-tools"],
      resources: [
        r("Vitest", "https://vitest.dev/guide/"),
        r("Testing Library", "https://testing-library.com/"),
      ],
    }),
    n({
      id: "frameworks",
      title: "Component frameworks",
      blurb: "React, Vue, or Svelte: declarative UIs and component models.",
      phase: "Advanced",
      prereqs: ["js-dom", "build-tools"],
      resources: [
        r("React docs", "https://react.dev/"),
        r("Vue docs", "https://vuejs.org/guide/introduction.html"),
      ],
    }),
    n({
      id: "performance",
      title: "Web performance",
      blurb: "Core Web Vitals, lazy loading, and rendering cost.",
      phase: "Advanced",
      prereqs: ["browsers", "build-tools"],
      resources: [
        r("web.dev: Learn Performance", "https://web.dev/learn/performance"),
        r("MDN: Performance", "https://developer.mozilla.org/en-US/docs/Web/Performance"),
      ],
    }),
    n({
      id: "a11y",
      title: "Accessibility",
      blurb: "Semantic HTML, ARIA, and keyboard-first experiences.",
      phase: "Advanced",
      prereqs: ["html", "css-layout"],
      resources: [
        r("MDN: Accessibility", "https://developer.mozilla.org/en-US/docs/Web/Accessibility"),
        r("WebAIM", "https://webaim.org/"),
      ],
    }),
    n({
      id: "web-security",
      title: "Web security basics",
      blurb: "XSS, CSRF, CORS, and safe defaults for the frontend.",
      phase: "Advanced",
      prereqs: ["http-dom", "frameworks"],
      resources: [
        r("MDN: Web security", "https://developer.mozilla.org/en-US/docs/Web/Security"),
        r("OWASP Top 10", "https://owasp.org/www-project-top-ten/"),
      ],
    }),
  ],
};