/**
 * Python roadmap — the language itself through data, automation, and web.
 */
import type { Roadmap } from "../types";
import { n, r } from "./_helpers";

export const pythonRoadmap: Roadmap = {
  id: "python",
  title: "Python",
  tagline: "From hello world to real scripts and applications",
  nodes: [
    n({
      id: "syntax",
      title: "Syntax & basics",
      blurb: "Variables, types, conditionals, and loops.",
      phase: "Basics",
      resources: [
        r("Python official tutorial", "https://docs.python.org/3/tutorial/"),
        r("Automate the Boring Stuff (free)", "https://automatetheboringstuff.com/"),
      ],
    }),
    n({
      id: "functions",
      title: "Functions & modules",
      blurb: "Writing reusable code and importing libraries.",
      phase: "Basics",
      prereqs: ["syntax"],
      resources: [
        r("Real Python: functions", "https://realpython.com/defining-your-own-python-function/"),
      ],
    }),
    n({
      id: "data-structures",
      title: "Built-in data structures",
      blurb: "Lists, dicts, sets, tuples, and when to use each.",
      phase: "Basics",
      prereqs: ["syntax"],
      resources: [
        r("Real Python: data structures", "https://realpython.com/python-data-structures/"),
      ],
    }),
    n({
      id: "oop",
      title: "Object-oriented Python",
      blurb: "Classes, inheritance, and magic methods.",
      phase: "Core",
      prereqs: ["functions", "data-structures"],
      resources: [
        r("Real Python: OOP", "https://realpython.com/python3-object-oriented-programming/"),
      ],
    }),
    n({
      id: "file-io",
      title: "Files, errors & exceptions",
      blurb: "Reading/writing files and handling failures gracefully.",
      phase: "Core",
      prereqs: ["functions"],
      resources: [
        r("Python docs: errors", "https://docs.python.org/3/tutorial/errors.html"),
      ],
    }),
    n({
      id: "packages",
      title: "Virtual environments & packages",
      blurb: "pip, venv, and managing dependencies cleanly.",
      phase: "Core",
      prereqs: ["file-io"],
      resources: [
        r("Python packaging docs", "https://packaging.python.org/en/latest/tutorials/installing-packages/"),
      ],
    }),
    n({
      id: "automation",
      title: "Automation & scripting",
      blurb: "Real scripts that save you hours: files, web, data.",
      phase: "Core",
      prereqs: ["file-io", "packages"],
      resources: [
        r("Automate the Boring Stuff", "https://automatetheboringstuff.com/2e/chapter/"),
      ],
    }),
    n({
      id: "testing",
      title: "Testing with pytest",
      blurb: "Unit tests and fixtures for Python code.",
      phase: "Advanced",
      prereqs: ["oop"],
      resources: [
        r("pytest docs", "https://docs.pytest.org/en/stable/"),
      ],
    }),
    n({
      id: "data",
      title: "Data analysis (NumPy/Pandas)",
      blurb: "Manipulating and analyzing tabular data.",
      phase: "Advanced",
      prereqs: ["packages", "automation"],
      resources: [
        r("Pandas tutorial", "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html"),
        r("NumPy quickstart", "https://numpy.org/doc/stable/user/quickstart.html"),
      ],
    }),
    n({
      id: "web",
      title: "Web apps (Flask/FastAPI)",
      blurb: "Building and serving Python-backed APIs.",
      phase: "Advanced",
      prereqs: ["testing", "packages"],
      resources: [
        r("Flask tutorial", "https://flask.palletsprojects.com/en/stable/tutorial/"),
        r("FastAPI docs", "https://fastapi.tiangolo.com/"),
      ],
    }),
    n({
      id: "concurrency",
      title: "Concurrency (threads, async)",
      blurb: "When and how to do many things at once in Python.",
      phase: "Advanced",
      prereqs: ["data", "web"],
      resources: [
        r("Real Python: async IO", "https://realpython.com/async-io-python/"),
        r("Python GIL explained", "https://realpython.com/python-gil/"),
      ],
    }),
  ],
};