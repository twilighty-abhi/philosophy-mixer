"use client";

import { useEffect, useRef, useState } from "react";

export type Track = { href: string; title: string; detail: string };

const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];
const POSITION_KEY = (href: string) => `offline-audio:${href}`;

function readPosition(href: string): number {
  try {
    const v = Number(window.localStorage.getItem(POSITION_KEY(href)));
    return Number.isFinite(v) && v > 0 ? v : 0;
  } catch {
    return 0;
  }
}

function savePosition(href: string, seconds: number, duration: number) {
  try {
    // Near the end counts as finished: start from the top next time.
    if (duration && seconds > duration - 15) window.localStorage.removeItem(POSITION_KEY(href));
    else window.localStorage.setItem(POSITION_KEY(href), String(Math.floor(seconds)));
  } catch {
    // storage full or disabled
  }
}

function clock(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
}

/** A player pinned to the bottom of the page for lecture audio, which remembers where you stopped. */
export function AudioPlayer({ track, onClose }: { track: Track | null; onClose: () => void }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [rate, setRate] = useState(1);
  const [resumedAt, setResumedAt] = useState<number | null>(null);
  const lastSave = useRef(0);

  useEffect(() => {
    if (ref.current) ref.current.playbackRate = rate;
  }, [rate, track]);

  // Save the position when the track changes or the page closes.
  useEffect(() => {
    const el = ref.current;
    if (!track || !el) return;
    const save = () => savePosition(track.href, el.currentTime, el.duration);
    window.addEventListener("pagehide", save);
    return () => {
      save();
      window.removeEventListener("pagehide", save);
    };
  }, [track]);

  if (!track) return null;

  return (
    <div
      role="region"
      aria-label="Lecture audio player"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/95 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur print:hidden"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3 px-5 py-3">
        <div className="min-w-0 flex-1 basis-56">
          <p className="truncate text-sm font-medium">{track.title}</p>
          <p className="truncate text-xs text-muted">
            {track.detail}
            {resumedAt ? ` · resumed at ${clock(resumedAt)}` : ""}
          </p>
        </div>
        <audio
          key={track.href}
          ref={ref}
          src={track.href}
          controls
          autoPlay
          preload="metadata"
          className="h-10 min-w-64 flex-[2]"
          onLoadedMetadata={(e) => {
            const at = readPosition(track.href);
            const el = e.currentTarget;
            el.playbackRate = rate;
            if (at > 0 && (!el.duration || at < el.duration - 15)) {
              el.currentTime = at;
              setResumedAt(at);
            } else setResumedAt(null);
          }}
          onTimeUpdate={(e) => {
            const now = Date.now();
            if (now - lastSave.current < 5000) return;
            lastSave.current = now;
            savePosition(track.href, e.currentTarget.currentTime, e.currentTarget.duration);
          }}
          onPause={(e) => savePosition(track.href, e.currentTarget.currentTime, e.currentTarget.duration)}
          onEnded={() => savePosition(track.href, Infinity, 1)}
        >
          <a href={track.href}>Download the audio</a>
        </audio>
        <label className="flex items-center gap-1.5 text-xs text-muted">
          Speed
          <select
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="rounded-md border border-line bg-card px-1.5 py-1 text-xs text-foreground"
          >
            {RATES.map((r) => (
              <option key={r} value={r}>
                {r}×
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={onClose} className="rounded-md border border-line px-3 py-1.5 text-sm hover:border-foreground/40">
          Close
        </button>
      </div>
    </div>
  );
}
