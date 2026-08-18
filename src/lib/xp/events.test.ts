/**
 * Tests for the event log + derived XP totals.
 *
 * The core invariant the whole system rests on:
 *     totalXp(events) === Σ event.amount
 * i.e. totals are DERIVED from the log, never stored next to it. The pure
 * totalXp/recentEvents functions are tested directly here; recordXpEvent
 * (which touches localStorage) gets a stripped-back in-memory storage shim
 * so the write path — including the auto-stamped amount from XP_REWARDS —
 * is still covered in a node environment.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { XP_REWARDS } from "./constants";
import {
  hasCheckedInToday,
  readEvents,
  recordXpEvent,
  recentEvents,
  totalXp,
} from "./events";
import type { XpEvent, XpEventType } from "./types";

/**
 * Trivial in-memory localStorage doubles as a browser Storage object, and
 * the window stub also carries the event listeners recordXpEvent dispatches
 * on (same-tab change notification).
 */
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

const makeEvent = (type: XpEventType, amount: number): XpEvent => ({
  id: `${type}-t`,
  type,
  amount,
  occurredAt: new Date(0).toISOString(),
});

describe("totalXp (pure derivation)", () => {
  it("is 0 for an empty log", () => {
    expect(totalXp([])).toBe(0);
  });

  it("is the exact sum of all event amounts — never a separate stored number", () => {
    const events = [
      makeEvent("CHECK_IN", XP_REWARDS.CHECK_IN),
      makeEvent("NODE_COMPLETE", XP_REWARDS.NODE_COMPLETE),
      makeEvent("REVIEW_CORRECT", XP_REWARDS.REVIEW_CORRECT),
    ];
    const expected =
      XP_REWARDS.CHECK_IN + XP_REWARDS.NODE_COMPLETE + XP_REWARDS.REVIEW_CORRECT;
    expect(totalXp(events)).toBe(expected);
  });
});

describe("recentEvents", () => {
  it("returns newest first and honors the limit", () => {
    const events = Array.from({ length: 5 }, () =>
      makeEvent("CHECK_IN", XP_REWARDS.CHECK_IN),
    );
    events[0].occurredAt = "2026-01-01T00:00:00.000Z";
    events[1].occurredAt = "2026-01-02T00:00:00.000Z";
    events[2].occurredAt = "2026-01-03T00:00:00.000Z";
    events[3].occurredAt = "2026-01-04T00:00:00.000Z";
    events[4].occurredAt = "2026-01-05T00:00:00.000Z";

    const recent = recentEvents(events, 3);
    expect(recent.map((e) => e.occurredAt)).toEqual([
      "2026-01-05T00:00:00.000Z",
      "2026-01-04T00:00:00.000Z",
      "2026-01-03T00:00:00.000Z",
    ]);
  });
});

describe("hasCheckedInToday (once-per-day cap)", () => {
  // Fixed "now" so the timezone math is deterministic. Local-time getters in
  // node follow the machine's TZ, which is fine — both sides convert the SAME
  // way, so day-equality is still correct.
  const now = new Date("2026-01-15T12:00:00Z");

  it("is false for an empty log", () => {
    expect(hasCheckedInToday([], now)).toBe(false);
  });

  it("is true when a CHECK_IN already landed today", () => {
    const events = [makeEvent("CHECK_IN", 25)];
    events[0].occurredAt = "2026-01-15T08:00:00Z";
    expect(hasCheckedInToday(events, now)).toBe(true);
  });

  it("is false for a check-in on any earlier day", () => {
    const events = [makeEvent("CHECK_IN", 25)];
    // 30 hours before "now" is ALWAYS a different local calendar day,
    // no matter what timezone the test machine runs in.
    events[0].occurredAt = new Date(
      now.getTime() - 30 * 60 * 60 * 1000,
    ).toISOString();
    expect(hasCheckedInToday(events, now)).toBe(false);
  });

  it("ignores non-check-in events entirely", () => {
    const events = [makeEvent("NODE_COMPLETE", 50)];
    expect(hasCheckedInToday(events, now)).toBe(false);
  });
});

describe("recordXpEvent (write path against storage)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("persists an event and stamps the correct amount from XP_REWARDS", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));

    const next = recordXpEvent("CHECK_IN", new Date("2026-01-01T10:00:00Z"));

    expect(next).toHaveLength(1);
    expect(next[0].type).toBe("CHECK_IN");
    expect(next[0].amount).toBe(XP_REWARDS.CHECK_IN);
    expect(next[0].occurredAt).toBe("2026-01-01T10:00:00.000Z");
    // round-trips through storage
    expect(totalXp(readEvents())).toBe(XP_REWARDS.CHECK_IN);
  });

  it("appends rather than overwriting the log", () => {
    vi.stubGlobal("window", browserWindow(memoryStorage()));

    recordXpEvent("CHECK_IN", new Date("2026-01-01T10:00:00Z"));
    const afterTwo = recordXpEvent("NODE_COMPLETE", new Date("2026-01-02T10:00:00Z"));

    expect(afterTwo).toHaveLength(2);
    expect(totalXp(afterTwo)).toBe(
      XP_REWARDS.CHECK_IN + XP_REWARDS.NODE_COMPLETE,
    );
  });

  it("survives a null window (SSR guard returns an empty log)", () => {
    // No global `window` stubbed → storage layer reports nothing.
    expect(readEvents()).toEqual([]);
    expect(totalXp()).toBe(0);
  });
});