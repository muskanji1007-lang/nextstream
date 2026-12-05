"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { Clock, NotebookPen, Trash2 } from "lucide-react";
import type { VideoNote } from "@/types/video";

interface VideoNotesProps {
  videoId: string;
  currentTime: number;
  onJumpToTime: (seconds: number) => void;
}

const NOTES_STORAGE_KEY = "nextstream_video_notes";
const NOTES_EVENT = "nextstream-notes-storage";
const EMPTY_NOTES: VideoNote[] = [];

const notesCache = new Map<
  string,
  { raw: string | null; parsed: VideoNote[] }
>();

function formatTimestamp(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function readAllNotesMap(): Record<string, VideoNote[]> {
  if (typeof window === "undefined") return {};
  const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function readNotesForVideo(videoId: string): VideoNote[] {
  if (typeof window === "undefined") return EMPTY_NOTES;
  const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
  const cacheKey = `${videoId}:${raw ?? ""}`;
  const cached = notesCache.get(videoId);
  if (cached && cached.raw === cacheKey) {
    return cached.parsed;
  }

  const allMap = readAllNotesMap();
  const list = Array.isArray(allMap[videoId]) ? allMap[videoId] : EMPTY_NOTES;
  notesCache.set(videoId, { raw: cacheKey, parsed: list });
  return list;
}

function writeNotesForVideo(videoId: string, notes: VideoNote[]) {
  const allMap = readAllNotesMap();
  allMap[videoId] = notes;
  window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(allMap));
  window.dispatchEvent(new Event(NOTES_EVENT));
}

function subscribeNotes(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(NOTES_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(NOTES_EVENT, callback);
  };
}

export function VideoNotes({
  videoId,
  currentTime,
  onJumpToTime,
}: VideoNotesProps) {
  const [draft, setDraft] = useState("");
  const [pinTimestamp, setPinTimestamp] = useState(true);

  const notes = useSyncExternalStore(
    subscribeNotes,
    () => readNotesForVideo(videoId),
    () => EMPTY_NOTES
  );

  const handleSaveNote = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    const newNote: VideoNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: trimmed,
      timestampSeconds: pinTimestamp ? Math.floor(currentTime) : null,
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    };

    writeNotesForVideo(videoId, [newNote, ...notes]);
    setDraft("");
  };

  const handleDeleteNote = (noteId: string) => {
    writeNotesForVideo(
      videoId,
      notes.filter((note) => note.id !== noteId)
    );
  };

  return (
    <div
      id="video-notes-panel"
      className="rounded-xl border border-[#262a34] bg-[#161920] p-4 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <NotebookPen className="h-4 w-4 text-[#d94848]" />
          <h2 className="text-sm font-semibold text-[#f1f2f4]">
            My Lesson Notes
          </h2>
        </div>
        <span className="rounded bg-[#0f1115] px-2 py-0.5 font-mono text-xs text-[#9298a5]">
          {notes.length} {notes.length === 1 ? "note" : "notes"}
        </span>
      </div>

      <form onSubmit={handleSaveNote} className="space-y-3">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={3}
          placeholder="Write key takeaways, code snippets, or questions for this lesson..."
          aria-label="Write a note for this video"
          className="w-full resize-y rounded-lg border border-[#262a34] bg-[#0f1115] p-3 text-sm text-[#f1f2f4] placeholder-[#6e7582] outline-none transition-colors focus:border-[#4b5563]"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-[#9298a5]">
            <input
              type="checkbox"
              checked={pinTimestamp}
              onChange={(e) => setPinTimestamp(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-[#262a34] bg-[#0f1115] accent-[#d94848]"
            />
            <span>Pin current time ({formatTimestamp(currentTime)})</span>
          </label>

          <button
            type="submit"
            disabled={!draft.trim()}
            className="rounded-lg bg-[#d94848] px-4 py-1.5 text-xs font-semibold text-[#f1f2f4] transition-colors hover:bg-[#c53b3b] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Save Note
          </button>
        </div>
      </form>

      {notes.length > 0 ? (
        <ul className="mt-4 space-y-2.5 border-t border-[#262a34] pt-4">
          {notes.map((note) => (
            <li
              key={note.id}
              className="flex items-start justify-between gap-3 rounded-lg border border-[#262a34] bg-[#0f1115]/80 p-3"
            >
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-center gap-2">
                  {typeof note.timestampSeconds === "number" && (
                    <button
                      type="button"
                      onClick={() => onJumpToTime(note.timestampSeconds!)}
                      className="inline-flex items-center gap-1 rounded bg-[#1d212a] px-2 py-0.5 font-mono text-xs font-medium text-[#d94848] transition-colors hover:bg-[#262b36]"
                    >
                      <Clock className="h-3 w-3" />
                      {formatTimestamp(note.timestampSeconds)}
                    </button>
                  )}
                  <span className="text-[11px] text-[#6e7582]">
                    {note.createdAt}
                  </span>
                </div>
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#f1f2f4]">
                  {note.text}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleDeleteNote(note.id)}
                aria-label="Delete note"
                className="rounded p-1.5 text-[#6e7582] transition-colors hover:bg-[#1d212a] hover:text-[#d94848]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 border-t border-[#262a34] pt-3 text-xs text-[#6e7582]">
          No notes saved for this video yet. Your notes stay saved in your browser.
        </p>
      )}
    </div>
  );
}
