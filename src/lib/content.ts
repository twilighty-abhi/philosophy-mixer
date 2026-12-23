import fs from "node:fs";
import path from "node:path";

const LIBRARY = path.join(process.cwd(), "library");
const MODULES_DIR = path.join(LIBRARY, "modules");

export type ModuleMeta = {
  slug: string;
  number: number;
  title: string;
  blurb: string;
  hue: number;
};

export const MODULES: ModuleMeta[] = [
  { slug: "00-orientation", number: 0, title: "Orientation", blurb: "How to learn, how to read a paper, basic statistics and the replication crisis.", hue: 215 },
  { slug: "01-foundations", number: 1, title: "Foundations", blurb: "Where psychology came from, its schools of thought, and how its research is done.", hue: 200 },
  { slug: "02-brain-biology", number: 2, title: "Brain and biology", blurb: "Neurons, brain anatomy, the senses, sleep, stress, evolution and genes.", hue: 172 },
  { slug: "03-cognition", number: 3, title: "Cognition", blurb: "Attention, memory, learning, language, reasoning, intelligence and consciousness.", hue: 150 },
  { slug: "04-judgment-decisions", number: 4, title: "Judgment and decisions", blurb: "Heuristics and biases, prospect theory, the predictive brain, risk and nudges.", hue: 95 },
  { slug: "05-emotion-motivation", number: 5, title: "Emotion and motivation", blurb: "What emotions are, fear and reward, self-control, needs and habits.", hue: 45 },
  { slug: "06-development-personality", number: 6, title: "Development and personality", blurb: "From infancy to ageing, attachment, moral growth and the Big Five.", hue: 28 },
  { slug: "07-social-psychology", number: 7, title: "Social psychology", blurb: "Conformity, obedience, groups, prejudice, attraction, helping and crowds.", hue: 12 },
  { slug: "08-influence-persuasion", number: 8, title: "Influence, persuasion and manipulation", blurb: "How influence works, how strong the evidence is, and how to spot and resist it.", hue: 350 },
  { slug: "09-mental-health", number: 9, title: "Mental health and the clinical mind", blurb: "Diagnosis, the major disorders, therapies, medication and wellbeing.", hue: 320 },
  { slug: "10-philosophy-of-mind", number: 10, title: "Philosophy of mind", blurb: "Mind and body, consciousness, free will, personal identity and machine minds.", hue: 285 },
  { slug: "11-philosophy-living-thinking", number: 11, title: "Philosophy for living and thinking", blurb: "Logic, knowledge, ethics, Stoicism, existentialism and Buddhist psychology.", hue: 260 },
  { slug: "12-capstone", number: 12, title: "Capstone", blurb: "Reading people, changing behaviour and building your own model of the mind.", hue: 238 },
  { slug: "13-additional-topics", number: 13, title: "Additional topics", blurb: "Topics added after the gap review. Research in progress.", hue: 0 },
];

export type LessonSummary = {
  id: string;
  key: string;
  moduleSlug: string;
  week: number;
  lesson: number;
  title: string;
  objectives: string[];
};

export type Section = { heading: string; body: string };

export type Source = {
  id: string;
  type?: string;
  authors?: string;
  year?: number | string;
  title?: string;
  venue?: string;
  doi?: string;
  url?: string;
  verified?: boolean;
};

export type Lesson = LessonSummary & {
  sections: Section[];
  sources: Source[];
};

export type Week = {
  number: number;
  title: string;
  lab: string | null;
  lessons: LessonSummary[];
};

function lessonFiles(moduleSlug: string): string[] {
  const dir = path.join(MODULES_DIR, moduleSlug, "lessons");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /^w\d+-l\d+-.*\.md$/.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

// The briefs' front matter is simple "key: value" lines plus one list. Titles
// often contain colons, which strict YAML rejects, so it is parsed by hand.
function unquote(v: string) {
  const t = v.trim();
  return /^(".*"|'.*')$/.test(t) ? t.slice(1, -1) : t;
}

function parseFrontMatter(raw: string): { data: Record<string, string | string[]>; content: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, content: raw };
  const data: Record<string, string | string[]> = {};
  let listKey: string | null = null;
  for (const line of m[1].split(/\r?\n/)) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      (data[listKey] as string[]).push(unquote(item[1]));
      continue;
    }
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) continue;
    if (kv[2] === "") {
      listKey = kv[1];
      data[listKey] = [];
    } else {
      listKey = null;
      data[kv[1]] = unquote(kv[2]);
    }
  }
  return { data, content: raw.slice(m[0].length) };
}

function readLessonFile(moduleSlug: string, file: string) {
  const raw = fs.readFileSync(path.join(MODULES_DIR, moduleSlug, "lessons", file), "utf8");
  const parsed = parseFrontMatter(raw);
  const id = file.replace(/\.md$/, "");
  const m = id.match(/^w(\d+)-l(\d+)-(.*)$/)!;
  const data = parsed.data;
  const summary: LessonSummary = {
    id,
    key: `${moduleSlug}/${id}`,
    moduleSlug,
    week: Number(data.week ?? m[1]),
    lesson: Number(data.lesson ?? m[2]),
    title: String(data.title ?? m[3].replace(/-/g, " ")),
    objectives: Array.isArray(data.objectives) ? data.objectives.map(String) : [],
  };
  return { summary, body: parsed.content };
}

export function getLessons(moduleSlug: string): LessonSummary[] {
  return lessonFiles(moduleSlug)
    .map((f) => readLessonFile(moduleSlug, f).summary)
    .sort((a, b) => a.week - b.week || a.lesson - b.lesson);
}

function syllabusText(moduleSlug: string): string {
  const dir = path.join(MODULES_DIR, moduleSlug);
  if (!fs.existsSync(dir)) return "";
  return fs
    .readdirSync(dir)
    .filter((f) => /^syllabus.*\.md$/.test(f))
    .sort()
    .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
    .join("\n\n");
}

export function getWeeks(moduleSlug: string): Week[] {
  const lessons = getLessons(moduleSlug);
  const text = syllabusText(moduleSlug);
  const titles = new Map<number, string>();
  for (const m of text.matchAll(/^#{2,4}\s*Week\s+(\d+)\s*[:.\-–]?\s*(.*)$/gm)) {
    titles.set(Number(m[1]), m[2].trim());
  }
  const labs = new Map<number, string>();
  for (const m of text.matchAll(/^(?:[-*]\s*)?(?:\*\*|#{2,4}\s*)Lab\s*w?(\d+)\s*[:.]\s*(.+)$/gm)) {
    const title = m[2].split("**")[0].replace(/\.$/, "").trim();
    if (!labs.has(Number(m[1]))) labs.set(Number(m[1]), title);
  }
  const byWeek = new Map<number, LessonSummary[]>();
  for (const l of lessons) {
    if (!byWeek.has(l.week)) byWeek.set(l.week, []);
    byWeek.get(l.week)!.push(l);
  }
  return [...byWeek.keys()]
    .sort((a, b) => a - b)
    .map((n) => ({
      number: n,
      title: titles.get(n) ?? "",
      lab: labs.get(n) ?? null,
      lessons: byWeek.get(n)!,
    }));
}

function loadSources(moduleSlug: string): Map<string, Source> {
  const dir = path.join(MODULES_DIR, moduleSlug);
  const map = new Map<string, Source>();
  if (!fs.existsSync(dir)) return map;
  for (const f of fs.readdirSync(dir).filter((f) => /^sources.*\.json$/.test(f))) {
    try {
      const list = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as Source[];
      for (const s of list) if (s?.id) map.set(s.id, s);
    } catch {
      // A source file that fails to parse is skipped; lessons still render.
    }
  }
  return map;
}

export function getLesson(moduleSlug: string, lessonId: string): Lesson | null {
  const file = `${lessonId}.md`;
  if (!lessonFiles(moduleSlug).includes(file)) return null;
  const { summary, body } = readLessonFile(moduleSlug, file);

  const sections: Section[] = [];
  for (const part of body.split(/^## /m).slice(1)) {
    const nl = part.indexOf("\n");
    sections.push({
      heading: part.slice(0, nl === -1 ? undefined : nl).trim(),
      body: nl === -1 ? "" : part.slice(nl + 1).trim(),
    });
  }

  const all = loadSources(moduleSlug);
  const cited = sections.find((s) => /^sources/i.test(s.heading))?.body ?? "";
  const tokens = new Set(cited.split(/[^A-Za-z0-9_.\-]+/).filter(Boolean));
  const sources = [...all.values()].filter((s) => tokens.has(s.id));

  return { ...summary, sections, sources };
}

export function getAllLessons(): LessonSummary[] {
  return MODULES.flatMap((m) => getLessons(m.slug));
}

export function getCourse() {
  return MODULES.map((m) => {
    const weeks = getWeeks(m.slug);
    const lessons = weeks.flatMap((w) => w.lessons);
    return { ...m, weeks: weeks.length, lessonKeys: lessons.map((l) => l.key) };
  }).filter((m) => m.lessonKeys.length > 0);
}

export function getNeighbours(key: string) {
  const all = getAllLessons();
  const i = all.findIndex((l) => l.key === key);
  return { prev: i > 0 ? all[i - 1] : null, next: i >= 0 && i < all.length - 1 ? all[i + 1] : null };
}

export type Finding = {
  id: string;
  finding: string;
  area: string;
  subfield: string;
  status: string;
  summary: string;
  evidence_read: boolean;
  evidence_url?: string;
  original?: { citation?: string; doi?: string };
};

export function getFindings(): Finding[] {
  const file = path.join(LIBRARY, "replication", "replication-status.json");
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8")) as Finding[];
}

// ---------------------------------------------------------------------------
// Finished lessons. These live in content/modules/<module>/<lesson>.md with a
// sidecar <lesson>.json for the quiz, flashcards and reflection prompt. A
// lesson without these files falls back to its research brief.
// ---------------------------------------------------------------------------

const CONTENT_DIR = path.join(process.cwd(), "content", "modules");

export type Segment =
  | { type: "md"; text: string }
  | { type: "viz"; name: string; props: Record<string, unknown> }
  | { type: "study"; data: StudyCardData }
  | { type: "myth"; myth: string; fact: string }
  | { type: "check"; data: QuizQuestion }
  | { type: "note"; title: string; text: string };

export type StudyCardData = {
  who: string;
  year: string;
  title: string;
  method: string;
  sample: string;
  result: string;
  status: "replicated" | "mixed" | "failed" | "disputed" | "not-tested";
  statusNote: string;
  href?: string;
};

export type QuizQuestion = {
  id: string;
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

export type LessonData = {
  quiz: QuizQuestion[];
  written?: { prompt: string; guidance: string };
  cards: { id: string; front: string; back: string }[];
  reflection?: string;
  deeper?: { kind: string; title: string; url?: string; why: string }[];
};

export type FinishedLesson = LessonSummary & {
  minutes: number;
  summary: string;
  segments: Segment[];
  data: LessonData;
  sources: Source[];
};

const BLOCK = /^```(viz|study|myth|check|note)[ \t]*([^\n]*)\n([\s\S]*?)\n```[ \t]*$/gm;

function parseSegments(body: string, file: string): Segment[] {
  const out: Segment[] = [];
  let last = 0;
  for (const m of body.matchAll(BLOCK)) {
    const before = body.slice(last, m.index).trim();
    if (before) out.push({ type: "md", text: before });
    last = m.index + m[0].length;
    const [, kind, info, inner] = m;
    try {
      if (kind === "viz") {
        out.push({ type: "viz", name: info.trim() || inner.trim(), props: info.trim() && inner.trim() ? JSON.parse(inner) : {} });
      } else if (kind === "study") {
        out.push({ type: "study", data: JSON.parse(inner) });
      } else if (kind === "check") {
        out.push({ type: "check", data: JSON.parse(inner) });
      } else if (kind === "myth") {
        const myth = inner.match(/^Myth:\s*([\s\S]*?)\nFact:/m)?.[1]?.trim() ?? "";
        const fact = inner.match(/^Fact:\s*([\s\S]*)$/m)?.[1]?.trim() ?? "";
        out.push({ type: "myth", myth, fact });
      } else {
        out.push({ type: "note", title: info.trim(), text: inner.trim() });
      }
    } catch (e) {
      throw new Error(`Bad ${kind} block in ${file}: ${(e as Error).message}`);
    }
  }
  const rest = body.slice(last).trim();
  if (rest) out.push({ type: "md", text: rest });
  return out;
}

export function hasFinishedLesson(moduleSlug: string, lessonId: string) {
  return fs.existsSync(path.join(CONTENT_DIR, moduleSlug, `${lessonId}.md`));
}

export function getLessonData(moduleSlug: string, lessonId: string): LessonData | null {
  const file = path.join(CONTENT_DIR, moduleSlug, `${lessonId}.json`);
  if (!fs.existsSync(file)) return null;
  const data = JSON.parse(fs.readFileSync(file, "utf8")) as Partial<LessonData>;
  return { quiz: data.quiz ?? [], cards: data.cards ?? [], written: data.written, reflection: data.reflection, deeper: data.deeper };
}

export function getFinishedLesson(moduleSlug: string, lessonId: string): FinishedLesson | null {
  if (!hasFinishedLesson(moduleSlug, lessonId)) return null;
  const brief = getLesson(moduleSlug, lessonId);
  if (!brief) return null;
  const file = path.join(CONTENT_DIR, moduleSlug, `${lessonId}.md`);
  const { data, content } = parseFrontMatter(fs.readFileSync(file, "utf8"));
  return {
    id: brief.id,
    key: brief.key,
    moduleSlug,
    week: brief.week,
    lesson: brief.lesson,
    title: typeof data.title === "string" ? data.title : brief.title,
    objectives: Array.isArray(data.objectives) && data.objectives.length ? data.objectives : brief.objectives,
    minutes: Number(data.minutes) || 35,
    summary: typeof data.summary === "string" ? data.summary : "",
    segments: parseSegments(content, file),
    data: getLessonData(moduleSlug, lessonId) ?? { quiz: [], cards: [] },
    sources: brief.sources,
  };
}

export function getFinishedKeys(): Set<string> {
  const keys = new Set<string>();
  if (!fs.existsSync(CONTENT_DIR)) return keys;
  for (const mod of fs.readdirSync(CONTENT_DIR)) {
    const dir = path.join(CONTENT_DIR, mod);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir)) if (f.endsWith(".md")) keys.add(`${mod}/${f.replace(/\.md$/, "")}`);
  }
  return keys;
}
