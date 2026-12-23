// The offline library: what is saved under offline/ on this machine, read from
// the download manifests and logs plus a scan of the folders. The downloads
// finish at different times and the owner can drop files in by hand, so this is
// read from disk on every request (through /api/offline and /api/offline/lookup)
// and never baked into a build. Every manifest is optional and may be partial.
import fs from "node:fs";
import path from "node:path";
import { MODULES, getAllLessons } from "@/lib/content";
import { getBooks, getCourses, getSources, type Book, type Course, type LibrarySource } from "@/lib/library";
import {
  normDoi,
  normTitle,
  normUrl,
  type LessonRef,
  type MissingOther,
  type MissingPaper,
  type OfflineDoc,
  type OfflineFile,
  type OfflineIndex,
  type OfflineItem,
  type OfflineKind,
  type OfflineLookup,
} from "@/components/offline/match";

export const OFFLINE_ROOT = path.join(process.cwd(), "offline");
// The `turbopackIgnore` comments on file-system calls below keep the build's
// file tracer from walking the downloads (tens of thousands of files): they
// are runtime data read on each request, not part of the app.

// ---------------------------------------------------------------------------
// Files and paths
// ---------------------------------------------------------------------------

export const CONTENT_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  epub: "application/epub+zip",
  mobi: "application/x-mobipocket-ebook",
  azw3: "application/vnd.amazon.ebook",
  djvu: "image/vnd.djvu",
  html: "text/html; charset=utf-8",
  htm: "text/html; charset=utf-8",
  mhtml: "multipart/related",
  txt: "text/plain; charset=utf-8",
  md: "text/plain; charset=utf-8",
  json: "application/json; charset=utf-8",
  jsonl: "text/plain; charset=utf-8",
  csv: "text/csv; charset=utf-8",
  vtt: "text/vtt; charset=utf-8",
  srt: "text/plain; charset=utf-8",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  aac: "audio/aac",
  ogg: "audio/ogg",
  oga: "audio/ogg",
  opus: "audio/ogg",
  wav: "audio/wav",
  flac: "audio/flac",
  mp4: "video/mp4",
  webm: "video/webm",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  svg: "image/svg+xml",
  webp: "image/webp",
};

const AUDIO_EXT = new Set(["mp3", "m4a", "aac", "ogg", "oga", "opus", "wav", "flac"]);
const BOOK_EXT = new Set(["pdf", "epub", "mobi", "azw3", "djvu", "html", "htm", "txt"]);
/** Files that are bookkeeping, not resources. */
const SKIP_FILE = /^(manifest\.json|urls\.json|.*\.jsonl|.*\.log|.*\.md|\..*|.*\.part|.*\.tmp|.*\.crdownload)$/i;

export function extOf(file: string): string {
  return path.extname(file).slice(1).toLowerCase();
}

/** True when the segments name a folder inside offline/ that has an index.html (a saved website). */
export function isOfflineSiteDir(segments: string[]): boolean {
  return safeOfflinePath([...segments, "index.html"]) !== null;
}

/** A file inside offline/, or null if it does not exist or the path would leave the folder. */
export function safeOfflinePath(segments: string[]): string | null {
  if (segments.length === 0) return null;
  for (const s of segments) {
    if (!s || s === "." || s === ".." || s.includes("\0") || s.includes("/") || s.includes("\\")) return null;
  }
  const full = path.resolve(/* turbopackIgnore: true */ OFFLINE_ROOT, ...segments);
  if (!full.startsWith(OFFLINE_ROOT + path.sep)) return null;
  try {
    // Follow symlinks and check again, so a link cannot point outside the folder.
    const real = fs.realpathSync(/* turbopackIgnore: true */ full);
    const root = fs.realpathSync(/* turbopackIgnore: true */ OFFLINE_ROOT);
    if (!real.startsWith(root + path.sep)) return null;
    return fs.statSync(/* turbopackIgnore: true */ real).isFile() ? real : null;
  } catch {
    return null;
  }
}

function hrefFor(rel: string): string {
  return `/offline-files/${rel.split("/").map(encodeURIComponent).join("/")}`;
}

function sizeOf(full: string): number {
  try {
    return fs.statSync(/* turbopackIgnore: true */ full).size;
  } catch {
    return 0;
  }
}

/** Resolve a file named in a manifest to a path relative to offline/, if it exists there. */
function resolveFile(dir: string, value: unknown): string | null {
  const v = typeof value === "string" ? value.trim() : "";
  if (!v || /^https?:/i.test(v)) return null;
  const candidates = path.isAbsolute(v)
    ? [v]
    : [path.join(/* turbopackIgnore: true */ dir, v), path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, v), path.join(/* turbopackIgnore: true */ process.cwd(), v), path.join(/* turbopackIgnore: true */ dir, path.basename(v))];
  for (const c of candidates) {
    const full = path.resolve(c);
    if (!full.startsWith(OFFLINE_ROOT + path.sep)) continue;
    try {
      if (fs.statSync(/* turbopackIgnore: true */ full).isFile() && fs.statSync(/* turbopackIgnore: true */ full).size > 0) return path.relative(OFFLINE_ROOT, full).split(path.sep).join("/");
    } catch {
      // not there (yet)
    }
  }
  return null;
}

const LECTURE_EXT = new Set(["pdf", "txt", "vtt", "srt", "html", "htm", ...AUDIO_EXT]);

function dirSize(dir: string): number {
  let total = 0;
  const walk = (d: string) => {
    let names: fs.Dirent[];
    try {
      names = fs.readdirSync(/* turbopackIgnore: true */ d, { withFileTypes: true });
    } catch {
      return;
    }
    for (const n of names) {
      const full = path.join(d, n.name);
      if (n.isDirectory()) walk(full);
      else if (n.isFile()) total += sizeOf(full);
    }
  };
  walk(dir);
  return total;
}

function listFiles(dir: string, depth = 2): string[] {
  const out: string[] = [];
  const walk = (d: string, left: number) => {
    let names: fs.Dirent[];
    try {
      names = fs.readdirSync(/* turbopackIgnore: true */ d, { withFileTypes: true });
    } catch {
      return;
    }
    for (const n of names) {
      if (n.name.startsWith(".")) continue;
      const full = path.join(d, n.name);
      if (n.isDirectory()) {
        if (left > 0) walk(full, left - 1);
      } else if (n.isFile()) {
        out.push(path.relative(OFFLINE_ROOT, full).split(path.sep).join("/"));
      }
    }
  };
  walk(dir, depth);
  return out.sort();
}

// ---------------------------------------------------------------------------
// Tolerant manifest reading
// ---------------------------------------------------------------------------

type Raw = Record<string, unknown>;
type ManifestStat = OfflineIndex["manifests"][number];

function readJson(file: string, stats: ManifestStat[], name: string): unknown {
  let text: string;
  try {
    text = fs.readFileSync(/* turbopackIgnore: true */ file, "utf8");
  } catch {
    stats.push({ name, present: false, entries: 0 });
    return null;
  }
  try {
    return JSON.parse(text);
  } catch (e) {
    // A manifest being rewritten at this moment: report it and carry on.
    stats.push({ name, present: true, entries: 0, error: (e as Error).message });
    return undefined;
  }
}

const NEST = ["lectures", "files", "items", "entries", "parts", "episodes", "chapters", "downloads"];

/** The list of entries in a manifest, whatever its top-level shape; nested lists inherit their parent's fields. */
function entriesOf(json: unknown): Raw[] {
  let arr: unknown[] = [];
  if (Array.isArray(json)) arr = json;
  else if (json && typeof json === "object") {
    const obj = json as Raw;
    const key = Object.keys(obj).find((k) => Array.isArray(obj[k]) && (obj[k] as unknown[]).some((x) => x && typeof x === "object"));
    if (key) arr = obj[key] as unknown[];
    else if (Object.values(obj).every((v) => v && typeof v === "object" && !Array.isArray(v))) arr = Object.values(obj);
  }
  const out: Raw[] = [];
  for (const e of arr) {
    if (!e || typeof e !== "object" || Array.isArray(e)) continue;
    const raw = e as Raw;
    const nestKey = NEST.find((k) => Array.isArray(raw[k]) && (raw[k] as unknown[]).some((x) => x && typeof x === "object"));
    if (nestKey) {
      const parent: Raw = {};
      for (const [k, v] of Object.entries(raw)) if (k !== nestKey && (typeof v !== "object" || v === null)) parent[k] = v;
      if (parent.title && !parent.course) parent.course = parent.title;
      for (const child of raw[nestKey] as unknown[]) {
        if (child && typeof child === "object") out.push({ ...parent, title: undefined, ...(child as Raw) });
      }
    } else out.push(raw);
  }
  return out;
}

function pick(raw: Raw, names: string[]): string {
  for (const n of names) {
    const v = raw[n];
    if (typeof v === "string" && v.trim()) return v.trim();
    if (typeof v === "number") return String(v);
    if (Array.isArray(v) && v.length && v.every((x) => typeof x === "string")) return v.join(", ");
  }
  return "";
}

function pickRaw(raw: Raw, names: string[]): unknown {
  for (const n of names) if (raw[n] !== undefined && raw[n] !== null && raw[n] !== "") return raw[n];
  return undefined;
}

const FILE_KEYS = ["file", "path", "local", "local_path", "localPath", "saved_as", "savedAs", "filename", "file_name", "fileName", "pdf", "output", "dest"];
const URL_KEYS = ["url", "source_url", "sourceUrl", "source", "from", "link", "href", "page"];
const CITE_KEYS = [
  "cited_by", "citedBy", "cites", "cited_in", "citedIn", "lessons", "used_by", "usedBy", "lesson", "modules", "module",
  "cited_by_lessons", "cited_by_module_sources", "cited_by_library_books",
];
/** Every "cited by" field of an entry together, so modules and lessons are collected from all of them. */
function allCites(raw: Raw): unknown[] {
  return CITE_KEYS.map((k) => raw[k]).filter((v) => v !== undefined && v !== null);
}
const LICENCE_KEYS = ["licence", "license", "rights", "licence_or_basis", "license_or_basis", "terms_basis", "terms"];
const REASON_KEYS = ["reason", "why", "not_saved", "notSaved", "error", "note", "status"];

// ---------------------------------------------------------------------------
// The library side, read once per server process
// ---------------------------------------------------------------------------

type LibData = {
  sources: LibrarySource[];
  byDoi: Map<string, LibrarySource>;
  byModuleId: Map<string, LibrarySource>;
  byDoiFile: Map<string, LibrarySource>;
  books: Book[];
  courses: Course[];
  lessonTitle: Map<string, { title: string; label: string }>;
};

let libCache: LibData | null = null;

function lib(): LibData {
  if (libCache) return libCache;
  const { sources } = getSources();
  const byDoi = new Map<string, LibrarySource>();
  const byModuleId = new Map<string, LibrarySource>();
  const byDoiFile = new Map<string, LibrarySource>();
  for (const s of sources) {
    if (s.doi) {
      byDoi.set(s.doi, s);
      // The paper downloader names files after the DOI with unsafe characters replaced.
      byDoiFile.set(s.doi.replace(/[^a-z0-9._-]+/gi, "_").slice(0, 120).toLowerCase(), s);
    }
    for (const m of s.modules) byModuleId.set(`${m}:${s.id}`, s);
    if (!byModuleId.has(`*:${s.id}`)) byModuleId.set(`*:${s.id}`, s);
  }
  const lessonTitle = new Map<string, { title: string; label: string }>();
  const num = new Map(MODULES.map((m) => [m.slug, m.number]));
  for (const l of getAllLessons()) {
    lessonTitle.set(`${l.moduleSlug}/${l.id}`, { title: l.title, label: `M${num.get(l.moduleSlug)} w${l.week}-l${l.lesson}` });
  }
  libCache = { sources, byDoi, byModuleId, byDoiFile, books: getBooks(), courses: getCourses(), lessonTitle };
  return libCache;
}

const MODULE_SLUGS = MODULES.map((m) => m.slug);

/** Modules and lessons named in a "cited by" field: "module:03-cognition", "lesson:03-cognition/w1-l2-x", "/modules/…" … */
function citesOf(value: unknown): { modules: Set<string>; lessons: LessonRef[] } {
  const modules = new Set<string>();
  const lessons: LessonRef[] = [];
  const seen = new Set<string>();
  const L = lib();
  const visit = (v: unknown) => {
    if (typeof v === "string") {
      for (const m of v.matchAll(/(\d{2}-[a-z][a-z-]*[a-z])(?:[/:]([a-z0-9][a-z0-9-]*))?/gi)) {
        const slug = m[1].toLowerCase();
        if (!MODULE_SLUGS.includes(slug)) continue;
        modules.add(slug);
        const id = m[2]?.toLowerCase();
        const k = id ? `${slug}/${id}` : "";
        const t = k ? L.lessonTitle.get(k) : undefined;
        if (t && !seen.has(k)) {
          seen.add(k);
          lessons.push({ href: `/modules/${k}`, label: `${t.label} ${t.title}` });
        }
      }
    } else if (Array.isArray(v)) v.forEach(visit);
    else if (v && typeof v === "object") {
      const o = v as Raw;
      const mod = pick(o, ["module", "moduleSlug", "module_slug"]);
      const les = pick(o, ["lesson", "lessonId", "lesson_id", "id"]);
      if (mod) visit(les ? `${mod}/${les}` : mod);
      for (const k of ["href", "path", "key"]) if (typeof o[k] === "string") visit(o[k]);
    }
  };
  visit(value);
  return { modules, lessons };
}

function lessonRefsFor(s: LibrarySource | undefined): LessonRef[] {
  return (s?.lessons ?? []).map((l) => ({ href: l.href, label: `${l.label} ${l.title}` }));
}

function sourceDetail(s: { authors?: unknown; year?: unknown; venue?: unknown }): string {
  const a = typeof s.authors === "string" ? s.authors : Array.isArray(s.authors) ? s.authors.join(", ") : "";
  const y = s.year === null || s.year === undefined || s.year === "null" ? "" : String(s.year);
  const v = typeof s.venue === "string" ? s.venue : "";
  return [a, y && `(${y})`, v].filter(Boolean).join(" ");
}

function matchBook(raw: Raw, fileBase: string): Book | undefined {
  const { books } = lib();
  for (const ref of [raw.cited_by_library_books, raw.library_books, raw.library_book].flat()) {
    const m = typeof ref === "string" ? ref.match(/books\/([a-z0-9][a-z0-9.-]*?)\.md/i) : null;
    const b = m ? books.find((x) => x.slug === m[1]) : undefined;
    if (b) return b;
  }
  const slug = pick(raw, ["slug", "book", "library_slug", "librarySlug", "book_slug", "bookSlug", "id"]).replace(/\.md$/, "");
  if (slug) {
    const b = books.find((x) => x.slug === slug);
    if (b) return b;
  }
  if (fileBase) {
    const b = books.find((x) => x.slug === fileBase);
    if (b) return b;
  }
  const t = normTitle(pick(raw, ["title", "book_title", "name"]) || fileBase.replace(/[-_]+/g, " "));
  if (!t) return undefined;
  return (
    books.find((x) => normTitle(x.title) === t) ??
    books.find((x) => {
      const bt = normTitle(x.title).split(" ").slice(0, 4).join(" ");
      return bt.length >= 8 && (t.startsWith(bt) || t.includes(` ${bt}`) || normTitle(x.slug.replace(/-/g, " ")).includes(t));
    })
  );
}

function matchCourse(raw: Raw): Course | undefined {
  const { courses } = lib();
  for (const key of ["course_slug", "courseSlug", "slug", "library_slug", "librarySlug", "course_id", "courseId", "course"]) {
    const slug = pick(raw, [key]).replace(/\.md$/, "").toLowerCase();
    if (!slug || !/^[a-z0-9][a-z0-9.-]*$/.test(slug)) continue;
    const c = courses.find((x) => x.slug === slug) ?? courses.find((x) => x.slug.startsWith(`${slug}-`));
    if (c) return c;
  }
  const name = normTitle(pick(raw, ["course_name", "courseName", "course", "course_title", "courseTitle", "series", "podcast"]));
  if (name) {
    const c =
      courses.find((x) => normTitle(x.title) === name) ??
      courses.find((x) => {
        const ct = normTitle(x.title);
        return ct.length >= 6 && (ct.includes(name) || name.includes(ct));
      });
    if (c) return c;
  }
  const u = normUrl(pick(raw, ["course_url", "courseUrl", ...URL_KEYS]));
  if (u) return courses.find((x) => x.url && normUrl(x.url) && u.startsWith(normUrl(x.url)));
  return undefined;
}

/** Source ids named as "library/modules/<module>/sources-a.json (<id>)", so the Library's row for that source links the copy. */
function sourceIdsOf(raw: Raw): string[] {
  const out: string[] = [];
  for (const ref of [raw.cited_by_module_sources, raw.module_sources, raw.sources].flat()) {
    if (typeof ref !== "string") continue;
    const m = ref.match(/modules\/(\d{2}-[a-z-]+)\/[^(]*\(([^)]+)\)/i);
    if (m) for (const id of m[2].split(/[,;]\s*/)) if (id.trim()) out.push(`${m[1]}:${id.trim()}`);
  }
  return out;
}

/** A manifest's reason or status, in words for the page. */
function reasonText(raw: string, fallback: string): string {
  const r = raw.trim();
  if (!r || /^(pending|queued|todo|waiting|in[- ]progress|running)$/i.test(r)) return r ? "Waiting to be saved" : fallback;
  return r.charAt(0).toUpperCase() + r.slice(1);
}

function lectureKind(rawKind: string, ext: string): OfflineKind {
  const k = rawKind.toLowerCase();
  if (/^site|website/.test(k)) return "notes";
  if (/audio|mp3|podcast|sound/.test(k) || AUDIO_EXT.has(ext)) return "audio";
  if (/transcript|caption|subtitle|vtt|srt/.test(k) || ext === "vtt" || ext === "srt") return "transcript";
  if (/note|slide|handout|reading|syllabus|lecture|pdf/.test(k) || ext === "pdf") return "notes";
  if (ext === "txt" || ext === "html") return "transcript";
  return "other";
}

function fileLabel(kind: OfflineKind, ext: string): string {
  if (kind === "audio") return "Audio";
  if (kind === "transcript") return "Transcript";
  if (kind === "web") return ext === "pdf" ? "Saved page (PDF)" : "Saved page";
  return ext.toUpperCase() || "File";
}

// ---------------------------------------------------------------------------
// Building the index
// ---------------------------------------------------------------------------

type PaperLog = {
  key?: string;
  id?: string;
  doi?: string | null;
  title?: string | null;
  authors?: string | null;
  year?: string | number | null;
  status?: string;
  file?: string;
  from?: string;
  via?: string;
  licence?: string | null;
  bytes?: number;
  modules?: string[];
};

function readPaperLog(stats: ManifestStat[]): Map<string, PaperLog> {
  const file = path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, "papers-log.jsonl");
  const map = new Map<string, PaperLog>();
  let text = "";
  try {
    text = fs.readFileSync(/* turbopackIgnore: true */ file, "utf8");
  } catch {
    stats.push({ name: "papers-log.jsonl", present: false, entries: 0 });
    return map;
  }
  let n = 0;
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    try {
      const r = JSON.parse(line) as PaperLog;
      if (!r.key) continue;
      n++;
      // Later lines win (a retry appends a new result), except that a saved copy still on disk is never downgraded.
      const prev = map.get(r.key);
      if (prev?.status === "saved" && r.status !== "saved" && prev.file && fs.existsSync(/* turbopackIgnore: true */ path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, "papers", prev.file))) continue;
      map.set(r.key, r);
    } catch {
      // A line being written right now.
    }
  }
  stats.push({ name: "papers-log.jsonl", present: true, entries: n });
  return map;
}

export function buildOfflineIndex(): OfflineIndex {
  const L = lib();
  const stats: ManifestStat[] = [];
  const items: OfflineItem[] = [];
  const claimed = new Set<string>();
  const missingOther: MissingOther[] = [];
  const add = (item: OfflineItem) => {
    if (claimed.has(item.file)) return;
    claimed.add(item.file);
    items.push(item);
  };

  // ---- papers ----
  const log = readPaperLog(stats);
  const paperHasCopy = new Set<string>();
  for (const r of log.values()) {
    if (r.status !== "saved" || !r.file) continue;
    const rel = resolveFile(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, "papers"), r.file);
    if (!rel) continue;
    const doi = normDoi(r.doi);
    const src = (doi && L.byDoi.get(doi)) || L.byModuleId.get(`${r.modules?.[0] ?? "*"}:${r.id}`) || L.byModuleId.get(`*:${r.id}`);
    paperHasCopy.add(r.key!);
    if (src) paperHasCopy.add(src.key);
    add({
      key: `paper:${r.key}`,
      kind: "paper",
      title: r.title || src?.title || r.id || r.file,
      detail: sourceDetail(src ?? r),
      href: hrefFor(rel),
      file: rel,
      ext: extOf(rel),
      bytes: sizeOf(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, rel)),
      modules: [...new Set([...(r.modules ?? []), ...(src?.modules ?? [])])].filter((m) => MODULE_SLUGS.includes(m)).sort(),
      lessons: lessonRefsFor(src),
      source: r.from,
      licence: r.licence ?? undefined,
      via: r.via,
      doi: doi || undefined,
      _ids: [r.id, ...(r.modules ?? []).map((m) => `${m}:${r.id}`)],
    } as OfflineItem & { _ids: (string | undefined)[] });
  }
  // Papers the owner put in offline/papers/ by hand (or ones the log does not list yet).
  const paperLogPresent = stats.some((m) => m.name === "papers-log.jsonl" && m.present);
  for (const rel of listFiles(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, "papers"), 1)) {
    if (claimed.has(rel) || SKIP_FILE.test(path.basename(rel))) continue;
    const base = path.basename(rel, path.extname(rel));
    const src = L.byDoiFile.get(base.toLowerCase()) ?? L.byModuleId.get(`*:${base}`);
    if (src) paperHasCopy.add(src.key);
    add({
      key: `paper:file:${rel}`,
      kind: "paper",
      title: src?.title ?? base.replace(/[_-]+/g, " "),
      detail: src ? sourceDetail(src) : "",
      href: hrefFor(rel),
      file: rel,
      ext: extOf(rel),
      bytes: sizeOf(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, rel)),
      modules: src?.modules ?? [],
      lessons: lessonRefsFor(src),
      doi: src?.doi || undefined,
      addedByYou: paperLogPresent,
      _ids: src ? [src.id, ...src.modules.map((m) => `${m}:${src.id}`)] : [],
    } as OfflineItem & { _ids: string[] });
  }

  // ---- books ----
  const booksDir = path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, "books");
  const bookJson = readJson(path.join(booksDir, "manifest.json"), stats, "books/manifest.json");
  const bookEntries = entriesOf(bookJson);
  if (bookJson) stats.push({ name: "books/manifest.json", present: true, entries: bookEntries.length });
  const booksWithCopy = new Set<string>();
  for (const raw of bookEntries) {
    const rel = resolveFile(booksDir, pickRaw(raw, FILE_KEYS));
    const fileBase = rel ? path.basename(rel, path.extname(rel)) : "";
    const book = matchBook(raw, fileBase);
    const cites = citesOf(allCites(raw));
    const title = pick(raw, ["title", "book_title", "name"]) || book?.title || fileBase;
    const author = pick(raw, ["author", "authors", "by"]) || book?.author || "";
    const modules = [...new Set([...cites.modules, ...(book?.modules ?? [])])].sort();
    const source = pick(raw, URL_KEYS);
    if (!rel) {
      missingOther.push({
        kind: "book",
        title: title || "Untitled book",
        detail: author,
        reason: reasonText(pick(raw, REASON_KEYS), "Not downloaded yet"),
        modules,
        href: /^https?:/.test(source) ? source : null,
        libraryHref: book ? `/library/books/${book.slug}` : undefined,
      });
      continue;
    }
    if (book) booksWithCopy.add(book.slug);
    const year = pick(raw, ["year"]) || book?.year || "";
    add({
      key: `book:${rel}`,
      kind: "book",
      title,
      detail: [author, year && `(${year})`].filter(Boolean).join(" "),
      href: hrefFor(rel),
      file: rel,
      ext: extOf(rel),
      bytes: sizeOf(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, rel)),
      modules,
      lessons: cites.lessons,
      source: source || undefined,
      licence: pick(raw, LICENCE_KEYS) || undefined,
      libraryHref: book ? `/library/books/${book.slug}` : undefined,
      _book: book?.slug,
      _ids: sourceIdsOf(raw),
    } as OfflineItem & { _book?: string; _ids: string[] });
  }
  const bookManifestPresent = Boolean(bookJson);
  for (const rel of listFiles(booksDir, 2)) {
    if (claimed.has(rel) || SKIP_FILE.test(path.basename(rel)) || !BOOK_EXT.has(extOf(rel))) continue;
    const base = path.basename(rel, path.extname(rel));
    const book = matchBook({}, base);
    // A textbook the library lists under courses (OpenStax, Noba), saved by the owner under its course slug.
    const course = book ? undefined : L.courses.find((c) => c.slug === base);
    if (book) booksWithCopy.add(book.slug);
    add({
      key: `book:${rel}`,
      kind: "book",
      title: book?.title ?? course?.title ?? base.replace(/[_-]+/g, " "),
      detail: book
        ? [book.author, book.year && `(${book.year})`].filter(Boolean).join(" ")
        : (course?.institution ?? ""),
      href: hrefFor(rel),
      file: rel,
      ext: extOf(rel),
      bytes: sizeOf(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, rel)),
      modules: book?.modules ?? course?.modules ?? [],
      lessons: [],
      source: course?.url ?? undefined,
      libraryHref: book ? `/library/books/${book.slug}` : course ? `/library/courses/${course.slug}` : undefined,
      addedByYou: bookManifestPresent,
      _book: book?.slug,
      _course: course?.slug,
    } as OfflineItem & { _book?: string; _course?: string });
  }

  // ---- reference web pages ----
  const webDir = path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, "web");
  const webJson = readJson(path.join(webDir, "manifest.json"), stats, "web/manifest.json");
  const webEntries = entriesOf(webJson);
  if (webJson) stats.push({ name: "web/manifest.json", present: true, entries: webEntries.length });
  for (const raw of webEntries) {
    const url = pick(raw, ["url", "source_url", "sourceUrl", "href", "link"]);
    const rel = resolveFile(webDir, pickRaw(raw, FILE_KEYS));
    const cites = citesOf(allCites(raw));
    let host = pick(raw, ["host", "site"]);
    if (!host && url) {
      try {
        host = new URL(url).hostname.replace(/^www\./, "");
      } catch {
        // leave empty
      }
    }
    const title = pick(raw, ["title", "name"]) || url;
    if (!rel) {
      missingOther.push({
        kind: "web",
        title,
        detail: host,
        reason: reasonText(pick(raw, REASON_KEYS), "Not saved"),
        modules: [...cites.modules].sort(),
        href: /^https?:/.test(url) ? url : null,
      });
      continue;
    }
    add({
      key: `web:${rel}`,
      kind: "web",
      title,
      detail: host,
      href: hrefFor(rel),
      file: rel,
      ext: extOf(rel),
      bytes: sizeOf(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, rel)),
      modules: [...cites.modules].sort(),
      lessons: cites.lessons,
      source: url || undefined,
      licence: pick(raw, LICENCE_KEYS) || undefined,
    });
  }

  // ---- lectures: transcripts, notes, audio ----
  const lecDir = path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, "lectures");
  const lecJson = readJson(path.join(lecDir, "manifest.json"), stats, "lectures/manifest.json");
  const lecEntries = entriesOf(lecJson);
  if (lecJson) stats.push({ name: "lectures/manifest.json", present: true, entries: lecEntries.length });
  for (const raw of lecEntries) {
    const rel = resolveFile(lecDir, pickRaw(raw, FILE_KEYS));
    const course = matchCourse(raw);
    const cites = citesOf(allCites(raw));
    const courseName = pick(raw, ["course_name", "courseName", "course_title", "courseTitle", "series", "podcast"]) || course?.title || pick(raw, ["course"]);
    const rawKind = pick(raw, ["kind", "type", "format"]);
    const isSite = /^site|website/i.test(rawKind);
    const number = pick(raw, ["lecture_number", "lectureNumber", "number", "n"]);
    let lecture = pick(raw, ["lecture", "lecture_title", "lectureTitle", "title", "episode", "name"]);
    if (isSite) lecture = "The course website, saved";
    else if (number && lecture && !/lecture\s*\d/i.test(lecture)) lecture = `Lecture ${number}: ${lecture}`;
    const ext = rel ? extOf(rel) : "";
    const kind = lectureKind(rawKind, ext);
    const modules = [...new Set([...cites.modules, ...(course?.modules ?? [])])].sort();
    const source = pick(raw, URL_KEYS);
    if (!rel) {
      missingOther.push({
        kind: kind === "other" ? "transcript" : kind,
        title: lecture || courseName || "Lecture",
        detail: lecture ? courseName : "",
        reason: reasonText(pick(raw, REASON_KEYS), "Not downloaded"),
        modules,
        href: /^https?:/.test(source) ? source : null,
        libraryHref: course ? `/library/courses/${course.slug}` : undefined,
      });
      continue;
    }
    add({
      key: `lecture:${rel}`,
      kind,
      title: lecture || courseName || path.basename(rel),
      detail: [lecture ? courseName : "", isSite ? "every page, handout and transcript the course offers; opens without scripts" : pick(raw, ["resource_type", "resourceType"])]
        .filter(Boolean)
        .join(" · "),
      href: hrefFor(rel),
      file: rel,
      ext,
      // A saved website is the whole folder, not just its front page.
      bytes: isSite ? Number(raw.size ?? raw.size_bytes) || dirSize(path.dirname(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, rel))) : sizeOf(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, rel)),
      modules,
      lessons: cites.lessons,
      source: source || undefined,
      licence: pick(raw, LICENCE_KEYS) || undefined,
      libraryHref: course ? `/library/courses/${course.slug}` : undefined,
      _course: course?.slug,
    } as OfflineItem & { _course?: string });
  }

  // ---- anything else under offline/ (files whose manifest entry is not written yet, or added by hand) ----
  const sites = new Set<string>();
  for (const rel of listFiles(OFFLINE_ROOT, 3)) {
    if (claimed.has(rel) || SKIP_FILE.test(path.basename(rel)) || !rel.includes("/")) continue;
    const parts = rel.split("/");
    const top = parts[0];
    if (top === "papers" || top === "books") continue; // handled above
    const ext = extOf(rel);
    if (!CONTENT_TYPES[ext]) continue;
    if (top === "web" && !(ext === "pdf" || ext === "html" || ext === "htm")) continue;
    let kind: OfflineKind = top === "web" ? "web" : "other";
    let course: Course | undefined;
    let title = path.basename(rel, path.extname(rel));
    let detail = "";
    if (top === "lectures") {
      // offline/lectures/<course>/<transcripts|notes|audio>/<NN-title>.ext, or a saved course website
      // (offline/lectures/<course>/<site>/index.html), which is listed once, by its front page.
      course = L.courses.find((c) => c.slug === parts[1]) ?? L.courses.find((c) => parts.length > 2 && c.slug.startsWith(`${parts[1]}-`));
      detail = course?.title ?? parts[1];
      const siteDir = parts.length > 3 ? parts.slice(0, 3).join("/") : "";
      if (siteDir && (sites.has(siteDir) || fs.existsSync(/* turbopackIgnore: true */ path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, siteDir, "index.html")))) {
        if (sites.has(siteDir)) continue;
        sites.add(siteDir);
        const index = `${siteDir}/index.html`;
        claimed.add(index);
        add({
          key: `site:${siteDir}`,
          kind: "notes",
          title: `${course?.title ?? parts[1]}: the course website, saved`,
          detail: [course?.institution, "lecture pages, notes and any transcripts the course provides; opens without scripts"].filter(Boolean).join(" · "),
          href: hrefFor(index),
          file: index,
          ext: "html",
          bytes: dirSize(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, siteDir)),
          modules: course?.modules ?? [],
          lessons: [],
          libraryHref: course ? `/library/courses/${course.slug}` : undefined,
          _course: course?.slug,
        } as OfflineItem & { _course?: string });
        continue;
      }
      if (!LECTURE_EXT.has(ext) || /^(robots|readme|license)\b/i.test(path.basename(rel))) continue;
      kind = lectureKind(parts.length > 3 ? parts[2] : "", ext);
      const m = title.match(/^(\d{1,3})-(.*)$/);
      const [main, extra] = (m ? m[2] : title).split("--");
      const words = main.replace(/[_-]+/g, " ").trim();
      title = `${m ? `Lecture ${Number(m[1])}: ` : ""}${words.charAt(0).toUpperCase()}${words.slice(1)}${extra ? ` (${extra.replace(/[_-]+/g, " ").trim()})` : ""}`;
    } else {
      title = title.replace(/[_-]+/g, " ");
      detail = top === "web" ? parts.slice(1, -1).join("/") : parts.slice(0, -1).join("/");
    }
    add({
      key: `file:${rel}`,
      kind,
      title,
      detail,
      href: hrefFor(rel),
      file: rel,
      ext,
      bytes: sizeOf(path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, rel)),
      modules: course?.modules ?? [],
      lessons: [],
      libraryHref: course ? `/library/courses/${course.slug}` : undefined,
      _course: course?.slug,
    } as OfflineItem & { _course?: string });
  }

  // ---- what is missing ----
  const missingPapers: MissingPaper[] = [];
  const counts = { noOpenCopy: 0, notFetched: 0, notChecked: 0 };
  const logByDoi = new Map<string, PaperLog>();
  const logById = new Map<string, PaperLog>();
  for (const r of log.values()) {
    if (r.doi) logByDoi.set(normDoi(r.doi), r);
    else if (r.key) logById.set(r.key, r);
  }
  const itemDois = new Set(items.map((i) => i.doi).filter(Boolean));
  for (const s of L.sources) {
    if (paperHasCopy.has(s.key)) continue;
    const directPdf = !s.doi && /\.pdf($|\?)/i.test(s.href ?? "");
    if (!s.doi && !directPdf) continue;
    if (s.doi && itemDois.has(s.doi)) continue;
    const r = s.doi ? logByDoi.get(s.doi) : s.modules.map((m) => logById.get(`${m}:${s.id}`)).find(Boolean);
    if (r?.status === "saved") continue;
    const status = r?.status === "no-open-copy" || r?.status === "open-copy-not-fetched" ? r.status : "not-checked";
    if (status === "no-open-copy") counts.noOpenCopy++;
    else if (status === "open-copy-not-fetched") counts.notFetched++;
    else counts.notChecked++;
    missingPapers.push({
      key: s.key,
      doi: s.doi || null,
      title: s.title,
      authors: s.authors,
      year: s.year,
      modules: s.modules,
      status,
      cited: s.lessons.length + s.labs.length,
      href: s.href,
    });
  }
  missingPapers.sort((a, b) => b.cited - a.cited || b.modules.length - a.modules.length || a.title.localeCompare(b.title));

  // Library books with no offline copy: free ones still to fetch, the rest under copyright.
  let booksNotFree = 0;
  const listedMissing = new Set(missingOther.filter((m) => m.kind === "book" && m.libraryHref).map((m) => m.libraryHref));
  for (const b of L.books) {
    if (booksWithCopy.has(b.slug) || listedMissing.has(`/library/books/${b.slug}`)) continue;
    if (/^yes/i.test(b.freeCopy)) {
      missingOther.push({
        kind: "book",
        title: b.title,
        detail: b.author,
        reason: "A free legal copy exists but is not on this machine yet",
        modules: b.modules,
        href: b.freeCopy.match(/https?:\/\/\S+/)?.[0]?.replace(/[),.]+$/, "") ?? null,
        libraryHref: `/library/books/${b.slug}`,
      });
    } else {
      booksNotFree++;
      missingOther.push({
        kind: "book",
        title: b.title,
        detail: b.author,
        reason: "In copyright, no free legal copy",
        modules: b.modules,
        href: null,
        libraryHref: `/library/books/${b.slug}`,
      });
    }
  }

  const totals = Object.fromEntries(
    (["paper", "book", "web", "transcript", "notes", "audio", "other"] as OfflineKind[]).map((k) => [k, { count: 0, bytes: 0 }]),
  ) as OfflineIndex["totals"];
  for (const i of items) {
    totals[i.kind].count++;
    totals[i.kind].bytes += i.bytes;
  }

  const modules = MODULES.map((m) => ({ slug: m.slug, number: m.number, title: m.title, hue: m.hue })).filter(
    (m) => items.some((i) => i.modules.includes(m.slug)) || missingPapers.some((p) => p.modules.includes(m.slug)),
  );

  return {
    generatedAt: new Date().toISOString(),
    items,
    totals,
    missingPapers,
    missingPaperCounts: counts,
    missingOther,
    booksNotFree,
    docs: listDocs(),
    manifests: stats,
    modules,
  };
}

/** The compact lookups that the offline-link components use. */
export function buildOfflineLookup(index: OfflineIndex = buildOfflineIndex()): OfflineLookup {
  const L = lib();
  const lookup: OfflineLookup = { doi: {}, id: {}, url: {}, prefix: {}, book: {}, course: {}, generatedAt: index.generatedAt };
  const fileOf = (i: OfflineItem): OfflineFile => ({ href: i.href, label: fileLabel(i.kind, i.ext), ext: i.ext, bytes: i.bytes, title: i.title });
  // When several files match one source, link the one the browser opens itself.
  const rank = (f: OfflineFile) => ({ pdf: 0, html: 1, htm: 1, txt: 2 })[f.ext] ?? 3;
  const setOnce = (map: Record<string, OfflineFile>, k: string | undefined, f: OfflineFile) => {
    if (k && (!map[k] || rank(f) < rank(map[k]))) map[k] = f;
  };
  for (const item of index.items) {
    const f = fileOf(item);
    const extra = item as OfflineItem & { _ids?: (string | undefined)[]; _book?: string; _course?: string };
    if (item.doi) setOnce(lookup.doi, item.doi, f);
    for (const id of extra._ids ?? []) setOnce(lookup.id, id, f);
    if (item.kind === "paper") {
      // A non-DOI paper is often cited by its web address.
      const src = extra._ids?.[0] ? L.byModuleId.get(`*:${extra._ids[0]}`) : undefined;
      if (src && !src.doi && src.href) setOnce(lookup.url, normUrl(src.href), f);
    }
    if (item.source && item.kind !== "paper") setOnce(lookup.url, normUrl(item.source), f);
    if (item.kind === "book" && item.source) {
      // Only addresses with a path, so a bare host never claims the whole site.
      const p = normUrl(item.source).split("?")[0];
      const whole = { ...f, label: `${f.label}, whole book` };
      if (p.includes("/")) setOnce(lookup.prefix, p, whole);
      // OpenStax links chapters at /books/<name>/pages/… and the book at /details/books/<name>.
      if (p.includes("/details/books/")) setOnce(lookup.prefix, p.replace("/details/books/", "/books/"), whole);
    }
    if (extra._book) (lookup.book[extra._book] ??= []).push(f);
    if (extra._course) (lookup.course[extra._course] ??= []).push(f);
  }
  return lookup;
}

/** Strip the internal matching fields before sending items to the browser. */
export function publicIndex(index: OfflineIndex): OfflineIndex {
  return {
    ...index,
    items: index.items.map((i) => {
      const { _ids, _book, _course, ...rest } = i as OfflineItem & { _ids?: unknown; _book?: unknown; _course?: unknown };
      void _ids;
      void _book;
      void _course;
      return rest;
    }),
  };
}

// ---------------------------------------------------------------------------
// Explanatory documents (GET-THESE-YOURSELF.md, TERMS.md …)
// ---------------------------------------------------------------------------

const DOC_TITLES: Record<string, string> = {
  "get-these-yourself": "Books and papers to get yourself",
  "lectures-not-downloaded": "Lectures that are not downloaded",
  "web-terms": "Terms for the saved reference pages",
  "lectures-terms": "Terms for the lecture material",
  "books-terms": "Terms for the saved books",
  "papers-terms": "Terms for the saved papers",
};

function docSlug(rel: string): string {
  return rel
    .replace(/\.md$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9/]+/g, "-")
    .replace(/\//g, "-")
    .replace(/^-|-$/g, "");
}

export function listDocs(): OfflineDoc[] {
  const docs: OfflineDoc[] = [];
  for (const rel of listFiles(OFFLINE_ROOT, 2)) {
    if (!/\.md$/i.test(rel) || rel.startsWith("papers/")) continue;
    const slug = docSlug(rel);
    let title = DOC_TITLES[slug] ?? "";
    if (!title) {
      try {
        title = fs.readFileSync(/* turbopackIgnore: true */ path.join(/* turbopackIgnore: true */ OFFLINE_ROOT, rel), "utf8").match(/^#\s+(.+)$/m)?.[1]?.trim() ?? "";
      } catch {
        // unreadable
      }
    }
    docs.push({ slug, title: title || rel, file: rel });
  }
  // The guide to getting things yourself first, then by folder.
  return docs.sort((a, b) => Number(b.slug === "get-these-yourself") - Number(a.slug === "get-these-yourself") || a.file.localeCompare(b.file));
}

export function readDoc(slug: string): { doc: OfflineDoc; markdown: string } | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const doc = listDocs().find((d) => d.slug === slug);
  if (!doc) return null;
  const full = safeOfflinePath(doc.file.split("/"));
  if (!full) return null;
  try {
    return { doc, markdown: fs.readFileSync(/* turbopackIgnore: true */ full, "utf8") };
  } catch {
    return null;
  }
}
