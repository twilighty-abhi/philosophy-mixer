// Readers for the reference pages: sources, books, courses, glossary, the
// concept map and the search index. Everything is read from the library and
// content folders with synchronous fs calls, so pages that use it prerender.
import fs from "node:fs";
import path from "node:path";
import {
  MODULES,
  getFindings,
  getFinishedKeys,
  getFinishedLesson,
  getLessons,
  type LessonSummary,
} from "@/lib/content";

const LIBRARY = path.join(process.cwd(), "library");
const MODULES_DIR = path.join(LIBRARY, "modules");
const BOOKS_DIR = path.join(LIBRARY, "books");
const COURSES_DIR = path.join(LIBRARY, "courses");
const CONTENT_DIR = path.join(process.cwd(), "content", "modules");

function readText(file: string): string {
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    return "";
  }
}

function listDir(dir: string): string[] {
  try {
    return fs.readdirSync(dir).sort();
  } catch {
    return [];
  }
}

export type ModuleRef = { slug: string; number: number; title: string; hue: number };

export function moduleRefs(): ModuleRef[] {
  return MODULES.map((m) => ({ slug: m.slug, number: m.number, title: m.title, hue: m.hue }));
}

const MODULE_BY_NUMBER = new Map(MODULES.map((m) => [m.number, m.slug]));

/** Module numbers from strings such as "0, 1", "1-9", "u2a, u3b", "u1-u9", "u2a (deep)". */
export function parseModuleList(raw: string): string[] {
  const out = new Set<string>();
  const cleaned = raw.replace(/\([^)]*\)/g, " ");
  for (const m of cleaned.matchAll(/\bu?(\d{1,2})[ab]?(?:\s*[-–]\s*u?(\d{1,2})[ab]?)?\b/gi)) {
    const a = Number(m[1]);
    const b = m[2] !== undefined ? Number(m[2]) : a;
    for (let n = Math.min(a, b); n <= Math.max(a, b); n++) {
      const slug = MODULE_BY_NUMBER.get(n);
      if (slug) out.add(slug);
    }
  }
  return [...out].sort();
}

// ---------------------------------------------------------------------------
// Lesson references
// ---------------------------------------------------------------------------

export type LessonLink = { key: string; href: string; label: string; title: string };

type LessonIndex = Map<string, LessonSummary>;

function lessonIndex(moduleSlug: string): LessonIndex {
  const map: LessonIndex = new Map();
  for (const l of getLessons(moduleSlug)) map.set(`w${l.week}-l${l.lesson}`, l);
  return map;
}

function moduleNumber(slug: string) {
  return MODULES.find((m) => m.slug === slug)?.number ?? -1;
}

function linkFor(moduleSlug: string, l: LessonSummary): LessonLink {
  return {
    key: l.key,
    href: `/modules/${moduleSlug}/${l.id}`,
    label: `M${moduleNumber(moduleSlug)} w${l.week}-l${l.lesson}`,
    title: l.title,
  };
}

const REF_TOKEN = /\bw\s*(\d+)\s*[-.]\s*l\s*(\d+)\b|\bw\s*(\d+)\s*-\s*lab\b|\b(\d+)\.(\d+)\b/gi;

/** True when a parenthetical or trailing phrase is only lesson references. */
function isRefText(s: string): boolean {
  if (!/\d/.test(s)) return false;
  const rest = s
    .replace(REF_TOKEN, " ")
    .replace(/\b(and|lessons?|also|again|first|revisited|see|introduced|in|weeks?|lab)\b/gi, " ")
    .replace(/[\s,;:&.]/g, "");
  return rest === "";
}

type Ref = { week: number; lesson: number | "lab" };

function parseRefs(s: string): Ref[] {
  const out: Ref[] = [];
  for (const m of s.matchAll(REF_TOKEN)) {
    if (m[1]) out.push({ week: Number(m[1]), lesson: Number(m[2]) });
    else if (m[3]) out.push({ week: Number(m[3]), lesson: "lab" });
    else if (m[4]) out.push({ week: Number(m[4]), lesson: Number(m[5]) });
  }
  return out;
}

function resolveRefs(moduleSlug: string, refs: Ref[], index: LessonIndex) {
  const lessons: LessonLink[] = [];
  const labs: string[] = [];
  const seen = new Set<string>();
  for (const r of refs) {
    if (r.lesson === "lab") {
      labs.push(`Module ${moduleNumber(moduleSlug)} week ${r.week} lab`);
      continue;
    }
    const l = index.get(`w${r.week}-l${r.lesson}`);
    if (l && !seen.has(l.key)) {
      seen.add(l.key);
      lessons.push(linkFor(moduleSlug, l));
    }
  }
  return { lessons, labs };
}

// ---------------------------------------------------------------------------
// Research briefs
// ---------------------------------------------------------------------------

export type BriefText = { lesson: LessonSummary; body: string };

function stripFrontMatter(raw: string) {
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
}

function readBriefs(moduleSlug: string): BriefText[] {
  const dir = path.join(MODULES_DIR, moduleSlug, "lessons");
  return getLessons(moduleSlug).map((lesson) => ({
    lesson,
    body: stripFrontMatter(readText(path.join(dir, `${lesson.id}.md`))),
  }));
}

function sourcesSection(body: string): string {
  const parts = body.split(/^## /m);
  return parts.find((p) => /^sources/i.test(p)) ?? "";
}

// ---------------------------------------------------------------------------
// Sources
// ---------------------------------------------------------------------------

type RawSource = {
  id?: unknown;
  type?: unknown;
  authors?: unknown;
  year?: unknown;
  title?: unknown;
  venue?: unknown;
  doi?: unknown;
  url?: unknown;
  url_oa?: unknown;
  open_access?: unknown;
  verified?: unknown;
  lessons?: unknown;
};

export type LibrarySource = {
  key: string;
  id: string;
  type: string;
  authors: string;
  year: string;
  title: string;
  venue: string;
  doi: string;
  href: string | null;
  openAccess: boolean;
  verified: boolean;
  modules: string[];
  lessons: LessonLink[];
  labs: string[];
};

export type SourceFileStat = { moduleSlug: string; file: string; entries: number; error?: string };

function str(v: unknown): string {
  if (v === null || v === undefined) return "";
  if (Array.isArray(v)) return v.map(str).filter(Boolean).join(", ");
  return String(v).trim();
}

function normDoi(doi: string) {
  return doi
    .toLowerCase()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//, "")
    .replace(/^doi:\s*/, "")
    .trim();
}

export function getSources(): { sources: LibrarySource[]; files: SourceFileStat[] } {
  const files: SourceFileStat[] = [];
  const groups = new Map<string, LibrarySource>();
  const byId = new Map<string, string>();
  const pending: { moduleSlug: string; raw: RawSource; refs: Ref[]; extra: LessonLink[] }[] = [];

  for (const m of MODULES) {
    const dir = path.join(MODULES_DIR, m.slug);
    // Lessons whose Sources section names an id also count as citing it.
    const citedIn = new Map<string, LessonLink[]>();
    for (const b of readBriefs(m.slug)) {
      for (const tok of new Set(sourcesSection(b.body).split(/[^A-Za-z0-9_.\-]+/).filter(Boolean))) {
        if (!citedIn.has(tok)) citedIn.set(tok, []);
        citedIn.get(tok)!.push(linkFor(m.slug, b.lesson));
      }
    }
    for (const f of listDir(dir).filter((f) => /^sources.*\.json$/.test(f))) {
      let list: unknown;
      try {
        list = JSON.parse(readText(path.join(dir, f)));
      } catch (e) {
        files.push({ moduleSlug: m.slug, file: f, entries: 0, error: (e as Error).message });
        continue;
      }
      const arr: unknown[] = Array.isArray(list)
        ? list
        : list && typeof list === "object" && Array.isArray((list as { sources?: unknown }).sources)
          ? (list as { sources: unknown[] }).sources
          : [];
      let n = 0;
      for (const item of arr) {
        if (!item || typeof item !== "object") continue;
        const raw = item as RawSource;
        if (!str(raw.id) && !str(raw.title)) continue;
        n++;
        const lessonsField = Array.isArray(raw.lessons) ? raw.lessons.map(str).join(", ") : str(raw.lessons);
        pending.push({
          moduleSlug: m.slug,
          raw,
          refs: parseRefs(lessonsField),
          extra: citedIn.get(str(raw.id)) ?? [],
        });
      }
      files.push({ moduleSlug: m.slug, file: f, entries: n });
    }
  }

  // Entries with a DOI first, so DOI-less duplicates of the same id can join them.
  pending.sort((a, b) => Number(!str(a.raw.doi)) - Number(!str(b.raw.doi)));
  const indexes = new Map<string, LessonIndex>();
  for (const p of pending) {
    const { raw, moduleSlug } = p;
    if (!indexes.has(moduleSlug)) indexes.set(moduleSlug, lessonIndex(moduleSlug));
    const id = str(raw.id) || str(raw.title).toLowerCase().slice(0, 60);
    const doi = normDoi(str(raw.doi));
    const key = doi ? `doi:${doi}` : (byId.get(id) ?? `id:${id}`);
    const { lessons, labs } = resolveRefs(moduleSlug, p.refs, indexes.get(moduleSlug)!);
    for (const l of p.extra) if (!lessons.some((x) => x.key === l.key)) lessons.push(l);

    const url = str(raw.url) || str(raw.url_oa);
    const href = /^https?:\/\//.test(url) ? url : doi ? `https://doi.org/${doi}` : null;
    const existing = groups.get(key);
    if (!existing) {
      const year = str(raw.year);
      groups.set(key, {
        key,
        id,
        type: str(raw.type) || "other",
        authors: str(raw.authors),
        year: year === "null" ? "" : year,
        title: str(raw.title) || id,
        venue: str(raw.venue),
        doi,
        href,
        openAccess: raw.open_access === true,
        verified: raw.verified !== false,
        modules: [moduleSlug],
        lessons,
        labs,
      });
      if (!byId.has(id)) byId.set(id, key);
    } else {
      if (!existing.modules.includes(moduleSlug)) existing.modules.push(moduleSlug);
      for (const l of lessons) if (!existing.lessons.some((x) => x.key === l.key)) existing.lessons.push(l);
      for (const l of labs) if (!existing.labs.includes(l)) existing.labs.push(l);
      // Confirmed by any unit counts as confirmed.
      existing.verified = existing.verified || raw.verified !== false;
      existing.openAccess = existing.openAccess || raw.open_access === true;
      existing.href = existing.href ?? href;
      if (!existing.authors) existing.authors = str(raw.authors);
      if (!existing.year) existing.year = str(raw.year);
      if (!existing.venue) existing.venue = str(raw.venue);
    }
  }

  const sources = [...groups.values()];
  for (const s of sources) {
    s.modules.sort();
    s.lessons.sort((a, b) => a.key.localeCompare(b.key, undefined, { numeric: true }));
  }
  sources.sort(
    (a, b) =>
      a.authors.localeCompare(b.authors, undefined, { sensitivity: "base" }) ||
      a.year.localeCompare(b.year) ||
      a.title.localeCompare(b.title),
  );
  return { sources, files };
}

// ---------------------------------------------------------------------------
// Books
// ---------------------------------------------------------------------------

export type Book = {
  slug: string;
  title: string;
  author: string;
  year: string;
  modules: string[];
  difficulty: string;
  freeCopy: string;
  inIndex: boolean;
};

function tableRows(text: string): string[][] {
  const rows: string[][] = [];
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim();
    if (!t.startsWith("|")) continue;
    const cells = t
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim());
    if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
    rows.push(cells);
  }
  return rows;
}

function fileSlug(cell: string): string | null {
  const m = cell.match(/([a-z0-9][a-z0-9.\-]*?)\.md/i);
  return m ? m[1] : null;
}

function bookFileMeta(slug: string): Book | null {
  const text = readText(path.join(BOOKS_DIR, `${slug}.md`));
  if (!text) return null;
  const h1 = text.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? slug;
  // "Title: Author (year)" - the title itself may contain a colon.
  const hm = h1.match(/^(.*):\s*([^:]+?)\s*\(([^)]*)\)\s*$/);
  const bullet = (name: string) => text.match(new RegExp(`^[-*]\\s*${name}:\\s*(.+)$`, "im"))?.[1]?.trim() ?? "";
  return {
    slug,
    title: hm ? hm[1].trim() : h1,
    author: hm ? hm[2].trim() : "",
    year: hm ? hm[3].trim() : "",
    modules: parseModuleList(bullet("Modules").replace(/\bw\d+(-\d+)?\b/gi, "")),
    difficulty: bullet("Difficulty"),
    freeCopy: bullet("Free legal copy"),
    inIndex: false,
  };
}

export function getBooks(): Book[] {
  const index = readText(path.join(BOOKS_DIR, "core-books.md"));
  const books = new Map<string, Book>();
  const rows = tableRows(index);
  const header = rows[0]?.map((c) => c.toLowerCase()) ?? [];
  const col = (name: string) => header.findIndex((h) => h.startsWith(name));
  const [cTitle, cAuthor, cYear, cMods, cDiff, cFree, cFile] = [
    col("title"),
    col("author"),
    col("year"),
    col("module"),
    col("difficulty"),
    col("free"),
    col("file"),
  ];
  for (const r of rows.slice(1)) {
    const slug = fileSlug(r[cFile] ?? r[r.length - 1] ?? "");
    if (!slug || books.has(slug)) continue;
    books.set(slug, {
      slug,
      title: r[cTitle] ?? slug,
      author: r[cAuthor] ?? "",
      year: r[cYear] ?? "",
      modules: parseModuleList(r[cMods] ?? ""),
      difficulty: r[cDiff] ?? "",
      freeCopy: r[cFree] ?? "",
      inIndex: true,
    });
  }
  // Book files that the index does not list yet.
  for (const f of listDir(BOOKS_DIR)) {
    if (!f.endsWith(".md") || f === "core-books.md" || f === "README.md") continue;
    const slug = f.replace(/\.md$/, "");
    if (books.has(slug)) continue;
    const meta = bookFileMeta(slug);
    if (meta) books.set(slug, meta);
  }
  return [...books.values()].filter((b) => fs.existsSync(path.join(BOOKS_DIR, `${b.slug}.md`)));
}

export function getBook(slug: string): { book: Book; markdown: string } | null {
  if (!/^[a-z0-9][a-z0-9.\-]*$/i.test(slug)) return null;
  const book = getBooks().find((b) => b.slug === slug);
  if (!book) return null;
  const markdown = readText(path.join(BOOKS_DIR, `${slug}.md`));
  return { book, markdown: markdown.replace(/^#\s+.+\r?\n/, "") };
}

// ---------------------------------------------------------------------------
// Courses
// ---------------------------------------------------------------------------

export type Course = {
  slug: string;
  title: string;
  institution: string;
  lecturer: string;
  level: string;
  licence: string;
  url: string | null;
  urlNote: string;
  modules: string[];
  status: string;
  kind: string;
  inIndex: boolean;
};

function simpleFrontMatter(raw: string): { data: Record<string, string>; content: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, content: raw };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_ ]+):\s*(.*)$/);
    if (kv) data[kv[1].trim().toLowerCase()] = kv[2].trim().replace(/^(["'])(.*)\1$/, "$2");
  }
  return { data, content: raw.slice(m[0].length) };
}

function courseKind(title: string, licence: string, slug: string): string {
  const s = `${title} ${licence} ${slug}`.toLowerCase();
  if (/podcast|free audio/.test(s)) return "Podcast";
  if (/textbook|\(text\)|openstax|noba/.test(s)) return "Text";
  return "Lecture course";
}

const COURSE_NOT_COURSES = new Set(["open-courses", "syllabus-gaps", "README"]);

export function getCourses(): Course[] {
  const index = readText(path.join(COURSES_DIR, "open-courses.md"));
  const rows = tableRows(index);
  const header = rows[0]?.map((c) => c.toLowerCase()) ?? [];
  const col = (name: string) => header.findIndex((h) => h.startsWith(name));
  const c = {
    title: col("course"),
    inst: col("institution"),
    lect: col("lecturer"),
    level: col("level"),
    lic: col("licence"),
    url: col("url"),
    mods: col("modules"),
    status: col("lecture list"),
    file: col("file"),
  };
  const courses = new Map<string, Course>();
  for (const r of rows.slice(1)) {
    const slug = fileSlug(r[c.file] ?? r[r.length - 1] ?? "");
    if (!slug || courses.has(slug) || COURSE_NOT_COURSES.has(slug)) continue;
    const urlCell = r[c.url] ?? "";
    const url = urlCell.match(/https?:\/\/\S+/)?.[0]?.replace(/[),.]+$/, "") ?? null;
    const title = r[c.title] ?? slug;
    courses.set(slug, {
      slug,
      title,
      institution: r[c.inst] ?? "",
      lecturer: r[c.lect] ?? "",
      level: r[c.level] ?? "",
      licence: r[c.lic] ?? "",
      url,
      urlNote: url ? urlCell.replace(url, "").trim().replace(/^\(|\)$/g, "") : urlCell,
      modules: parseModuleList(r[c.mods] ?? ""),
      status: r[c.status] ?? "",
      kind: courseKind(title, r[c.lic] ?? "", slug),
      inIndex: true,
    });
  }
  for (const f of listDir(COURSES_DIR)) {
    if (!f.endsWith(".md")) continue;
    const slug = f.replace(/\.md$/, "");
    if (courses.has(slug) || COURSE_NOT_COURSES.has(slug)) continue;
    const { data, content } = simpleFrontMatter(readText(path.join(COURSES_DIR, f)));
    const title = data.course || content.match(/^#\s+(.+)$/m)?.[1]?.trim() || slug;
    const url = data.url?.match(/https?:\/\/\S+/)?.[0] ?? null;
    courses.set(slug, {
      slug,
      title,
      institution: data.institution ?? "",
      lecturer: data.lecturer ?? "",
      level: data.level ?? "",
      licence: data.licence ?? "",
      url,
      urlNote: "",
      modules: parseModuleList(data.modules ?? data.units ?? ""),
      status: data.verified ?? "",
      kind: courseKind(title, data.licence ?? "", slug),
      inIndex: false,
    });
  }
  return [...courses.values()];
}

export function getCourseDoc(
  slug: string,
): { course: Course | null; title: string; meta: Record<string, string>; markdown: string } | null {
  if (!/^[a-z0-9][a-z0-9.\-]*$/i.test(slug) || slug === "open-courses") return null;
  const file = path.join(COURSES_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = simpleFrontMatter(readText(file));
  const course = getCourses().find((c) => c.slug === slug) ?? null;
  const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? course?.title ?? slug;
  return { course, title, meta: data, markdown: content.replace(/^\s*#\s+.+\r?\n/, "") };
}

export function courseDocSlugs(): string[] {
  return listDir(COURSES_DIR)
    .filter((f) => f.endsWith(".md") && f !== "open-courses.md")
    .map((f) => f.replace(/\.md$/, ""));
}

// ---------------------------------------------------------------------------
// Glossary
// ---------------------------------------------------------------------------

export type GlossaryTerm = {
  id: string;
  term: string;
  definition: string;
  moduleSlug: string;
  lessons: LessonLink[];
  labs: string[];
  ref: string;
};

export type GlossaryParse = { file: string; entries: ParsedEntry[]; unparsed: string[] };
type ParsedEntry = { term: string; definition: string; ref: string };

function cleanInline(s: string) {
  return s
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/(^|\W)\*(?!\s)(.+?)\*(?=\W|$)/g, "$1$2")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function splitDefinition(rest: string): { definition: string; ref: string } {
  let def = rest.trim();
  let ref = "";
  // Leading "(w1-l2):" right after the term.
  const lead = def.match(/^\(([^()]*)\)\s*/);
  if (lead && isRefText(lead[1])) {
    ref = lead[1];
    def = def.slice(lead[0].length);
  }
  def = def.replace(/^[:\-–—.]\s*/, "");
  // Trailing "(w1-l1)." / ". (w1-l1)" / "(6.1)."
  const trail = def.match(/\s*\(([^()]*)\)\s*\.?\s*$/);
  if (trail && isRefText(trail[1])) {
    ref = ref ? `${ref}, ${trail[1]}` : trail[1];
    def = def.slice(0, trail.index).trim();
  } else {
    // Trailing "Lesson W1-L3." or "W3-L3."
    const t2 = def.match(/\s*(?:Lessons?\s+)?((?:W\d+\s*-\s*L\d+)(?:\s*(?:,|and|&)\s*W\d+\s*-\s*L\d+)*)\.?\s*$/i);
    if (t2 && t2.index !== undefined && t2.index > 0) {
      ref = ref ? `${ref}, ${t2[1]}` : t2[1];
      def = def.slice(0, t2.index).trim();
    }
  }
  return { definition: def, ref };
}

/** Parses one glossary file. Lines that look like entries but do not parse are returned in `unparsed`. */
export function parseGlossaryText(text: string, file = ""): GlossaryParse {
  const entries: ParsedEntry[] = [];
  const unparsed: string[] = [];
  let tableHeader: string[] | null = null;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) {
      tableHeader = null;
      continue;
    }
    if (line.startsWith("|")) {
      const cells = line
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => c.trim());
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
      if (!tableHeader && /^term/i.test(cells[0])) {
        tableHeader = cells.map((c) => c.toLowerCase());
        continue;
      }
      const h = tableHeader ?? ["term", "definition", "lesson"];
      const iTerm = Math.max(0, h.findIndex((c) => c.startsWith("term")));
      const iDef = h.findIndex((c) => /defin|meaning/.test(c));
      const iRef = h.findIndex((c) => /lesson|introduced|where/.test(c));
      const term = cleanInline(cells[iTerm] ?? "");
      const definition = cleanInline(cells[iDef >= 0 ? iDef : 1] ?? "");
      const ref = iRef >= 0 ? (cells[iRef] ?? "") : "";
      if (term && definition) entries.push({ term, definition, ref });
      else unparsed.push(line);
      continue;
    }
    tableHeader = null;
    if (!/^[-*+]\s+/.test(line)) continue; // headings, notes and format lines
    const bold = line.match(/^[-*+]\s+\*\*(.+?)\*\*(.*)$/);
    if (bold) {
      let term = bold[1].trim();
      let rest = bold[2];
      // "**Term.** Definition" and "**Term:** definition"
      if (/[.:]$/.test(term)) {
        term = term.slice(0, -1).trim();
        rest = `: ${rest.trim()}`;
      }
      // "**Term** (w1-l1): definition" with the ref inside the bold run
      const inner = term.match(/^(.*?)\s*\(([^()]*)\)$/);
      if (inner && isRefText(inner[2])) {
        term = inner[1];
        rest = `(${inner[2]})${rest}`;
      }
      const { definition, ref } = splitDefinition(rest);
      if (term && definition) entries.push({ term: cleanInline(term), definition: cleanInline(definition), ref });
      else unparsed.push(line);
      continue;
    }
    const plain = line.match(/^[-*+]\s+([^:]{1,90}?)\s*(\([^()]*\))?\s*[:–—]\s+(.+)$/);
    if (plain) {
      const { definition, ref } = splitDefinition(`${plain[2] ?? ""}: ${plain[3]}`);
      entries.push({ term: cleanInline(plain[1]), definition: cleanInline(definition), ref });
      continue;
    }
    unparsed.push(line);
  }
  return { file, entries, unparsed };
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

export type GlossaryResult = { terms: GlossaryTerm[]; files: (GlossaryParse & { moduleSlug: string })[] };

export function getGlossary(): GlossaryResult {
  const terms: GlossaryTerm[] = [];
  const files: (GlossaryParse & { moduleSlug: string })[] = [];
  const ids = new Set<string>();
  for (const m of MODULES) {
    const dir = path.join(MODULES_DIR, m.slug);
    const index = lessonIndex(m.slug);
    for (const f of listDir(dir).filter((f) => /^glossary.*\.md$/.test(f))) {
      const parsed = parseGlossaryText(readText(path.join(dir, f)), f);
      files.push({ ...parsed, moduleSlug: m.slug });
      for (const e of parsed.entries) {
        const { lessons, labs } = resolveRefs(m.slug, parseRefs(e.ref), index);
        let id = `m${m.number}-${slugify(e.term) || "term"}`;
        for (let i = 2; ids.has(id); i++) id = `m${m.number}-${slugify(e.term)}-${i}`;
        ids.add(id);
        terms.push({ id, term: e.term, definition: e.definition, moduleSlug: m.slug, lessons, labs, ref: e.ref });
      }
    }
  }
  terms.sort((a, b) => a.term.localeCompare(b.term, undefined, { sensitivity: "base" }) || a.moduleSlug.localeCompare(b.moduleSlug));
  return { terms, files };
}

// ---------------------------------------------------------------------------
// Concept map
// ---------------------------------------------------------------------------

export type MapTerm = { id: string; term: string; moduleSlug: string; appearsIn: string[] };
export type MapEdge = { a: string; b: string; weight: number };
export type ConceptMap = { modules: (ModuleRef & { terms: number })[]; terms: MapTerm[]; edges: MapEdge[] };

function words(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/**
 * Search phrases for a term. "A / B, C (D)" gives A, B and C; a parenthesis counts only when it is an acronym
 * (matched case-sensitively, so "ACT" does not match "act") or a synonym of two or more words.
 * Very short or generic single words are dropped.
 */
function termVariants(term: string): { words: string[]; acronym?: string }[] {
  const out: { words: string[]; acronym?: string }[] = [];
  const base = term.replace(/\([^()]*\)/g, " ");
  for (const part of base.split(/\s+\/\s+|\s+or\s+|,\s+/)) {
    const w = words(part);
    if (w.length === 0 || w.length > 6) continue;
    if (w.length === 1 && (w[0].length < 4 || GENERIC.has(w[0]))) continue;
    out.push({ words: w });
  }
  for (const m of term.matchAll(/\(([^()]*)\)/g)) {
    for (const p of m[1].split(/,\s*|\s+\/\s+/)) {
      const t = p.trim();
      if (/^[A-Z][A-Za-z0-9-]*$/.test(t) && (t.match(/[A-Z]/g)?.length ?? 0) >= 2 && t.length >= 3) {
        out.push({ words: words(t), acronym: t });
      } else if (!/^(in|of|about|for|as|the)\b/i.test(t)) {
        const w = words(t);
        if (w.length >= 2 && w.length <= 6) out.push({ words: w });
      }
    }
  }
  return out;
}

const GENERIC = new Set([
  "mind", "brain", "self", "theory", "model", "effect", "study", "test", "sample", "data", "behaviour", "behavior",
  "emotion", "memory", "attention", "learning", "thinking", "thought", "person", "people", "group", "action",
  "reason", "value", "state", "system", "process", "change", "control", "power", "belief", "knowledge", "truth",
  "meaning", "life", "death", "good", "virtue", "language", "attitude", "norm", "role", "identity", "response",
  "stimulus", "feeling", "habit", "trait", "skill", "goal", "need", "drive", "mood", "risk", "choice", "evidence",
]);

export function getConceptMap(glossary: GlossaryTerm[] = getGlossary().terms): ConceptMap {
  const modules = MODULES.map((m) => ({
    slug: m.slug,
    number: m.number,
    title: m.title,
    hue: m.hue,
    terms: glossary.filter((t) => t.moduleSlug === m.slug).length,
  })).filter((m) => m.terms > 0);

  // Text of every module: its briefs plus its glossary files.
  const text = new Map<string, string[]>();
  const rawTokens = new Map<string, Set<string>>();
  for (const m of modules) {
    const dir = path.join(MODULES_DIR, m.slug);
    const parts = readBriefs(m.slug).map((b) => b.body);
    for (const f of listDir(dir).filter((f) => /^glossary.*\.md$/.test(f))) parts.push(readText(path.join(dir, f)));
    const all = parts.join("\n");
    text.set(m.slug, words(all));
    rawTokens.set(m.slug, new Set(all.split(/[^A-Za-z0-9-]+/)));
  }

  // Index variants by first word so each module's text is scanned once.
  type V = { termIndex: number; words: string[] };
  const byFirst = new Map<string, V[]>();
  const acronyms: { termIndex: number; acronym: string }[] = [];
  glossary.forEach((t, termIndex) => {
    for (const v of termVariants(t.term)) {
      if (v.acronym) {
        acronyms.push({ termIndex, acronym: v.acronym });
        continue;
      }
      if (!byFirst.has(v.words[0])) byFirst.set(v.words[0], []);
      byFirst.get(v.words[0])!.push({ termIndex, words: v.words });
    }
  });

  const appears: Set<string>[] = glossary.map(() => new Set());
  for (const [slug, ws] of text) {
    const add = (termIndex: number) => {
      if (glossary[termIndex].moduleSlug !== slug) appears[termIndex].add(slug);
    };
    for (let i = 0; i < ws.length; i++) {
      // Exact first word, or a plural of a single-word term ("heuristics" for "heuristic").
      const exact = byFirst.get(ws[i]) ?? [];
      const plural = ws[i].endsWith("s") ? (byFirst.get(ws[i].slice(0, -1)) ?? []).filter((v) => v.words.length === 1) : [];
      for (const v of exact) {
        if (appears[v.termIndex].has(slug)) continue;
        let ok = true;
        for (let k = 1; k < v.words.length; k++) {
          const w = ws[i + k];
          const want = v.words[k];
          const last = k === v.words.length - 1;
          if (w !== want && !(last && (w === `${want}s` || w === `${want}es`))) {
            ok = false;
            break;
          }
        }
        if (ok) add(v.termIndex);
      }
      for (const v of plural) add(v.termIndex);
    }
    const raw = rawTokens.get(slug)!;
    for (const a of acronyms) if (raw.has(a.acronym)) add(a.termIndex);
  }

  const terms: MapTerm[] = glossary.map((t, i) => ({
    id: t.id,
    term: t.term,
    moduleSlug: t.moduleSlug,
    appearsIn: [...appears[i]].sort(),
  }));

  const pair = new Map<string, Set<string>>();
  for (const t of terms) {
    for (const other of t.appearsIn) {
      const [a, b] = [t.moduleSlug, other].sort();
      const k = `${a}|${b}`;
      if (!pair.has(k)) pair.set(k, new Set());
      pair.get(k)!.add(t.term.toLowerCase());
    }
  }
  const edges = [...pair.entries()]
    .map(([k, s]) => {
      const [a, b] = k.split("|");
      return { a, b, weight: s.size };
    })
    .sort((x, y) => y.weight - x.weight);
  return { modules, terms, edges };
}

// ---------------------------------------------------------------------------
// Search index
// ---------------------------------------------------------------------------

export type SearchDoc = {
  /** lesson | brief | term | finding */
  t: "lesson" | "brief" | "term" | "finding";
  title: string;
  href: string;
  sub: string;
  text: string;
};

export function plainText(md: string): string {
  return md
    .replace(/```viz[^\n]*\n[\s\S]*?\n```/g, " ")
    .replace(/```[a-z]*[^\n]*\n([\s\S]*?)\n```/g, (_, inner: string) =>
      inner.trim().startsWith("{") ? jsonText(inner) : inner,
    )
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\|?\s*:?-{2,}.*$/gm, " ")
    .replace(/[|*_`>#~]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function jsonText(inner: string): string {
  try {
    const out: string[] = [];
    const walk = (v: unknown) => {
      if (typeof v === "string") {
        if (!/^https?:\/\//.test(v) && v.length > 2) out.push(v);
      } else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === "object") Object.values(v).forEach(walk);
    };
    walk(JSON.parse(inner));
    return out.join(". ");
  } catch {
    return inner;
  }
}

function finishedText(moduleSlug: string, lessonId: string): string {
  try {
    const f = getFinishedLesson(moduleSlug, lessonId);
    if (!f) return "";
    const parts: string[] = [f.summary];
    for (const s of f.segments) {
      if (s.type === "md") parts.push(plainText(s.text));
      else if (s.type === "study") parts.push(`${s.data.who} ${s.data.year} ${s.data.title}. ${s.data.method} ${s.data.result} ${s.data.statusNote}`);
      else if (s.type === "myth") parts.push(`Myth: ${s.myth} Fact: ${s.fact}`);
      else if (s.type === "note") parts.push(`${s.title}. ${plainText(s.text)}`);
      else if (s.type === "check") parts.push(`${s.data.q} ${s.data.explain}`);
    }
    return parts.join(" ").replace(/\s+/g, " ").trim();
  } catch {
    // A lesson file that is mid-edit or malformed is indexed from its raw text.
    return plainText(stripFrontMatter(readText(path.join(CONTENT_DIR, moduleSlug, `${lessonId}.md`))));
  }
}

export function buildSearchIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];
  const finished = getFinishedKeys();
  const modTitle = new Map(MODULES.map((m) => [m.slug, `Module ${m.number} · ${m.title}`]));

  for (const m of MODULES) {
    for (const b of readBriefs(m.slug)) {
      const l = b.lesson;
      const href = `/modules/${m.slug}/${l.id}`;
      const sub = `${modTitle.get(m.slug)} · week ${l.week}, lesson ${l.lesson}`;
      const isFinished = finished.has(l.key);
      docs.push({
        t: "lesson",
        title: l.title,
        href,
        sub: isFinished ? sub : `${sub} · brief only`,
        text: [l.objectives.join(". "), isFinished ? finishedText(m.slug, l.id) : ""].filter(Boolean).join(". "),
      });
      const body = b.body.split(/^## /m).filter((p) => !/^sources/i.test(p)).join("\n");
      docs.push({ t: "brief", title: l.title, href, sub, text: plainText(body) });
    }
  }

  for (const t of getGlossary().terms) {
    docs.push({
      t: "term",
      title: t.term,
      href: `/glossary#${t.id}`,
      sub: `${modTitle.get(t.moduleSlug) ?? t.moduleSlug}${t.lessons[0] ? ` · ${t.lessons[0].title}` : ""}`,
      text: t.definition,
    });
  }

  for (const f of getFindings()) {
    docs.push({
      t: "finding",
      title: f.finding,
      href: "/evidence",
      sub: [f.area || f.subfield, f.status].filter(Boolean).join(" · "),
      text: [f.summary, f.original?.citation].filter(Boolean).join(" "),
    });
  }
  return docs;
}

// ---------------------------------------------------------------------------
// Compact props for client components: lesson links are sent once, as a table,
// and rows refer to them by index.
// ---------------------------------------------------------------------------

export type Compact<T extends { lessons: LessonLink[] }> = Omit<T, "lessons"> & { lessons: number[] };

export function compactLessons<T extends { lessons: LessonLink[] }>(rows: T[]): { rows: Compact<T>[]; lessons: LessonLink[] } {
  const lessons: LessonLink[] = [];
  const at = new Map<string, number>();
  const out = rows.map((r) => ({
    ...r,
    lessons: r.lessons.map((l) => {
      let i = at.get(l.key);
      if (i === undefined) {
        i = lessons.length;
        at.set(l.key, i);
        lessons.push(l);
      }
      return i;
    }),
  }));
  return { rows: out, lessons };
}

/** The concept map without term names, which the client already has from the glossary. */
export type CompactMap = Omit<ConceptMap, "terms"> & { appears: Record<string, string[]> };

export function compactMap(map: ConceptMap): CompactMap {
  const appears: Record<string, string[]> = {};
  for (const t of map.terms) if (t.appearsIn.length) appears[t.id] = t.appearsIn;
  return { modules: map.modules, edges: map.edges, appears };
}
