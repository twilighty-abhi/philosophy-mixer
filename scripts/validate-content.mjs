// Checks every finished lesson in content/modules: block syntax, quiz and card
// data, visual names, and that a research brief exists for it.
// Usage: node scripts/validate-content.mjs [module-folder ...]
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const contentDir = path.join(root, "content", "modules");
const libraryDir = path.join(root, "library", "modules");
const vizDir = path.join(root, "src", "components", "viz");
const only = process.argv.slice(2);

const vizNames = new Set(["bars"]);
function scanRegistry(file) {
  const text = fs.readFileSync(file, "utf8");
  const start = text.indexOf("= {");
  if (start === -1) return;
  for (const m of text.slice(start).matchAll(/^\s*"([a-z0-9-]+)"\s*:/gm)) vizNames.add(m[1]);
}
for (const f of fs.readdirSync(vizDir)) {
  const full = path.join(vizDir, f);
  if (/^m\d\d\.tsx$/.test(f)) scanRegistry(full);
  else if (/^m\d\d$/.test(f)) for (const g of fs.readdirSync(full).filter((g) => /^unit-.*\.tsx$/.test(g))) scanRegistry(path.join(full, g));
}

const STATUSES = new Set(["replicated", "mixed", "failed", "disputed", "not-tested"]);
const BLOCK = /^```(\w+)[ \t]*([^\n]*)\n([\s\S]*?)\n```[ \t]*$/gm;
const errors = [];
const warn = [];
let lessons = 0;

function checkQuestion(q, where) {
  if (!q || typeof q.q !== "string" || !Array.isArray(q.options) || q.options.length < 2) return errors.push(`${where}: question needs q and at least 2 options`);
  if (typeof q.id !== "string") errors.push(`${where}: question needs an id`);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) errors.push(`${where}: answer index out of range`);
  if (typeof q.explain !== "string" || q.explain.length < 20) errors.push(`${where}: explain is missing or too short`);
}

for (const mod of fs.existsSync(contentDir) ? fs.readdirSync(contentDir).sort() : []) {
  if (only.length && !only.includes(mod)) continue;
  const dir = path.join(contentDir, mod);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort()) {
    lessons++;
    const id = f.replace(/\.md$/, "");
    const where = `${mod}/${id}`;
    if (!fs.existsSync(path.join(libraryDir, mod, "lessons", f))) errors.push(`${where}: no research brief with this file name in library/modules/${mod}/lessons`);
    const text = fs.readFileSync(path.join(dir, f), "utf8");
    const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (!fm) errors.push(`${where}: missing front matter`);
    else for (const k of ["title", "minutes", "summary"]) if (!new RegExp(`^${k}:\\s*\\S`, "m").test(fm[1])) errors.push(`${where}: front matter needs ${k}`);
    const body = fm ? text.slice(fm[0].length) : text;
    const words = body.replace(BLOCK, " ").split(/\s+/).filter(Boolean).length;
    if (words < 700) errors.push(`${where}: only ${words} words of prose (minimum 700)`);
    if (words > 2200) warn.push(`${where}: ${words} words of prose (aim for 1,000 to 1,800)`);
    if (/—/.test(body)) warn.push(`${where}: contains an em dash`);
    let viz = 0, study = 0, check = 0;
    for (const m of body.matchAll(BLOCK)) {
      const [, kind, info, inner] = m;
      try {
        if (kind === "viz") {
          viz++;
          const name = info.trim() || inner.trim();
          if (!vizNames.has(name)) errors.push(`${where}: visual "${name}" is not registered`);
          if (info.trim()) JSON.parse(inner);
        } else if (kind === "study") {
          study++;
          const d = JSON.parse(inner);
          for (const k of ["who", "year", "title", "method", "sample", "result", "status", "statusNote"]) if (typeof d[k] !== "string" || !d[k]) errors.push(`${where}: study card missing ${k}`);
          if (!STATUSES.has(d.status)) errors.push(`${where}: study status "${d.status}" is not valid`);
        } else if (kind === "check") {
          check++;
          checkQuestion(JSON.parse(inner), `${where} (check)`);
        } else if (kind === "myth") {
          if (!/^Myth:/m.test(inner) || !/^Fact:/m.test(inner)) errors.push(`${where}: myth block needs Myth: and Fact: lines`);
        } else if (kind !== "note") {
          errors.push(`${where}: unknown block type "${kind}"`);
        }
      } catch (e) {
        errors.push(`${where}: bad ${kind} block (${e.message})`);
      }
    }
    if (viz < 1) errors.push(`${where}: needs at least one visual`);
    if (check < 1) warn.push(`${where}: no quick check in the body`);
    if (study < 1) warn.push(`${where}: no study card`);
    const jsonFile = path.join(dir, `${id}.json`);
    if (!fs.existsSync(jsonFile)) { errors.push(`${where}: missing ${id}.json`); continue; }
    let data;
    try { data = JSON.parse(fs.readFileSync(jsonFile, "utf8")); } catch (e) { errors.push(`${where}: ${id}.json does not parse (${e.message})`); continue; }
    if (!Array.isArray(data.quiz) || data.quiz.length < 4) errors.push(`${where}: quiz needs at least 4 questions`);
    (data.quiz ?? []).forEach((q, i) => checkQuestion(q, `${where} (quiz ${i + 1})`));
    const qids = (data.quiz ?? []).map((q) => q.id);
    if (new Set(qids).size !== qids.length) errors.push(`${where}: duplicate quiz ids`);
    const answers = (data.quiz ?? []).map((q) => q.answer);
    if (answers.length >= 4 && new Set(answers).size === 1) errors.push(`${where}: every quiz answer is in the same position`);
    if (!data.written?.prompt || !data.written?.guidance) errors.push(`${where}: written question needs prompt and guidance`);
    if (!Array.isArray(data.cards) || data.cards.length < 5 || data.cards.length > 10) errors.push(`${where}: needs 5 to 10 flashcards`);
    const cids = (data.cards ?? []).map((c) => c.id);
    if (new Set(cids).size !== cids.length) errors.push(`${where}: duplicate card ids`);
    for (const c of data.cards ?? []) if (!c.id || !c.front || !c.back) errors.push(`${where}: a flashcard is missing id, front or back`);
    if (!data.reflection) errors.push(`${where}: missing reflection prompt`);
    if (!Array.isArray(data.deeper) || data.deeper.length < 1) errors.push(`${where}: missing go-deeper list`);
    for (const d of data.deeper ?? []) if (!d.kind || !d.title || !d.why) errors.push(`${where}: a go-deeper item is missing kind, title or why`);
  }
}

for (const w of warn) console.log(`warning  ${w}`);
for (const e of errors) console.log(`ERROR    ${e}`);
console.log(`\n${lessons} finished lessons checked: ${errors.length} errors, ${warn.length} warnings.`);
process.exit(errors.length ? 1 : 0);
