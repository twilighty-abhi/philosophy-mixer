import fs from "node:fs";
import path from "node:path";
import { getAllLessons, getFindings, MODULES, type Finding } from "@/lib/content";
import type { EvidenceStatus, HandbookCategory, HandbookRow, Kind } from "@/components/handbook/meta";

const DIR = path.join(process.cwd(), "content", "handbook");
// In development the files are re-read on every call so edits show up at once.
const PROD = process.env.NODE_ENV === "production";

export { KINDS, KIND_LABEL, STATUS_LABEL } from "@/components/handbook/meta";
export type { Kind, EvidenceStatus, HandbookCategory, HandbookRow } from "@/components/handbook/meta";

export type HandbookEntry = {
  id: string;
  name: string;
  aka?: string[];
  kind: Kind;
  category: string;
  oneLine: string;
  explanation: string;
  example: string;
  evidence: { status: EvidenceStatus; note: string; findingId?: string };
  watchFor?: string;
  counter?: string;
  origin?: string;
  related: string[];
  lessons: string[];
};

type Index = {
  entries: HandbookEntry[];
  byId: Map<string, HandbookEntry>;
  categories: HandbookCategory[];
  categoryById: Map<string, HandbookCategory>;
};

let cache: Index | null = null;

function load(): Index {
  if (cache && PROD) return cache;
  const read = <T,>(file: string, fallback: T): T => {
    const p = path.join(DIR, file);
    return fs.existsSync(p) ? (JSON.parse(fs.readFileSync(p, "utf8")) as T) : fallback;
  };
  const categories = read<HandbookCategory[]>("categories.json", []);
  const entries = read<HandbookEntry[]>("entries.json", []).sort((a, b) =>
    a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
  );
  cache = {
    entries,
    byId: new Map(entries.map((e) => [e.id, e])),
    categories,
    categoryById: new Map(categories.map((c) => [c.id, c])),
  };
  return cache;
}

export function getHandbookEntries(): HandbookEntry[] {
  return load().entries;
}

export function getHandbookEntry(id: string): HandbookEntry | null {
  return load().byId.get(id) ?? null;
}

export function getHandbookCategories(): (HandbookCategory & { count: number })[] {
  const { categories, entries } = load();
  return categories.map((c) => ({ ...c, count: entries.filter((e) => e.category === c.id).length }));
}

export function getHandbookCategory(id: string): HandbookCategory | null {
  return load().categoryById.get(id) ?? null;
}

export function getHandbookRows(): HandbookRow[] {
  return load().entries.map((e) => ({
    id: e.id,
    name: e.name,
    aka: e.aka ?? [],
    kind: e.kind,
    category: e.category,
    oneLine: e.oneLine,
    status: e.evidence.status,
  }));
}

export type LessonRef = { key: string; href: string; title: string; moduleTitle: string; moduleNumber: number };

// Building every entry page would otherwise re-read all lesson files and the
// replication file once per page, so both are kept for the life of the process
// in production.
let lessonCache: Map<string, ReturnType<typeof getAllLessons>[number]> | null = null;
let findingCache: Map<string, Finding> | null = null;

export function resolveLessons(keys: string[]): LessonRef[] {
  if (!lessonCache || !PROD) lessonCache = new Map(getAllLessons().map((l) => [l.key, l]));
  const all = lessonCache;
  const out: LessonRef[] = [];
  for (const key of keys) {
    const l = all.get(key);
    if (!l) continue;
    const m = MODULES.find((x) => x.slug === l.moduleSlug);
    out.push({
      key,
      href: `/modules/${l.moduleSlug}/${l.id}`,
      title: l.title,
      moduleTitle: m?.title ?? l.moduleSlug,
      moduleNumber: m?.number ?? 0,
    });
  }
  return out.sort((a, b) => a.moduleNumber - b.moduleNumber || a.key.localeCompare(b.key, undefined, { numeric: true }));
}

export function getFinding(id: string | undefined): Finding | null {
  if (!id) return null;
  if (!findingCache || !PROD) findingCache = new Map(getFindings().map((f) => [f.id, f]));
  return findingCache.get(id) ?? null;
}

/** Entries in the same category, alphabetical, either side of this one. */
export function getCategoryNeighbours(entry: HandbookEntry) {
  const list = load().entries.filter((e) => e.category === entry.category);
  const i = list.findIndex((e) => e.id === entry.id);
  return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null };
}

/** Handbook entries that list a given lesson, for linking from lessons into the handbook. */
export function getEntriesForLesson(lessonKey: string): HandbookEntry[] {
  return load().entries.filter((e) => e.lessons.includes(lessonKey));
}
