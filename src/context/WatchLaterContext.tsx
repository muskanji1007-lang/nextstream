"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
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

export function WatchLaterProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load saved & liked lists once on the client after mount
  useEffect(() => {
    try {
      const rawSaved = localStorage.getItem(SAVED_STORAGE_KEY);
      const rawLiked = localStorage.getItem(LIKED_STORAGE_KEY);
      if (rawSaved) setSavedIds(JSON.parse(rawSaved));
      if (rawLiked) setLikedIds(JSON.parse(rawLiked));
    } catch {
      // Ignore malformed storage values
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist changes to localStorage only after initial load
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
  }, [savedIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify(likedIds));
  }, [likedIds, hydrated]);

  const toggleSaved = (videoId: string) => {
    setSavedIds((prev) =>
      prev.includes(videoId)
        ? prev.filter((id) => id !== videoId)
        : [videoId, ...prev]
    );
  };

  const toggleLiked = (videoId: string) => {
    setLikedIds((prev) =>
      prev.includes(videoId)
        ? prev.filter((id) => id !== videoId)
        : [videoId, ...prev]
    );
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
