/**
 * Full Stack roadmap — the bridge: one person shipping a feature end to end.
 * Combines the critical path of Frontend + Backend into a single DAG.
 */
import type { Roadmap } from "../types";
import { n, r } from "./_helpers";

export const fullstackRoadmap: Roadmap = {
  id: "fullstack",
  title: "Full Stack",
  tagline: "One developer, one feature, shipped end to end",
  nodes: [
    n({
      id: "html-css",
      title: "HTML & CSS",
      blurb: "Structure and style every interface you'll build.",
      phase: "Foundations",
      resources: [
        r("The Odin Project", "https://www.theodinproject.com/"),
        r("MDN: HTML", "https://developer.mozilla.org/en-US/docs/Web/HTML"),
      ],
    }),
    n({
      id: "js",
      title: "JavaScript",
      blurb: "The one language used on both ends of the stack.",
      phase: "Foundations",
      resources: [
        r("javascript.info", "https://javascript.info/"),
        r("MDN: JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"),
      ],
    }),
    n({
      id: "git",
      title: "Git & GitHub",
      blurb: "Version control you'll use every single day.",
      phase: "Foundations",
      resources: [
        r("Pro Git (free)", "https://git-scm.com/book/en/v2"),
      ],
    }),
    n({
      id: "http",
      title: "HTTP & REST",
      blurb: "The contract between your frontend and backend.",
      phase: "Core",
      prereqs: ["html-css", "js"],
      resources: [
        r("MDN: HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP"),
      ],
    }),
    n({
      id: "frontend-app",
      title: "Frontend app with React",
      blurb: "Components, state, and talking to your API.",
      phase: "Core",
      prereqs: ["js", "http"],
      resources: [
        r("React docs", "https://react.dev/learn"),
      ],
    }),
    n({
      id: "backend-app",
      title: "Backend app with Node",
      blurb: "Routes, middleware, and server-side logic.",
      phase: "Core",
      prereqs: ["js", "http"],
      resources: [
        r("Node.js learn", "https://nodejs.org/en/learn"),
        r("Express guide", "https://expressjs.com/en/guide/routing.html"),
      ],
    }),
    n({
      id: "database",
      title: "Databases & SQL",
      blurb: "Modeling data and querying it reliably.",
      phase: "Core",
      prereqs: ["backend-app"],
      resources: [
        r("PostgreSQL docs", "https://www.postgresql.org/docs/current/"),
        r("SQLBolt", "https://sqlbolt.com/"),
      ],
    }),
    n({
      id: "auth",
      title: "Auth end to end",
      blurb: "Sign-up, sessions, and protected routes on both sides.",
      phase: "Core",
      prereqs: ["frontend-app", "backend-app"],
      resources: [
        r("NextAuth/Auth.js", "https://authjs.dev/"),
        r("OWASP Auth Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html"),
      ],
    }),
    n({
      id: "deploy",
      title: "Deployment",
      blurb: "Ship it: CI, hosting, env vars, and a real URL.",
      phase: "Advanced",
      prereqs: ["database", "auth"],
      resources: [
        r("Vercel docs", "https://vercel.com/docs"),
        r("GitHub Actions docs", "https://docs.github.com/en/actions"),
      ],
    }),
    n({
      id: "testing",
      title: "Testing the whole stack",
      blurb: "Unit tests, integration tests, and e2e confidence.",
      phase: "Advanced",
      prereqs: ["frontend-app", "backend-app"],
      resources: [
        r("Testing Library", "https://testing-library.com/"),
        r("Playwright", "https://playwright.dev/"),
      ],
    }),
    n({
      id: "security",
      title: "Security for full stack",
      blurb: "XSS, CSRF, injection, and safe secrets.",
      phase: "Advanced",
      prereqs: ["auth", "deploy"],
      resources: [
        r("OWASP Top 10", "https://owasp.org/www-project-top-ten/"),
        r("PortSwigger Academy", "https://portswigger.net/web-security"),
      ],
    }),
    n({
      id: "projects",
      title: "Build & ship real projects",
      blurb: "Three full apps: the whole DAG in practice.",
      phase: "Advanced",
      prereqs: ["deploy", "testing", "security"],
      resources: [
        r("freeCodeCamp projects", "https://www.freecodecamp.org/learn/full-stack-developer/"),
      ],
    }),
  ],
};