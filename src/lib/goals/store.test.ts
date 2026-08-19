/**
 * Tests for the daily-goal setting store.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_DAILY_GOAL,
  getDailyGoalSnapshot,
  readDailyGoal,
  setDailyGoal,
  subscribeToDailyGoal,
} from "./store";

function memoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (k: string) => store.get(k) ?? null,
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    removeItem: (k: string) => void store.delete(k),
    setItem: (k: string, v: string) => void store.set(k, v),
  } as Storage;
}

function browserWindow(storage: Storage): Window {
  return {
    localStorage: storage,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  } as unknown as Window;
}

describe("daily goal store", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("defaults to a sane target when nothing is stored", () => {
    expect(readDailyGoal()).toBe(DEFAULT_DAILY_GOAL);
    expect(getDailyGoalSnapshot()).toBe(DEFAULT_DAILY_GOAL);
  });

  it("persists a set goal and reads it back", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));
    const stored = setDailyGoal(250);
    expect(stored).toBe(250);
    expect(readDailyGoal()).toBe(250);
    expect(getDailyGoalSnapshot()).toBe(250);
  });

  it("clamps out-of-range values", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));
    expect(setDailyGoal(-5)).toBe(1);
    expect(setDailyGoal(99999)).toBe(10000);
  });

  it("falls back to the default on corrupt storage", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));
    window.localStorage.setItem("techpath:daily-goal", "not-a-number");
    expect(readDailyGoal()).toBe(DEFAULT_DAILY_GOAL);
  });

  it("exposes a stable subscription API", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));
    const unsubscribe = subscribeToDailyGoal(() => {});
    expect(typeof unsubscribe).toBe("function");
    unsubscribe();
  });
});