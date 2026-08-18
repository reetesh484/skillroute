/**
 * React roadmap — the most-in-demand frontend framework, from components
 * to performance and beyond. Sits atop the Frontend roadmap's basics.
 */
import type { Roadmap } from "../types";
import { n, r } from "./_helpers";

export const reactRoadmap: Roadmap = {
  id: "react",
  title: "React",
  tagline: "From your first component to production apps",
  nodes: [
    n({
      id: "jsx-components",
      title: "JSX & components",
      blurb: "Composing UIs out of functions and markup.",
      phase: "Foundations",
      resources: [
        r("React docs: your first component", "https://react.dev/learn/your-first-component"),
      ],
    }),
    n({
      id: "props",
      title: "Props & rendering",
      blurb: "Passing data down and re-rendering on change.",
      phase: "Foundations",
      prereqs: ["jsx-components"],
      resources: [
        r("React docs: passing props", "https://react.dev/learn/passing-props-to-a-component"),
      ],
    }),
    n({
      id: "state",
      title: "State & events",
      blurb: "useState and responding to user interaction.",
      phase: "Foundations",
      prereqs: ["props"],
      resources: [
        r("React docs: state", "https://react.dev/learn/state-a-components-memory"),
      ],
    }),
    n({
      id: "effects",
      title: "Effects & lifecycle",
      blurb: "useEffect, when to use it, and when not to.",
      phase: "Core",
      prereqs: ["state"],
      resources: [
        r("React docs: useEffect", "https://react.dev/reference/react/useEffect"),
        r("You might not need an effect", "https://react.dev/learn/you-might-not-need-an-effect"),
      ],
    }),
    n({
      id: "hooks",
      title: "Custom hooks",
      blurb: "Extracting reusable stateful logic.",
      phase: "Core",
      prereqs: ["effects"],
      resources: [
        r("React docs: custom hooks", "https://react.dev/learn/reusing-logic-with-custom-hooks"),
      ],
    }),
    n({
      id: "context",
      title: "Context & global state",
      blurb: "Sharing state without prop drilling.",
      phase: "Core",
      prereqs: ["hooks"],
      resources: [
        r("React docs: useContext", "https://react.dev/reference/react/useContext"),
      ],
    }),
    n({
      id: "data-fetching",
      title: "Data fetching",
      blurb: "Loading, error, and cache states for server data.",
      phase: "Core",
      prereqs: ["effects", "context"],
      resources: [
        r("TanStack Query", "https://tanstack.com/query/latest/docs/framework/react/overview"),
      ],
    }),
    n({
      id: "forms",
      title: "Forms & controlled inputs",
      blurb: "Validation and controlled vs uncontrolled.",
      phase: "Core",
      prereqs: ["state"],
      resources: [
        r("React docs: forms", "https://react.dev/learn/reacting-to-input-with-state"),
      ],
    }),
    n({
      id: "routing",
      title: "Routing",
      blurb: "Multiple pages and deep links in an SPA.",
      phase: "Advanced",
      prereqs: ["context", "data-fetching"],
      resources: [
        r("React Router docs", "https://reactrouter.com/"),
      ],
    }),
    n({
      id: "performance",
      title: "Performance",
      blurb: "Memoization, lazy loading, and re-render hygiene.",
      phase: "Advanced",
      prereqs: ["hooks", "data-fetching"],
      resources: [
        r("React docs: useMemo/useCallback", "https://react.dev/reference/react/useMemo"),
        r("React.memo", "https://react.dev/reference/react/memo"),
      ],
    }),
    n({
      id: "testing",
      title: "Testing React",
      blurb: "Component and interaction tests.",
      phase: "Advanced",
      prereqs: ["data-fetching"],
      resources: [
        r("Testing Library: React", "https://testing-library.com/docs/react-testing-library/intro/"),
      ],
    }),
    n({
      id: "server-components",
      title: "Server components (App Router)",
      blurb: "Next.js and rendering where it belongs.",
      phase: "Advanced",
      prereqs: ["routing", "data-fetching"],
      resources: [
        r("Next.js docs", "https://nextjs.org/docs"),
      ],
    }),
  ],
};