/**
 * Backend roadmap — server-side engineering fundamentals, HTTP through
 * distributed-ready APIs. Mirrors roadmap.sh/backend in spirit.
 */
import type { Roadmap } from "../types";
import { n, r } from "./_helpers";

export const backendRoadmap: Roadmap = {
  id: "backend",
  title: "Backend",
  tagline: "Servers, HTTP, databases, and reliable APIs",
  nodes: [
    n({
      id: "networking",
      title: "Networking basics",
      blurb: "IP, TCP/UDP, DNS, and how the internet carries your requests.",
      phase: "Fundamentals",
      resources: [
        r("Khan Academy: The Internet", "https://www.khanacademy.org/computing/computers-and-internet/xcae6f4a7ff015e7d:the-internet"),
        r("MDN: How the web works", "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works"),
      ],
    }),
    n({
      id: "http",
      title: "HTTP protocol",
      blurb: "Requests, responses, status codes, headers, caching.",
      phase: "Fundamentals",
      resources: [
        r("MDN: HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP"),
        r("HTTP Crash Course", "https://www.youtube.com/watch?v=iYM2zFP3Zn0"),
      ],
    }),
    n({
      id: "os",
      title: "Operating system basics",
      blurb: "Processes, threads, files, permissions, and the shell.",
      phase: "Fundamentals",
      resources: [
        r("Missing Semester (MIT)", "https://missing.csail.mit.edu/"),
        r("freeCodeCamp: OS basics", "https://www.freecodecamp.org/news/what-is-an-operating-system/"),
      ],
    }),
    n({
      id: "language",
      title: "A server language",
      blurb: "Pick one and get fluent: Node.js, Go, Python, or Java.",
      phase: "Core",
      resources: [
        r("Node.js learn", "https://nodejs.org/en/learn"),
        r("The Go Tour", "https://go.dev/tour/welcome/1"),
        r("Python docs tutorial", "https://docs.python.org/3/tutorial/"),
      ],
    }),
    n({
      id: "databases",
      title: "Databases & SQL",
      blurb: "Relational modeling, indexes, and querying.",
      phase: "Core",
      prereqs: ["language"],
      resources: [
        r("PostgreSQL docs", "https://www.postgresql.org/docs/current/"),
        r("SQLBolt (interactive)", "https://sqlbolt.com/"),
      ],
    }),
    n({
      id: "apis",
      title: "Designing & building APIs",
      blurb: "REST conventions, request validation, and clean routes.",
      phase: "Core",
      prereqs: ["http", "language"],
      resources: [
        r("MDN: REST", "https://developer.mozilla.org/en-US/docs/Glossary/REST"),
        r("Learn REST APIs", "https://restfulapi.net/"),
      ],
    }),
    n({
      id: "auth",
      title: "Authentication & authorization",
      blurb: "Sessions, tokens, OAuth, and hashing secrets safely.",
      phase: "Core",
      prereqs: ["apis"],
      resources: [
        r("OWASP: Auth Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html"),
        r("Auth0: Identity 101", "https://auth0.com/resources/whitepapers/identity-101"),
      ],
    }),
    n({
      id: "caching",
      title: "Caching",
      blurb: "HTTP caching, in-memory stores, and cache invalidation.",
      phase: "Advanced",
      prereqs: ["http", "databases"],
      resources: [
        r("MDN: HTTP caching", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching"),
        r("Redis docs", "https://redis.io/docs/latest/"),
      ],
    }),
    n({
      id: "testing",
      title: "Backend testing",
      blurb: "Unit, integration, and contract tests for services.",
      phase: "Advanced",
      prereqs: ["apis", "databases"],
      resources: [
        r("Vitest", "https://vitest.dev/guide/"),
        r("Martin Fowler: Unit Tests", "https://martinfowler.com/bliki/UnitTest.html"),
      ],
    }),
    n({
      id: "scaling",
      title: "Scaling & reliability",
      blurb: "Load balancing, queues, and making servers survive load.",
      phase: "Advanced",
      prereqs: ["caching", "testing"],
      resources: [
        r("System Design Primer", "https://github.com/donnemartin/system-design-primer"),
        r("Google SRE book", "https://sre.google/sre-book/table-of-contents/"),
      ],
    }),
    n({
      id: "security",
      title: "Security hardening",
      blurb: "OWASP Top 10, secrets management, and dependency audits.",
      phase: "Advanced",
      prereqs: ["auth", "scaling"],
      resources: [
        r("OWASP Top 10", "https://owasp.org/www-project-top-ten/"),
        r("PortSwigger Academy", "https://portswigger.net/web-security"),
      ],
    }),
  ],
};