/**
 * System Design roadmap — how large systems fit together, from one server
 * to the cloud-scale patterns. Free-first: the Primer, SRE book, DDIA.
 */
import type { Roadmap } from "../types";
import { n, r } from "./_helpers";

export const systemDesignRoadmap: Roadmap = {
  id: "system-design",
  title: "System Design",
  tagline: "How large systems fit together, from one server to cloud scale",
  nodes: [
    n({
      id: "client-server",
      title: "Client-server model",
      blurb: "Roles, boundaries, and why systems split this way.",
      phase: "Foundations",
      resources: [
        r("Khan Academy: The Internet", "https://www.khanacademy.org/computing/computers-and-internet/xcae6f4a7ff015e7d:the-internet"),
      ],
    }),
    n({
      id: "http-dns",
      title: "HTTP, DNS & networking",
      blurb: "Protocols and naming that route every request.",
      phase: "Foundations",
      resources: [
        r("MDN: HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP"),
        r("DNS explained (Cloudflare)", "https://www.cloudflare.com/learning/dns/what-is-dns/"),
      ],
    }),
    n({
      id: "sql-nosql",
      title: "SQL vs NoSQL",
      blurb: "When to choose a relational store vs a document/key store.",
      phase: "Foundations",
      resources: [
        r("System Design Primer", "https://github.com/donnemartin/system-design-primer"),
        r("PostgreSQL docs", "https://www.postgresql.org/docs/current/"),
      ],
    }),
    n({
      id: "caching",
      title: "Caching",
      blurb: "Redis, CDNs, and the caching layers that save your servers.",
      phase: "Building Blocks",
      prereqs: ["http-dns"],
      resources: [
        r("Redis docs", "https://redis.io/docs/latest/"),
        r("System Design Primer: Caching", "https://github.com/donnemartin/system-design-primer#caching"),
      ],
    }),
    n({
      id: "load-balancing",
      title: "Load balancing",
      blurb: "Spreading traffic across servers without breaking state.",
      phase: "Building Blocks",
      prereqs: ["client-server", "http-dns"],
      resources: [
        r("nginx docs", "https://nginx.org/en/docs/"),
      ],
    }),
    n({
      id: "queues",
      title: "Message queues",
      blurb: "Decoupling producers and consumers with async work.",
      phase: "Building Blocks",
      prereqs: ["caching"],
      resources: [
        r("RabbitMQ tutorial", "https://www.rabbitmq.com/tutorials"),
        r("Kafka intro", "https://kafka.apache.org/intro"),
      ],
    }),
    n({
      id: "sharding",
      title: "Database sharding & replication",
      blurb: "Splitting and copying data to scale reads and writes.",
      phase: "Building Blocks",
      prereqs: ["sql-nosql", "caching"],
      resources: [
        r("System Design Primer: Sharding", "https://github.com/donnemartin/system-design-primer#database-sharding"),
        r("PostgreSQL replication", "https://www.postgresql.org/docs/current/warm-standby.html"),
      ],
    }),
    n({
      id: "cdn",
      title: "CDNs & edge",
      blurb: "Moving static content and compute closer to users.",
      phase: "Building Blocks",
      prereqs: ["caching", "load-balancing"],
      resources: [
        r("Cloudflare: what is a CDN?", "https://www.cloudflare.com/learning/cdn/what-is-a-cdn/"),
      ],
    }),
    n({
      id: "url-shortener",
      title: "Case study: URL shortener",
      blurb: "The classic: hashing, storage, redirects, analytics.",
      phase: "Case Studies",
      prereqs: ["caching", "load-balancing", "sql-nosql"],
      resources: [
        r("System Design Primer: examples", "https://github.com/donnemartin/system-design-primer#system-design-interview-topics"),
        r("DDIA ch.1", "https://dataintensive.net/"),
      ],
    }),
    n({
      id: "social-feed",
      title: "Case study: social news feed",
      blurb: "Fan-out, timelines, and read vs write amplification.",
      phase: "Case Studies",
      prereqs: ["queues", "sharding"],
      resources: [
        r("System Design Primer: news feed", "https://github.com/donnemartin/system-design-primer#design-a-social-media-platform"),
      ],
    }),
    n({
      id: "chat",
      title: "Case study: chat app",
      blurb: "WebSockets, presence, message ordering, and storage.",
      phase: "Case Studies",
      prereqs: ["queues", "cdn"],
      resources: [
        r("MDN: WebSockets", "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"),
      ],
    }),
    n({
      id: "replication-consensus",
      title: "Replication & consensus",
      blurb: "Raft, leader election, and consistency trade-offs.",
      phase: "Deep Dive",
      prereqs: ["sharding", "chat"],
      resources: [
        r("DDIA: Replication", "https://dataintensive.net/"),
        r("Raft visualized", "https://thesecretlivesofdata.com/raft/"),
      ],
    }),
    n({
      id: "kafka",
      title: "Kafka & event streaming",
      blurb: "Logs as the backbone of modern async systems.",
      phase: "Deep Dive",
      prereqs: ["queues", "replication-consensus"],
      resources: [
        r("Kafka docs", "https://kafka.apache.org/documentation/"),
      ],
    }),
    n({
      id: "sre",
      title: "SRE patterns & postmortems",
      blurb: "SLOs, on-call, and learning from real incidents.",
      phase: "Real World",
      prereqs: ["kafka", "cdn"],
      resources: [
        r("Google SRE book", "https://sre.google/sre-book/table-of-contents/"),
      ],
    }),
    n({
      id: "classic-papers",
      title: "Classic papers",
      blurb: "Dynamo, MapReduce, BigTable — the originals, read once.",
      phase: "Real World",
      prereqs: ["replication-consensus"],
      resources: [
        r("DDIA: reading list", "https://dataintensive.net/"),
        r("ACM papers", "https://dl.acm.org/"),
      ],
    }),
  ],
};