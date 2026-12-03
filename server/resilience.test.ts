import { describe, expect, it, vi } from "vitest";
import {
  isRateLimitedError,
  markLocalFavoriteSynced,
  readLocalFavoriteState,
  setLocalTopicTags,
  updateLocalFavoriteState,
  withRateLimitRetry,
} from "../client/src/lib/resilience";

function storage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); },
    clear: () => values.clear(),
    key: (index: number) => Array.from(values.keys())[index] ?? null,
    get length() { return values.size; },
  } as Storage;
}

describe("offline resilience helpers", () => {
  it("persists favorite additions and removals in local storage", () => {
    const local = storage();
    let state = readLocalFavoriteState(local);
    state = updateLocalFavoriteState(state, "topic-one", true, local);
    expect(readLocalFavoriteState(local).favoriteIds).toContain("topic-one");
    expect(state.pendingIds).toContain("topic-one");
    state = setLocalTopicTags(state, "topic-one", ["Morning", "family", "Morning"], local);
    expect(readLocalFavoriteState(local).tags["topic-one"]).toEqual(["Morning", "family"]);
    state = updateLocalFavoriteState(state, "topic-one", false, local);
    expect(state.favoriteIds).not.toContain("topic-one");
    expect(state.removedIds).toContain("topic-one");
    expect(markLocalFavoriteSynced(state, "topic-one", local).pendingIds).not.toContain("topic-one");
  });

  it("recognizes common 429 error shapes", () => {
    expect(isRateLimitedError({ data: { httpStatus: 429 } })).toBe(true);
    expect(isRateLimitedError({ data: { code: "TOO_MANY_REQUESTS" } })).toBe(true);
    expect(isRateLimitedError(new Error("HTTP 429: Too Many Requests"))).toBe(true);
    expect(isRateLimitedError(new Error("Validation failed"))).toBe(false);
  });

  it("retries a rate-limited operation with bounded backoff", async () => {
    vi.stubGlobal("window", { setTimeout });
    const operation = vi.fn()
      .mockRejectedValueOnce({ data: { httpStatus: 429 } })
      .mockResolvedValue("ready");
    const onRetry = vi.fn();
    await expect(withRateLimitRetry(operation, { maxRetries: 1, onRetry })).resolves.toBe("ready");
    expect(operation).toHaveBeenCalledTimes(2);
    expect(onRetry).toHaveBeenCalledWith(800, 1);
    vi.unstubAllGlobals();
  });
});
