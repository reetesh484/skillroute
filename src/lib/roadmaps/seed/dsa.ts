/**
 * Data Structures & Algorithms roadmap — the fundamentals that gate
 * interviews and sharpen coding. Free-first: CS50, NeetCode-style practice.
 */
import type { Roadmap } from "../types";
import { n, r } from "./_helpers";

export const dsaRoadmap: Roadmap = {
  id: "dsa",
  title: "Data Structures & Algorithms",
  tagline: "The fundamentals that sharpen every language",
  nodes: [
    n({
      id: "big-o",
      title: "Big-O & complexity",
      blurb: "Reasoning about time and space costs.",
      phase: "Foundations",
      resources: [
        r("Big-O cheat sheet", "https://www.bigocheatsheet.com/"),
        r("Khan Academy: algorithms", "https://www.khanacademy.org/computing/computer-science/algorithms"),
      ],
    }),
    n({
      id: "arrays",
      title: "Arrays & strings",
      blurb: "Indexing, slices, and the two-pointer patterns.",
      phase: "Foundations",
      resources: [
        r("CS50 Week 2", "https://cs50.harvard.edu/x/2024/weeks/2/"),
      ],
    }),
    n({
      id: "linked-lists",
      title: "Linked lists",
      blurb: "Nodes, pointers, and reversal patterns.",
      phase: "Foundations",
      prereqs: ["arrays"],
      resources: [
        r("GeeksforGeeks: linked list", "https://www.geeksforgeeks.org/data-structures/linked-list/"),
      ],
    }),
    n({
      id: "hash-maps",
      title: "Hash maps & sets",
      blurb: "O(1) lookups and the complementary-pair patterns.",
      phase: "Foundations",
      prereqs: ["arrays"],
      resources: [
        r("Visualgo", "https://visualgo.net/en"),
      ],
    }),
    n({
      id: "stacks-queues",
      title: "Stacks & queues",
      blurb: "LIFO/FIFO and the monotonic-stack pattern.",
      phase: "Core",
      prereqs: ["linked-lists"],
      resources: [
        r("GeeksforGeeks: stack", "https://www.geeksforgeeks.org/stack-data-structure/"),
      ],
    }),
    n({
      id: "recursion",
      title: "Recursion & backtracking",
      blurb: "Thinking in subproblems and search trees.",
      phase: "Core",
      prereqs: ["big-o"],
      resources: [
        r("CS50 Week 3", "https://cs50.harvard.edu/x/2024/weeks/3/"),
      ],
    }),
    n({
      id: "trees",
      title: "Trees & BSTs",
      blurb: "Traversals, balancing, and binary search trees.",
      phase: "Core",
      prereqs: ["recursion", "stacks-queues"],
      resources: [
        r("Visualgo: BST", "https://visualgo.net/en/bst"),
      ],
    }),
    n({
      id: "graphs",
      title: "Graphs & traversal",
      blurb: "BFS, DFS, and modeling problems as graphs.",
      phase: "Core",
      prereqs: ["trees"],
      resources: [
        r("Visualgo: BFS/DFS", "https://visualgo.net/en/dfsbfs"),
      ],
    }),
    n({
      id: "sorting",
      title: "Sorting & searching",
      blurb: "The classic algorithms and binary search.",
      phase: "Core",
      prereqs: ["recursion", "arrays"],
      resources: [
        r("Khan Academy: sorting", "https://www.khanacademy.org/computing/computer-science/algorithms#sorting-algorithms"),
      ],
    }),
    n({
      id: "dynamic-programming",
      title: "Dynamic programming",
      blurb: "Memoization, tabulation, and the classic patterns.",
      phase: "Advanced",
      prereqs: ["recursion", "trees"],
      resources: [
        r("MIT OCW: DP", "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"),
      ],
    }),
    n({
      id: "heaps",
      title: "Heaps & priority queues",
      blurb: "Top-K and scheduling patterns.",
      phase: "Advanced",
      prereqs: ["trees"],
      resources: [
        r("Visualgo: heap", "https://visualgo.net/en/heap"),
      ],
    }),
    n({
      id: "practice",
      title: "Deliberate practice",
      blurb: "Solve widely, review patterns, repeat.",
      phase: "Advanced",
      prereqs: ["graphs", "sorting", "dynamic-programming", "heaps"],
      resources: [
        r("NeetCode roadmap", "https://neetcode.io/roadmap"),
        r("LeetCode", "https://leetcode.com/"),
      ],
    }),
  ],
};