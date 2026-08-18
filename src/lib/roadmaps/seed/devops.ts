/**
 * DevOps roadmap — the operational layer: Linux, containers, CI, and cloud.
 */
import type { Roadmap } from "../types";
import { n, r } from "./_helpers";

export const devopsRoadmap: Roadmap = {
  id: "devops",
  title: "DevOps",
  tagline: "From terminal basics to deploying at scale",
  nodes: [
    n({
      id: "linux",
      title: "Linux fundamentals",
      blurb: "The shell, filesystem, permissions, and processes.",
      phase: "Foundations",
      resources: [
        r("Linux Journey", "https://linuxjourney.com/"),
        r("The Missing Semester", "https://missing.csail.mit.edu/"),
      ],
    }),
    n({
      id: "networking",
      title: "Networking essentials",
      blurb: "IP, ports, DNS, and troubleshooting connections.",
      phase: "Foundations",
      resources: [
        r("Practical Networking", "https://www.practicalnetworking.net/"),
      ],
    }),
    n({
      id: "git",
      title: "Git & GitHub",
      blurb: "Version control — the base of every pipeline.",
      phase: "Foundations",
      resources: [
        r("Pro Git (free)", "https://git-scm.com/book/en/v2"),
      ],
    }),
    n({
      id: "scripting",
      title: "Scripting & automation",
      blurb: "Bash, Python, and scripting repeated ops.",
      phase: "Core",
      prereqs: ["linux"],
      resources: [
        r("Learn Bash", "https://www.learnshell.org/"),
      ],
    }),
    n({
      id: "containers",
      title: "Containers & Docker",
      blurb: "Building, running, and debugging containers.",
      phase: "Core",
      prereqs: ["scripting", "linux"],
      resources: [
        r("Docker docs", "https://docs.docker.com/get-started/"),
        r("Docker curriculum (free)", "https://docker-curriculum.com/"),
      ],
    }),
    n({
      id: "ci-cd",
      title: "CI/CD pipelines",
      blurb: "Automating build, test, and deploy.",
      phase: "Core",
      prereqs: ["git", "containers"],
      resources: [
        r("GitHub Actions docs", "https://docs.github.com/en/actions"),
        r("GitLab CI docs", "https://docs.gitlab.com/ee/ci/"),
      ],
    }),
    n({
      id: "iac",
      title: "Infrastructure as code",
      blurb: "Describing servers in code: Terraform, Ansible.",
      phase: "Advanced",
      prereqs: ["ci-cd", "scripting"],
      resources: [
        r("Terraform docs", "https://developer.hashicorp.com/terraform/tutorials"),
        r("Ansible docs", "https://docs.ansible.com/ansible/latest/getting_started/index.html"),
      ],
    }),
    n({
      id: "cloud",
      title: "Cloud fundamentals",
      blurb: "Compute, storage, and networking on a major cloud.",
      phase: "Advanced",
      prereqs: ["iac"],
      resources: [
        r("AWS free digital training", "https://aws.amazon.com/training/"),
        r("Azure learn", "https://learn.microsoft.com/training/"),
      ],
    }),
    n({
      id: "monitoring",
      title: "Monitoring & observability",
      blurb: "Metrics, logs, traces, and alerts that matter.",
      phase: "Advanced",
      prereqs: ["cloud"],
      resources: [
        r("Prometheus docs", "https://prometheus.io/docs/introduction/overview/"),
        r("Grafana docs", "https://grafana.com/docs/grafana/latest/getting-started/"),
      ],
    }),
    n({
      id: "kubernetes",
      title: "Kubernetes",
      blurb: "Orchestrating containers in production.",
      phase: "Advanced",
      prereqs: ["containers", "monitoring"],
      resources: [
        r("Kubernetes docs", "https://kubernetes.io/docs/tutorials/"),
        r("Kubernetes the hard way", "https://github.com/kelseyhightower/kubernetes-the-hard-way"),
      ],
    }),
    n({
      id: "security",
      title: "Security & secrets",
      blurb: "Hardening, secret management, and least privilege.",
      phase: "Advanced",
      prereqs: ["kubernetes"],
      resources: [
        r("OWASP Top 10", "https://owasp.org/www-project-top-ten/"),
        r("HashiCorp Vault docs", "https://developer.hashicorp.com/vault/docs"),
      ],
    }),
  ],
};