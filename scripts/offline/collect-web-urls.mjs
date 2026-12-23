// Collects the unique web page URLs cited by the library and the finished lessons.
// Usage: node scripts/offline/collect-web-urls.mjs  -> writes offline/web/urls.json
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
export const EXCLUDED_HOSTS = [
  "openstax.org", "nobaproject.com", // decision 6: never fetched
  "youtube.com", "youtu.be", "ted.com", "coursera.org", // video
  "openlibrary.org", // catalogue
  "ocw.mit.edu", "oyc.yale.edu", "thecrashcourse.com", // lectures: another agent
];
const hostOf = (u) => new URL(u).hostname.replace(/^www\./, "");
const excluded = (h) => EXCLUDED_HOSTS.some((x) => h === x || h.endsWith("." + x));
const norm = (u) => { const x = new URL(u.trim()); x.hash = ""; return x.toString(); };

const map = new Map();
function add(url, title, cite) {
  if (!url || !/^https?:\/\//i.test(url)) return;
  let u; try { u = norm(url); } catch { return; }
  const host = hostOf(u);
  if (host === "doi.org" || host === "dx.doi.org") return;
  if (excluded(host)) return;
  if (!map.has(u)) map.set(u, { url: u, host, title: "", cited_by: [] });
  const e = map.get(u);
  if (title && (!e.title || e.title.length < title.length)) e.title = title;
  if (!e.cited_by.includes(cite)) e.cited_by.push(cite);
}

const lib = path.join(root, "library", "modules");
for (const mod of fs.readdirSync(lib).sort()) {
  const dir = path.join(lib, mod);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir).filter((f) => /^sources.*\.json$/.test(f))) {
    for (const s of JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"))) {
      if (s.doi || !s.url) continue;
      add(s.url, s.title, "module:" + mod);
    }
  }
}
const con = path.join(root, "content", "modules");
for (const mod of fs.readdirSync(con).sort()) {
  const dir = path.join(con, mod);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const d = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    for (const e of d.deeper || []) add(e.url, e.title, "lesson:" + mod + "/" + f.replace(/\.json$/, ""));
  }
}
const out = [...map.values()].sort((a, b) => a.host.localeCompare(b.host) || a.url.localeCompare(b.url));
fs.mkdirSync(path.join(root, "offline", "web"), { recursive: true });
fs.writeFileSync(path.join(root, "offline", "web", "urls.json"), JSON.stringify(out, null, 1));
const counts = {}; for (const e of out) counts[e.host] = (counts[e.host] || 0) + 1;
console.log(out.length, "urls"); console.log(Object.entries(counts).sort((a, b) => b[1] - a[1]));
