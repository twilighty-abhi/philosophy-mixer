// Writes offline/SAVE-THESE-PAPERS.html: the cited papers that have a free legal
// copy somewhere, but whose host refused the automated download. Open the page
// in a browser while online, follow each link, save the PDF, and move it into
// offline/papers/ under the file name shown.
//
// Usage: node scripts/offline/make-save-list.mjs
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const logFile = path.join(root, "offline", "papers-log.jsonl");
const papersDir = path.join(root, "offline", "papers");
const latest = new Map();
for (const line of fs.readFileSync(logFile, "utf8").split("\n").filter(Boolean)) {
  try {
    const r = JSON.parse(line);
    latest.set(r.key, r);
  } catch {}
}

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const fileName = (r) => `${(r.doi || r.id).replace(/[^a-z0-9._-]+/gi, "_").slice(0, 120)}.pdf`;

const MODULES = {
  "00-orientation": "0 Orientation", "01-foundations": "1 Foundations", "02-brain-biology": "2 Brain and biology",
  "03-cognition": "3 Cognition", "04-judgment-decisions": "4 Judgment and decisions", "05-emotion-motivation": "5 Emotion and motivation",
  "06-development-personality": "6 Development and personality", "07-social-psychology": "7 Social psychology",
  "08-influence-persuasion": "8 Influence, persuasion and manipulation", "09-mental-health": "9 Mental health",
  "10-philosophy-of-mind": "10 Philosophy of mind", "11-philosophy-living-thinking": "11 Philosophy for living and thinking",
  "12-capstone": "12 Capstone", "13-additional-topics": "13 Additional topics",
};

const wanted = [...latest.values()].filter(
  (r) => r.status === "open-copy-not-fetched" && r.doi && !fs.existsSync(path.join(papersDir, fileName(r))),
);
const byModule = new Map();
for (const r of wanted) {
  const m = (r.modules ?? [])[0] ?? "other";
  if (!byModule.has(m)) byModule.set(m, []);
  byModule.get(m).push(r);
}

let body = "";
for (const m of [...byModule.keys()].sort()) {
  const rows = byModule.get(m).sort((a, b) => String(a.authors ?? "").localeCompare(String(b.authors ?? "")));
  body += `<h2>${esc(MODULES[m] ?? m)} <small>(${rows.length})</small></h2><ol>`;
  for (const r of rows) {
    const scholar = `https://scholar.google.com/scholar?q=${encodeURIComponent(r.title ?? r.doi)}`;
    body += `<li><label><input type="checkbox"> <strong>${esc(r.authors ?? "")}${r.year ? ` (${esc(r.year)})` : ""}.</strong> ${esc(r.title ?? r.doi)}</label>
<div class="links"><a href="https://doi.org/${esc(r.doi)}" target="_blank" rel="noreferrer">Publisher page</a> · <a href="${scholar}" target="_blank" rel="noreferrer">Find the free version</a> · save as <code>${esc(fileName(r))}</code></div></li>`;
  }
  body += "</ol>";
}

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Papers to save yourself</title>
<style>body{font:16px/1.55 system-ui,sans-serif;max-width:52rem;margin:2rem auto;padding:0 1rem;color:#1c1a17;background:#f8f6f1}
h1{font-size:1.6rem}h2{margin-top:2rem;font-size:1.15rem;border-bottom:1px solid #ddd;padding-bottom:.3rem}small{color:#666;font-weight:400}
li{margin:.8rem 0}.links{font-size:.9rem;color:#555;margin-left:1.5rem}code{background:#eee;padding:.1em .35em;border-radius:4px;font-size:.85em}
a{color:#2f5d8a}@media(prefers-color-scheme:dark){body{background:#101114;color:#ece9e3}code{background:#2b2e34}a{color:#8fbbe6}.links,small{color:#aaa}h2{border-color:#333}}</style>
<h1>Papers to save yourself (${wanted.length})</h1>
<p>Each of these papers has a free, legal copy listed in an open-access index, but its host refused an automated download. While you are online:</p>
<ol><li>Open a link. "Publisher page" often has a free PDF button; "Find the free version" searches for the open copy (look for a PDF link on the right of a result).</li>
<li>Save the PDF.</li><li>Move it into the <code>offline/papers/</code> folder of the project, using the file name shown. The app will list it on the Offline page straight away.</li></ol>
<p>Only save copies that are offered freely by the publisher, the author or a repository. Tick the box as you go; ticks are not saved if you close the page.</p>
${body || "<p>Nothing left to save.</p>"}
</html>`;
fs.writeFileSync(path.join(root, "offline", "SAVE-THESE-PAPERS.html"), html);
console.log(`${wanted.length} papers listed in offline/SAVE-THESE-PAPERS.html`);
