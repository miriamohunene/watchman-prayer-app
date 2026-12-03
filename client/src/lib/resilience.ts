export type LocalFavoriteState = {
  favoriteIds: string[];
  removedIds: string[];
  pendingIds: string[];
  tags: Record<string, string[]>;
};

export const LOCAL_FAVORITES_STORAGE_KEY = "watchman-local-favorite-topics-v1";

function getStorage(storage?: Storage): Storage | undefined {
  if (storage) return storage;
  try {
    return typeof window === "undefined" ? undefined : window.localStorage;
  } catch {
    return undefined;
  }
}

export function readLocalFavoriteState(storage?: Storage): LocalFavoriteState {
  try {
    const raw = getStorage(storage)?.getItem(LOCAL_FAVORITES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) as Partial<LocalFavoriteState> : {};
    return {
      favoriteIds: Array.isArray(parsed.favoriteIds) ? parsed.favoriteIds.filter((id): id is string => typeof id === "string") : [],
      removedIds: Array.isArray(parsed.removedIds) ? parsed.removedIds.filter((id): id is string => typeof id === "string") : [],
      pendingIds: Array.isArray(parsed.pendingIds) ? parsed.pendingIds.filter((id): id is string => typeof id === "string") : [],
      tags: parsed.tags && typeof parsed.tags === "object" ? Object.fromEntries(Object.entries(parsed.tags).map(([id, values]) => [id, Array.isArray(values) ? values.filter((value): value is string => typeof value === "string" && value.trim().length > 0).slice(0, 12) : []])) : {},
    };
  } catch {
    return { favoriteIds: [], removedIds: [], pendingIds: [], tags: {} };
  }
}

export function writeLocalFavoriteState(state: LocalFavoriteState, storage?: Storage) {
  try {
    getStorage(storage)?.setItem(LOCAL_FAVORITES_STORAGE_KEY, JSON.stringify({
      favoriteIds: Array.from(new Set(state.favoriteIds)),
      removedIds: Array.from(new Set(state.removedIds)),
      pendingIds: Array.from(new Set(state.pendingIds)),
      tags: state.tags,
    }));
  } catch {
    // Private browsing or a full storage quota should not block prayer access.
  }
}

export function updateLocalFavoriteState(state: LocalFavoriteState, topicId: string, favorite: boolean, storage?: Storage): LocalFavoriteState {
  const favoriteIds = new Set(state.favoriteIds);
  const removedIds = new Set(state.removedIds);
  const pendingIds = new Set(state.pendingIds);
  if (favorite) {
    favoriteIds.add(topicId);
    removedIds.delete(topicId);
  } else {
    favoriteIds.delete(topicId);
    removedIds.add(topicId);
  }
  pendingIds.add(topicId);
  const next = { ...state, favoriteIds: Array.from(favoriteIds), removedIds: Array.from(removedIds), pendingIds: Array.from(pendingIds) };
  writeLocalFavoriteState(next, storage);
  return next;
}

export function markLocalFavoriteSynced(state: LocalFavoriteState, topicId: string, storage?: Storage): LocalFavoriteState {
  const next = { ...state, pendingIds: state.pendingIds.filter(id => id !== topicId) };
  writeLocalFavoriteState(next, storage);
  return next;
}

export function setLocalTopicTags(state: LocalFavoriteState, topicId: string, tags: string[], storage?: Storage): LocalFavoriteState {
  const normalized = Array.from(new Set(tags.map(tag => tag.trim().replace(/\s+/g, " ").slice(0, 32)).filter(Boolean))).slice(0, 12);
  const next = { ...state, tags: { ...state.tags, [topicId]: normalized } };
  writeLocalFavoriteState(next, storage);
  return next;
}

export function isRateLimitedError(error: unknown): boolean {
  const candidate = error as {
    data?: { httpStatus?: number; code?: string };
    shape?: { data?: { httpStatus?: number; code?: string } };
    message?: string;
  } | null;
  const message = candidate?.message ?? "";
  return candidate?.data?.httpStatus === 429
    || candidate?.shape?.data?.httpStatus === 429
    || candidate?.data?.code === "TOO_MANY_REQUESTS"
    || candidate?.shape?.data?.code === "TOO_MANY_REQUESTS"
    || /\b429\b|too many requests|rate.?limit|server busy/i.test(message);
}

export function retryDelayMs(attempt: number) {
  return Math.min(8_000, 800 * (2 ** attempt));
}

export async function withRateLimitRetry<T>(
  operation: () => Promise<T>,
  options: { maxRetries?: number; onRetry?: (delayMs: number, retryNumber: number) => void } = {},
) {
  const maxRetries = options.maxRetries ?? 2;
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      if (!isRateLimitedError(error) || attempt >= maxRetries) throw error;
      const delayMs = retryDelayMs(attempt);
      options.onRetry?.(delayMs, attempt + 1);
      await new Promise(resolve => window.setTimeout(resolve, delayMs));
    }
  }
}
