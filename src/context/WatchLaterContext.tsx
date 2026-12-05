"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

interface WatchLaterContextValue {
  savedIds: string[];
  likedIds: string[];
  toggleSaved: (videoId: string) => void;
  toggleLiked: (videoId: string) => void;
  isSaved: (videoId: string) => boolean;
  isLiked: (videoId: string) => boolean;
}

const WatchLaterContext = createContext<WatchLaterContextValue | undefined>(
  undefined
);

const SAVED_STORAGE_KEY = "nextstream_saved_videos";
const LIKED_STORAGE_KEY = "nextstream_liked_videos";
const STORAGE_EVENT = "nextstream-storage";
const EMPTY_IDS: string[] = [];

const snapshotCache = new Map<
  string,
  { raw: string | null; parsed: string[] }
>();

function readStorageIds(key: string): string[] {
  if (typeof window === "undefined") return EMPTY_IDS;

  const raw = window.localStorage.getItem(key);
  const cached = snapshotCache.get(key);
  if (cached && cached.raw === raw) {
    return cached.parsed;
  }

  let parsed: string[] = EMPTY_IDS;
  if (raw) {
    try {
      const value = JSON.parse(raw);
      if (Array.isArray(value)) {
        parsed = value.filter((item): item is string => typeof item === "string");
      }
    } catch {
      parsed = EMPTY_IDS;
    }
  }

  snapshotCache.set(key, { raw, parsed });
  return parsed;
}

function writeStorageIds(key: string, ids: string[]) {
  window.localStorage.setItem(key, JSON.stringify(ids));
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

export function WatchLaterProvider({ children }: { children: ReactNode }) {
  const savedIds = useSyncExternalStore(
    subscribeStorage,
    () => readStorageIds(SAVED_STORAGE_KEY),
    () => EMPTY_IDS
  );

  const likedIds = useSyncExternalStore(
    subscribeStorage,
    () => readStorageIds(LIKED_STORAGE_KEY),
    () => EMPTY_IDS
  );

  const toggleSaved = (videoId: string) => {
    const current = readStorageIds(SAVED_STORAGE_KEY);
    const next = current.includes(videoId)
      ? current.filter((id) => id !== videoId)
      : [videoId, ...current];
    writeStorageIds(SAVED_STORAGE_KEY, next);
  };

  const toggleLiked = (videoId: string) => {
    const current = readStorageIds(LIKED_STORAGE_KEY);
    const next = current.includes(videoId)
      ? current.filter((id) => id !== videoId)
      : [videoId, ...current];
    writeStorageIds(LIKED_STORAGE_KEY, next);
  };

  const isSaved = (videoId: string) => savedIds.includes(videoId);
  const isLiked = (videoId: string) => likedIds.includes(videoId);

  return (
    <WatchLaterContext.Provider
      value={{
        savedIds,
        likedIds,
        toggleSaved,
        toggleLiked,
        isSaved,
        isLiked,
      }}
    >
      {children}
    </WatchLaterContext.Provider>
  );
}

export function useWatchLater() {
  const context = useContext(WatchLaterContext);
  if (!context) {
    throw new Error("useWatchLater must be used inside WatchLaterProvider");
  }
  return context;
}
