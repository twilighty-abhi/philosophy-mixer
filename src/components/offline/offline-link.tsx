"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { findOffline, formatBytes, type OfflineFile, type OfflineLookup } from "./match";

// The offline set changes as downloads finish, without a rebuild, so pages stay
// static and each one fetches the lookups once, in the browser, and marks the
// sources that have a local copy.

let lookup: OfflineLookup | null = null;
let started = false;
const listeners = new Set<() => void>();

function load() {
  if (started) return;
  started = true;
  fetch("/api/offline/lookup", { cache: "no-store" })
    .then((r) => (r.ok ? (r.json() as Promise<OfflineLookup>) : null))
    .then((d) => {
      if (!d) return;
      lookup = d;
      listeners.forEach((l) => l());
    })
    .catch(() => {
      // No local server answer: show no offline links.
    });
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  load();
  return () => listeners.delete(cb);
}

/** The offline lookups, or null until they have loaded. */
export function useOfflineLookup(): OfflineLookup | null {
  return useSyncExternalStore(
    subscribe,
    () => lookup,
    () => null,
  );
}

function DownloadIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}

const pill =
  "inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-emerald-600/40 bg-emerald-600/[0.07] px-2 py-0.5 text-[11px] font-medium text-emerald-800 no-underline hover:border-emerald-600 hover:bg-emerald-600/[0.12] dark:text-emerald-300";

function describe(f: OfflineFile) {
  return `Open the copy saved on this computer (${f.label}, ${formatBytes(f.bytes)}). Works without internet.`;
}

/** An "Offline copy" link next to a source's web link, shown only when a local file exists. */
export function OfflineLink({
  doi,
  url,
  ids,
  className = "",
}: {
  doi?: string | null;
  url?: string | null;
  ids?: (string | null | undefined)[];
  className?: string;
}) {
  const data = useOfflineLookup();
  const file = findOffline(data, { doi, url, ids });
  if (!file) return null;
  return (
    <a href={file.href} target="_blank" rel="noreferrer" title={describe(file)} className={`${pill} ${className}`}>
      <DownloadIcon />
      Offline copy
    </a>
  );
}

/** The local files for a library book or course, as a list of links (audio gets a player). */
export function OfflineFiles({ book, course, heading = "On this computer" }: { book?: string; course?: string; heading?: string }) {
  const data = useOfflineLookup();
  const files = (book ? data?.book[book] : course ? data?.course[course] : undefined) ?? [];
  if (files.length === 0) return null;
  const audio = files.filter((f) => f.label === "Audio");
  // Formats the browser opens itself first; EPUB and the like download to an ebook reader.
  const rank = (f: OfflineFile) => ({ pdf: 0, html: 1, htm: 1, txt: 2, vtt: 2 })[f.ext] ?? 3;
  const other = files.filter((f) => f.label !== "Audio").sort((a, b) => rank(a) - rank(b));
  const needsReader = other.some((f) => ["epub", "mobi", "azw3", "djvu"].includes(f.ext));
  return (
    <section className="mt-5 rounded-xl border border-emerald-600/30 bg-emerald-600/[0.04] p-5 text-sm" aria-label="Offline copies">
      <h2 className="flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-300">
        <DownloadIcon />
        {heading}
        <span className="font-normal text-muted">
          {files.length} {files.length === 1 ? "file" : "files"}, opens without internet
        </span>
      </h2>
      {other.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {other.map((f) => (
            <li key={f.href} className="flex flex-wrap items-baseline gap-x-2">
              <a href={f.href} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">
                {f.title || f.label}
              </a>
              <span className="text-xs text-muted">
                {f.label} · {formatBytes(f.bytes)}
              </span>
            </li>
          ))}
        </ul>
      )}
      {audio.length > 0 && (
        <ul className="mt-3 space-y-3">
          {audio.map((f) => (
            <li key={f.href}>
              <p className="text-xs text-muted">
                {f.title || "Audio"} · {formatBytes(f.bytes)}
              </p>
              <audio controls preload="none" src={f.href} className="mt-1 w-full">
                <a href={f.href}>Download the audio</a>
              </audio>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-xs text-muted">
        {needsReader && "EPUB and MOBI files download and open in an ebook reader (Apple Books on a Mac). "}
        All offline material is listed in the{" "}
        <Link href="/offline" className="underline underline-offset-2">
          Offline library
        </Link>
        .
      </p>
    </section>
  );
}

/** A small marker for book cards and course rows. */
export function OfflineBadge({ book, course }: { book?: string; course?: string }) {
  const data = useOfflineLookup();
  const files = (book ? data?.book[book] : course ? data?.course[course] : undefined) ?? [];
  if (files.length === 0) return null;
  const title = `${files.length} ${files.length === 1 ? "file" : "files"} saved on this computer`;
  if (files.length === 1) {
    return (
      <a href={files[0].href} target="_blank" rel="noreferrer" title={describe(files[0])} className={pill}>
        <DownloadIcon />
        Offline copy
      </a>
    );
  }
  return (
    <Link href={book ? `/library/books/${book}` : `/library/courses/${course}`} title={title} className={pill}>
      <DownloadIcon />
      {files.length} offline files
    </Link>
  );
}
