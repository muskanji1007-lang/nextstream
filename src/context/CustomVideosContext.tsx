"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Video } from "@/types/video";

interface CustomVideosContextValue {
  customVideos: Video[];
  addCustomVideo: (video: Video) => void;
  removeCustomVideo: (videoId: string) => void;
  getCustomVideoById: (videoId: string) => Video | undefined;
}

const CustomVideosContext = createContext<
  CustomVideosContextValue | undefined
>(undefined);

const CUSTOM_STORAGE_KEY = "nextstream_custom_videos";
const CUSTOM_EVENT = "nextstream-custom-videos";
const EMPTY_VIDEOS: Video[] = [];

let cachedRaw: string | null = null;
let cachedParsed: Video[] = EMPTY_VIDEOS;

function readCustomVideos(): Video[] {
  if (typeof window === "undefined") return EMPTY_VIDEOS;

  const raw = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
  if (raw === cachedRaw) {
    return cachedParsed;
  }

  let parsed: Video[] = EMPTY_VIDEOS;
  if (raw) {
    try {
      const value = JSON.parse(raw);
      if (Array.isArray(value)) {
        parsed = value.filter(
          (item): item is Video =>
            Boolean(item) &&
            typeof item.id === "string" &&
            typeof item.title === "string"
        );
      }
    } catch {
      parsed = EMPTY_VIDEOS;
    }
  }

  cachedRaw = raw;
  cachedParsed = parsed;
  return parsed;
}

function writeCustomVideos(videos: Video[]) {
  window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(videos));
  window.dispatchEvent(new Event(CUSTOM_EVENT));
}

function subscribeCustomVideos(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CUSTOM_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CUSTOM_EVENT, callback);
  };
}

export function CustomVideosProvider({ children }: { children: ReactNode }) {
  const customVideos = useSyncExternalStore(
    subscribeCustomVideos,
    readCustomVideos,
    () => EMPTY_VIDEOS
  );

  const addCustomVideo = (video: Video) => {
    const current = readCustomVideos();
    const filtered = current.filter((item) => item.id !== video.id);
    writeCustomVideos([video, ...filtered]);
  };

  const removeCustomVideo = (videoId: string) => {
    const current = readCustomVideos();
    writeCustomVideos(current.filter((item) => item.id !== videoId));
  };

  const getCustomVideoById = (videoId: string) =>
    customVideos.find((item) => item.id === videoId);

  return (
    <CustomVideosContext.Provider
      value={{
        customVideos,
        addCustomVideo,
        removeCustomVideo,
        getCustomVideoById,
      }}
    >
      {children}
    </CustomVideosContext.Provider>
  );
}

export function useCustomVideos() {
  const context = useContext(CustomVideosContext);
  if (!context) {
    throw new Error(
      "useCustomVideos must be used inside CustomVideosProvider"
    );
  }
  return context;
}
