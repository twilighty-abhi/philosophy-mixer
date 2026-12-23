// Shared by the server (src/lib/offline.ts) and the browser (the offline-link
// components): the shapes of the offline index and the key normalisers, so a
// DOI or URL written one way in a lesson matches the same one written another
// way in a download manifest.

/** A file that is on this machine, as the browser sees it. */
export type OfflineFile = {
  /** /offline-files/... */
  href: string;
  /** "PDF", "EPUB", "Transcript", "Audio" … */
  label: string;
  ext: string;
  bytes: number;
  title?: string;
};

/** Compact lookups for marking source links that have an offline copy. */
export type OfflineLookup = {
  doi: Record<string, OfflineFile>;
  /** Source ids, both bare ("bjork2011") and module-scoped ("00-orientation:bjork2011"). */
  id: Record<string, OfflineFile>;
  url: Record<string, OfflineFile>;
  /** Web addresses of whole books: a link to one of their chapters also matches. */
  prefix: Record<string, OfflineFile>;
  /** Library book slug -> files. */
  book: Record<string, OfflineFile[]>;
  /** Library course slug -> files (transcripts, notes, audio). */
  course: Record<string, OfflineFile[]>;
  generatedAt: string;
};

export type OfflineKind = "paper" | "book" | "web" | "transcript" | "notes" | "audio" | "other";

export const KIND_LABEL: Record<OfflineKind, string> = {
  paper: "Papers",
  book: "Books",
  web: "Reference pages",
  transcript: "Lecture transcripts",
  notes: "Lecture notes and slides",
  audio: "Lecture audio",
  other: "Other files",
};

export type LessonRef = { href: string; label: string };

export type OfflineItem = {
  key: string;
  kind: OfflineKind;
  title: string;
  /** Authors and year, course and lecture, or host. */
  detail: string;
  href: string;
  /** Path inside offline/. */
  file: string;
  ext: string;
  bytes: number;
  modules: string[];
  lessons: LessonRef[];
  /** Where the copy came from (a web address). */
  source?: string;
  licence?: string;
  via?: string;
  doi?: string;
  /** Library page for the book or course this belongs to. */
  libraryHref?: string;
  /** Put in the folder by the owner, not by a download script. */
  addedByYou?: boolean;
};

export type MissingPaper = {
  key: string;
  doi: string | null;
  title: string;
  authors: string;
  year: string;
  modules: string[];
  /** no-open-copy | open-copy-not-fetched | not-checked */
  status: string;
  cited: number;
  href: string | null;
};

export type MissingOther = {
  kind: OfflineKind;
  title: string;
  detail: string;
  reason: string;
  modules: string[];
  href: string | null;
  libraryHref?: string;
};

export type OfflineDoc = { slug: string; title: string; file: string };

export type OfflineIndex = {
  generatedAt: string;
  items: OfflineItem[];
  totals: Record<OfflineKind, { count: number; bytes: number }>;
  missingPapers: MissingPaper[];
  missingPaperCounts: { noOpenCopy: number; notFetched: number; notChecked: number };
  missingOther: MissingOther[];
  /** Library books with no offline copy and no free legal copy listed. */
  booksNotFree: number;
  docs: OfflineDoc[];
  manifests: { name: string; present: boolean; entries: number; error?: string }[];
  modules: { slug: string; number: number; title: string; hue: number }[];
};

export function normDoi(raw: string | null | undefined): string {
  if (!raw) return "";
  return String(raw)
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//, "")
    .replace(/^doi:\s*/, "")
    .trim();
}

/** The DOI in a doi.org link, or "". */
export function doiFromUrl(url: string | null | undefined): string {
  const m = (url ?? "").match(/^https?:\/\/(?:dx\.)?doi\.org\/(10\.[^\s?#]+)/i);
  if (!m) return "";
  try {
    return normDoi(decodeURIComponent(m[1]));
  } catch {
    return normDoi(m[1]);
  }
}

/** Scheme, "www.", fragment and trailing slash do not matter; the query does. */
export function normUrl(raw: string | null | undefined): string {
  const s = (raw ?? "").trim();
  if (!/^https?:\/\//i.test(s)) return "";
  try {
    const u = new URL(s);
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    let p = u.pathname.replace(/\/+$/, "");
    try {
      p = decodeURI(p);
    } catch {
      // keep it encoded
    }
    return `${host}${u.port ? `:${u.port}` : ""}${p}${u.search}`;
  } catch {
    return "";
  }
}

/** Lower case, accents and punctuation removed, for matching titles. */
export function normTitle(raw: string | null | undefined): string {
  return (raw ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/^(the|a|an) /, "")
    .trim();
}

export function formatBytes(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "0 KB";
  if (n < 1024 * 1024) return `${Math.max(1, Math.round(n / 1024))} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(n < 10 * 1024 * 1024 ? 1 : 0)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

/** Find the offline copy for one source, by any identifier it has. */
export function findOffline(
  lookup: OfflineLookup | null,
  q: { doi?: string | null; url?: string | null; ids?: (string | null | undefined)[] },
): OfflineFile | null {
  if (!lookup) return null;
  const doi = normDoi(q.doi) || doiFromUrl(q.url);
  if (doi && lookup.doi[doi]) return lookup.doi[doi];
  for (const id of q.ids ?? []) if (id && lookup.id[id]) return lookup.id[id];
  const u = normUrl(q.url);
  if (!u) return null;
  if (lookup.url[u]) return lookup.url[u];
  // A chapter of a saved book: try the address with path segments removed.
  const parts = u.split("?")[0].split("/");
  for (let n = parts.length; n >= 2; n--) {
    const p = parts.slice(0, n).join("/");
    if (lookup.prefix[p]) return lookup.prefix[p];
  }
  return null;
}
