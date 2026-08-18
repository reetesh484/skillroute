/**
 * SQL roadmap — the query language and relational thinking that underpins
 * nearly every database-backed app.
 */
import type { Roadmap } from "../types";
import { n, r } from "./_helpers";

export const sqlRoadmap: Roadmap = {
  id: "sql",
  title: "SQL",
  tagline: "From SELECT to query optimization",
  nodes: [
    n({
      id: "select",
      title: "SELECT basics",
      blurb: "Filtering, sorting, and limiting rows.",
      phase: "Foundations",
      resources: [
        r("SQLBolt (interactive)", "https://sqlbolt.com/"),
        r("W3Schools SQL", "https://www.w3schools.com/sql/"),
      ],
    }),
    n({
      id: "joins",
      title: "Joins & relations",
      blurb: "Combining tables and modeling relationships.",
      phase: "Foundations",
      prereqs: ["select"],
      resources: [
        r("Visual explanation of SQL joins", "https://blog.codinghorror.com/a-visual-explanation-of-sql-joins/"),
      ],
    }),
    n({
      id: "aggregates",
      title: "Aggregation & grouping",
      blurb: "COUNT, SUM, GROUP BY, HAVING.",
      phase: "Foundations",
      prereqs: ["select"],
      resources: [
        r("PostgreSQL: aggregation", "https://www.postgresql.org/docs/current/tutorial-agg.html"),
      ],
    }),
    n({
      id: "subqueries",
      title: "Subqueries & CTEs",
      blurb: "Composing queries inside queries.",
      phase: "Core",
      prereqs: ["joins", "aggregates"],
      resources: [
        r("PostgreSQL: WITH (CTEs)", "https://www.postgresql.org/docs/current/queries-with.html"),
      ],
    }),
    n({
      id: "transactions",
      title: "Transactions & ACID",
      blurb: "Atomicity, isolation, and why they matter.",
      phase: "Core",
      prereqs: ["subqueries"],
      resources: [
        r("PostgreSQL: transactions", "https://www.postgresql.org/docs/current/tutorial-transactions.html"),
      ],
    }),
    n({
      id: "schema",
      title: "Schema design & normalization",
      blurb: "Keys, constraints, and avoiding duplication.",
      phase: "Core",
      prereqs: ["joins", "transactions"],
      resources: [
        r("Database normalization (freeCodeCamp)", "https://www.freecodecamp.org/news/database-normalization-1nf-2nf-3nf-table-examples/"),
      ],
    }),
    n({
      id: "indexes",
      title: "Indexes & query plans",
      blurb: "How indexes speed queries and when they don't.",
      phase: "Advanced",
      prereqs: ["schema"],
      resources: [
        r("Use the Index, Luke", "https://use-the-index-luke.com/"),
        r("PostgreSQL EXPLAIN", "https://www.postgresql.org/docs/current/using-explain.html"),
      ],
    }),
    n({
      id: "window",
      title: "Window functions",
      blurb: "ROW_NUMBER, RANK, and running totals.",
      phase: "Advanced",
      prereqs: ["aggregates", "subqueries"],
      resources: [
        r("PostgreSQL: window functions", "https://www.postgresql.org/docs/current/tutorial-window.html"),
      ],
    }),
    n({
      id: "optimization",
      title: "Query optimization",
      blurb: "Reading plans, spotting slow patterns, tuning.",
      phase: "Advanced",
      prereqs: ["indexes", "window"],
      resources: [
        r("PostgreSQL: performance tips", "https://www.postgresql.org/docs/current/performance-tips.html"),
      ],
    }),
    n({
      id: "practice",
      title: "Real practice",
      blurb: "Solve real problems against a real database.",
      phase: "Advanced",
      prereqs: ["optimization"],
      resources: [
        r("PG exercises", "https://pgexercises.com/"),
      ],
    }),
  ],
};