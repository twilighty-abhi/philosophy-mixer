// Prints what is saved for offline study: counts and sizes per kind, then the
// cited papers that still have no offline copy, grouped by module, most cited
// first. Reads the same files as the app's Offline library page.
//
// Usage: node scripts/offline/status.mjs [--all] [--module 03-cognition]
//   --all       list every missing paper (default: the 12 most cited per module)
//   --module    only that module
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const OFF = path.join(root, "offline");
const args = process.argv.slice(2);
const showAll = args.includes("--all");
const onlyModule = args.includes("--module") ? args[args.indexOf("--module") + 1] : null;
const PER_MODULE = 12;

const read = (f) => {
  try {
    return fs.readFileSync(f, "utf8");
  } catch {
    return null;
  }
};
const readJson = (f) => {
  const t = read(f);
  if (t === null) return { missing: true };
  try {
    return { json: JSON.parse(t) };
  } catch (e) {
    return { error: e.message };
  }
};
const size = (f) => {
  try {
    return fs.statSync(f).size;
  } catch {
    return 0;
  }
};
const fmt = (n) =>
  n < 1024 * 1024 ? `${Math.max(n ? 1 : 0, Math.round(n / 1024))} KB` : n < 1024 ** 3 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${(n / 1024 ** 3).toFixed(2)} GB`;
const normDoi = (d) => (typeof d === "string" ? d.trim().toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, "").replace(/^doi:\s*/, "") : "");

function listFiles(dir, depth = 2) {
  const out = [];
  const walk = (d, left) => {
    let names = [];
    try {
      names = fs.readdirSync(d, { withFileTypes: true });
    } catch {
      return;
    }
    for (const n of names) {
      if (n.name.startsWith(".")) continue;
      const full = path.join(d, n.name);
      if (n.isDirectory() && left > 0) walk(full, left - 1);
      else if (n.isFile()) out.push(full);
    }
  };
  walk(dir, depth);
  return out;
}

function entriesOf(json) {
  let arr = [];
  if (Array.isArray(json)) arr = json;
  else if (json && typeof json === "object") {
    const k = Object.keys(json).find((k) => Array.isArray(json[k]) && json[k].some((x) => x && typeof x === "object"));
    arr = k ? json[k] : Object.values(json).filter((v) => v && typeof v === "object" && !Array.isArray(v));
  }
  const out = [];
  for (const e of arr) {
    if (!e || typeof e !== "object") continue;
    const nest = ["lectures", "files", "items", "entries", "parts", "episodes", "chapters", "downloads"].find(
      (k) => Array.isArray(e[k]) && e[k].some((x) => x && typeof x === "object"),
    );
    if (nest) for (const c of e[nest]) out.push({ ...e, [nest]: undefined, title: undefined, course: e.course ?? e.title, ...c });
    else out.push(e);
  }
  return out;
}

const FILE_KEYS = ["file", "path", "local", "local_path", "localPath", "saved_as", "savedAs", "filename", "file_name", "fileName", "pdf", "output", "dest"];
function fileOf(dir, e) {
  const v = FILE_KEYS.map((k) => e[k]).find((x) => typeof x === "string" && x.trim() && !/^https?:/i.test(x));
  if (!v) return null;
  for (const c of [path.join(dir, v), path.join(OFF, v), path.join(root, v), path.join(dir, path.basename(v))]) {
    const full = path.resolve(c);
    if (full.startsWith(OFF + path.sep) && size(full) > 0) return full;
  }
  return null;
}

function lectureKind(kind, file) {
  const k = String(kind ?? "").toLowerCase();
  const ext = path.extname(file ?? "").slice(1).toLowerCase();
  if (/^site|website/.test(k)) return "notes";
  if (/audio|mp3|podcast/.test(k) || ["mp3", "m4a", "aac", "ogg", "opus", "wav", "flac"].includes(ext)) return "audio";
  if (/transcript|caption|subtitle/.test(k) || ["vtt", "srt", "txt", "html"].includes(ext)) return "transcripts";
  return "notes";
}

// ---- library: cited sources ----
const modulesDir = path.join(root, "library", "modules");
const modules = fs.existsSync(modulesDir) ? fs.readdirSync(modulesDir).filter((m) => fs.statSync(path.join(modulesDir, m)).isDirectory()).sort() : [];
const sources = new Map();
for (const mod of modules) {
  const dir = path.join(modulesDir, mod);
  // The lessons whose brief lists each id in its Sources section.
  const briefCites = new Map();
  for (const f of listFiles(path.join(dir, "lessons"), 0).filter((f) => f.endsWith(".md"))) {
    const lesson = path.basename(f).match(/^w(\d+)-l(\d+)/);
    if (!lesson) continue;
    const sec = (read(f) ?? "").split(/^## /m).find((p) => /^sources/i.test(p)) ?? "";
    for (const tok of new Set(sec.split(/[^A-Za-z0-9_.-]+/).filter(Boolean))) {
      if (!briefCites.has(tok)) briefCites.set(tok, []);
      briefCites.get(tok).push(`${mod}:w${Number(lesson[1])}-l${Number(lesson[2])}`);
    }
  }
  for (const f of fs.readdirSync(dir).filter((f) => /^sources.*\.json$/.test(f))) {
    const { json } = readJson(path.join(dir, f));
    for (const s of Array.isArray(json) ? json : (json?.sources ?? [])) {
      if (!s || (!s.id && !s.title)) continue;
      const doi = normDoi(s.doi);
      const directPdf = !doi && /\.pdf($|\?)/i.test(s.url ?? "");
      if (!doi && !directPdf) continue;
      const key = doi || `${mod}:${s.id}`;
      // Distinct lessons citing it, counted the way the Offline library page counts them.
      const lessonsField = Array.isArray(s.lessons) ? s.lessons.join(", ") : String(s.lessons ?? "");
      const lessons = [
        ...[...lessonsField.matchAll(/w\s*(\d+)\s*[-.]\s*l\s*(\d+)/gi)].map((m) => `${mod}:w${Number(m[1])}-l${Number(m[2])}`),
        ...(briefCites.get(s.id) ?? []),
      ];
      const prev = sources.get(key);
      if (!prev) sources.set(key, { key, doi, id: s.id, title: s.title ?? s.id, authors: s.authors ?? "", year: s.year ?? "", modules: [mod], lessons: new Set(lessons) });
      else {
        if (!prev.modules.includes(mod)) prev.modules.push(mod);
        for (const l of lessons) prev.lessons.add(l);
      }
    }
  }
}

for (const s of sources.values()) s.cites = s.lessons.size;

// ---- papers ----
const log = new Map();
for (const line of (read(path.join(OFF, "papers-log.jsonl")) ?? "").split("\n")) {
  if (!line.trim()) continue;
  try {
    const r = JSON.parse(line);
    if (!r.key) continue;
    const prev = log.get(r.key);
    if (prev?.status === "saved" && r.status !== "saved" && size(path.join(OFF, "papers", prev.file ?? "")) > 0) continue;
    log.set(r.key, r);
  } catch {
    // a line being written
  }
}
const kinds = { papers: [], books: [], "reference pages": [], transcripts: [], notes: [], audio: [] };
const claimed = new Set();
const addFile = (kind, full, bytes) => {
  if (!full || claimed.has(full)) return;
  claimed.add(full);
  kinds[kind].push({ full, bytes: bytes || size(full) });
};
const savedKeys = new Set();
for (const r of log.values()) {
  if (r.status !== "saved" || !r.file) continue;
  const full = path.join(OFF, "papers", r.file);
  if (size(full) > 0) {
    savedKeys.add(r.key);
    addFile("papers", full);
  }
}
const SKIP = /^(manifest\.json|urls\.json|.*\.jsonl|.*\.log|.*\.md|.*\.part|.*\.tmp|.*\.crdownload)$/i;
const byDoiFile = new Map([...sources.values()].filter((s) => s.doi).map((s) => [s.doi.replace(/[^a-z0-9._-]+/gi, "_").slice(0, 120).toLowerCase(), s]));
let papersByHand = 0;
for (const f of listFiles(path.join(OFF, "papers"), 1)) {
  if (claimed.has(f) || SKIP.test(path.basename(f))) continue;
  const s = byDoiFile.get(path.basename(f, path.extname(f)).toLowerCase());
  if (s) savedKeys.add(s.key);
  papersByHand++;
  addFile("papers", f);
}

// ---- books, web pages, lectures ----
const manifestNotes = [];
const notSaved = { books: 0, "reference pages": 0, lectures: 0 };
function manifest(rel, onEntry) {
  const r = readJson(path.join(OFF, rel));
  if (r.missing) return manifestNotes.push(`offline/${rel}: not there yet`);
  if (r.error) return manifestNotes.push(`offline/${rel}: could not be read (${r.error})`);
  const list = entriesOf(r.json);
  manifestNotes.push(`offline/${rel}: ${list.length} entries`);
  for (const e of list) onEntry(e);
}
manifest("books/manifest.json", (e) => {
  const f = fileOf(path.join(OFF, "books"), e);
  if (f) addFile("books", f);
  else notSaved.books++;
});
for (const f of listFiles(path.join(OFF, "books"), 2)) {
  if (!SKIP.test(path.basename(f)) && /\.(pdf|epub|mobi|azw3|djvu|html?|txt)$/i.test(f)) addFile("books", f);
}
manifest("web/manifest.json", (e) => {
  const f = fileOf(path.join(OFF, "web"), e);
  if (f) addFile("reference pages", f);
  else notSaved["reference pages"]++;
});
manifest("lectures/manifest.json", (e) => {
  const f = fileOf(path.join(OFF, "lectures"), e);
  // A saved course website counts with its whole folder (the manifest gives its size).
  const site = /^site|website/i.test(String(e.kind ?? ""));
  if (f) addFile(lectureKind(e.kind ?? e.type ?? e.format, f), f, site ? Number(e.size ?? e.size_bytes) || 0 : 0);
  else notSaved.lectures++;
});
// Files the lecture manifest does not list yet. A saved course website
// (a folder with an index.html) counts once, as notes, not file by file.
const siteSeen = new Set();
for (const f of listFiles(path.join(OFF, "lectures"), 3)) {
  const rel = path.relative(path.join(OFF, "lectures"), f).split(path.sep);
  if (rel.length >= 3) {
    const site = path.join(OFF, "lectures", rel[0], rel[1]);
    if (siteSeen.has(site) || fs.existsSync(path.join(site, "index.html"))) {
      if (!siteSeen.has(site)) {
        siteSeen.add(site);
        if (!claimed.has(path.join(site, "index.html"))) addFile("notes", path.join(site, "index.html"));
      }
      continue;
    }
  }
  if (SKIP.test(path.basename(f)) || /^(robots|readme|license)\b/i.test(path.basename(f))) continue;
  if (/\.(pdf|txt|vtt|srt|html?|mp3|m4a|ogg|opus|wav|flac|aac)$/i.test(f)) addFile(lectureKind(rel.length >= 3 ? rel[1] : "", f), f);
}

// ---- report ----
console.log("Offline library (offline/)\n");
let total = 0;
let count = 0;
for (const [k, files] of Object.entries(kinds)) {
  const bytes = files.reduce((n, f) => n + f.bytes, 0);
  total += bytes;
  count += files.length;
  console.log(`  ${k.padEnd(18)} ${String(files.length).padStart(5)}   ${fmt(bytes).padStart(9)}`);
}
console.log(`  ${"total".padEnd(18)} ${String(count).padStart(5)}   ${fmt(total).padStart(9)}`);
if (papersByHand) console.log(`\n  ${papersByHand} paper file(s) in offline/papers were added by hand.`);
const ns = Object.entries(notSaved).filter(([, n]) => n > 0);
if (ns.length) console.log(`  Listed in a manifest but not saved: ${ns.map(([k, n]) => `${n} ${k}`).join(", ")}.`);
console.log(`\n  ${manifestNotes.join("\n  ")}`);

const missing = [...sources.values()].filter((s) => !savedKeys.has(s.key));
const status = (s) => log.get(s.key)?.status ?? "not-checked";
const counts = { "no-open-copy": 0, "open-copy-not-fetched": 0, "not-checked": 0 };
for (const s of missing) counts[status(s)] = (counts[status(s)] ?? 0) + 1;
console.log(
  `\nCited papers: ${sources.size} with a DOI or PDF link, ${sources.size - missing.length} saved, ${missing.length} missing` +
    ` (${counts["no-open-copy"]} no free legal copy, ${counts["open-copy-not-fetched"]} free copy not fetched, ${counts["not-checked"]} not checked yet).`,
);

const TAG = { "no-open-copy": "paywalled", "open-copy-not-fetched": "retry", "not-checked": "unchecked" };
for (const mod of modules) {
  if (onlyModule && mod !== onlyModule) continue;
  const list = missing.filter((s) => s.modules.includes(mod)).sort((a, b) => b.cites - a.cites || String(a.title).localeCompare(String(b.title)));
  if (list.length === 0) continue;
  console.log(`\n${mod}  (${list.length} missing)`);
  for (const s of showAll ? list : list.slice(0, PER_MODULE)) {
    const who = String(s.authors).split(/[,&]/)[0].trim();
    const head = [who, s.year && `(${s.year})`].filter(Boolean).join(" ");
    console.log(`  ${String(s.cites).padStart(3)}x  ${TAG[status(s)].padEnd(9)}  ${head ? `${head}. ` : ""}${String(s.title).slice(0, 90)}${s.doi ? `  doi:${s.doi}` : ""}`);
  }
  if (!showAll && list.length > PER_MODULE) console.log(`  … ${list.length - PER_MODULE} more (use --all)`);
}
console.log(
  "\nTo add a paper you have a copy of, save it as offline/papers/<DOI with / and other symbols as _>.pdf, for example\n" +
    "offline/papers/10.1037_a0037559.pdf. See OFFLINE.md.",
);
