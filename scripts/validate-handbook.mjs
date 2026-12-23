#!/usr/bin/env node
// Checks content/handbook/entries.json and categories.json.
// Usage: node scripts/validate-handbook.mjs
// Exits with code 1 if there are errors. Warnings (style) do not fail the run.

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIR = path.join(ROOT, "content", "handbook");
const MODULES = path.join(ROOT, "library", "modules");
const FINDINGS = path.join(ROOT, "library", "replication", "replication-status.json");

const KINDS = new Set([
  "effect",
  "bias",
  "heuristic",
  "model",
  "theory",
  "law",
  "paradox",
  "fallacy",
  "thought-experiment",
  "technique",
  "principle",
]);
const STATUSES = new Set(["replicated", "mixed", "failed", "disputed", "not-tested"]);
const REQUIRED = ["id", "name", "kind", "category", "oneLine", "explanation", "example", "evidence", "related", "lessons"];
const OPTIONAL_TEXT = ["watchFor", "counter", "origin"];
const KNOWN = new Set([...REQUIRED, ...OPTIONAL_TEXT, "aka"]);

const errors = [];
const warnings = [];
const err = (id, msg) => errors.push(`${id}: ${msg}`);
const warn = (id, msg) => warnings.push(`${id}: ${msg}`);

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    console.error(`Cannot read ${path.relative(ROOT, file)}: ${e.message}`);
    process.exit(1);
  }
}

const categories = readJson(path.join(DIR, "categories.json"));
const entries = readJson(path.join(DIR, "entries.json"));
const findings = fs.existsSync(FINDINGS) ? readJson(FINDINGS) : [];
const findingStatus = new Map(findings.map((f) => [f.id, f.status]));

if (!Array.isArray(categories)) err("categories.json", "must be an array");
const categoryIds = new Set();
for (const c of categories) {
  if (!c.id || !c.name || !c.description) err(`category ${c.id ?? "?"}`, "needs id, name and description");
  if (categoryIds.has(c.id)) err(`category ${c.id}`, "duplicate id");
  categoryIds.add(c.id);
}

if (!Array.isArray(entries)) {
  console.error("entries.json must be an array");
  process.exit(1);
}

const ids = new Set();
for (const e of entries) {
  if (e.id && ids.has(e.id)) err(e.id, "duplicate id");
  if (e.id) ids.add(e.id);
}

const lessonExists = new Map();
function hasLesson(key) {
  if (!lessonExists.has(key)) {
    const m = key.match(/^([^/]+)\/([^/]+)$/);
    lessonExists.set(key, !!m && fs.existsSync(path.join(MODULES, m[1], "lessons", `${m[2]}.md`)));
  }
  return lessonExists.get(key);
}

const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
const DASH = /[–—]/;
const usedCategories = new Set();

for (const e of entries) {
  const id = e.id ?? "(no id)";
  for (const k of REQUIRED) if (e[k] === undefined || e[k] === null || e[k] === "") err(id, `missing ${k}`);
  for (const k of Object.keys(e)) if (!KNOWN.has(k)) warn(id, `unknown field ${k}`);

  if (e.id && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.id)) err(id, "id must be lowercase kebab-case ASCII");
  if (e.kind && !KINDS.has(e.kind)) err(id, `invalid kind "${e.kind}"`);
  if (e.category && !categoryIds.has(e.category)) err(id, `invalid category "${e.category}"`);
  usedCategories.add(e.category);

  for (const k of ["name", "oneLine", "explanation", "example", ...OPTIONAL_TEXT]) {
    if (e[k] !== undefined && typeof e[k] !== "string") err(id, `${k} must be a string`);
  }
  if (e.aka !== undefined && (!Array.isArray(e.aka) || e.aka.some((a) => typeof a !== "string" || !a))) {
    err(id, "aka must be an array of strings");
  }

  const ev = e.evidence;
  if (ev) {
    if (!STATUSES.has(ev.status)) err(id, `invalid evidence.status "${ev.status}"`);
    if (!ev.note || typeof ev.note !== "string") err(id, "evidence.note missing");
    if (ev.findingId !== undefined) {
      if (!findingStatus.has(ev.findingId)) err(id, `unknown findingId "${ev.findingId}"`);
      else if (findingStatus.get(ev.findingId) !== ev.status)
        err(id, `status "${ev.status}" does not match finding ${ev.findingId} ("${findingStatus.get(ev.findingId)}")`);
    }
  }

  if (!Array.isArray(e.related)) err(id, "related must be an array");
  else {
    for (const r of e.related) {
      if (r === e.id) err(id, "related lists itself");
      else if (!ids.has(r)) err(id, `related id "${r}" does not exist`);
    }
    if (new Set(e.related).size !== e.related.length) err(id, "related has duplicates");
  }

  // An entry may have no lessons only when it is backed by a finding in the replication file.
  const hasFinding = e.evidence?.findingId !== undefined && findingStatus.has(e.evidence.findingId);
  if (!Array.isArray(e.lessons)) err(id, "lessons must be an array");
  else if (e.lessons.length === 0 && !hasFinding) err(id, "lessons may be empty only when evidence.findingId is valid");
  else for (const l of e.lessons) if (!hasLesson(l)) err(id, `lesson "${l}" does not exist`);

  const text = JSON.stringify(e);
  if (DASH.test(text)) err(id, "contains an em or en dash");

  if (typeof e.oneLine === "string" && words(e.oneLine) > 30) warn(id, `oneLine is ${words(e.oneLine)} words`);
  if (typeof e.explanation === "string") {
    const n = words(e.explanation);
    if (n < 60 || n > 170) warn(id, `explanation is ${n} words (aim for 80 to 150)`);
  }
}

for (const c of categoryIds) if (!usedCategories.has(c)) warn(`category ${c}`, "has no entries");

const byKind = {};
const byCategory = {};
for (const e of entries) {
  byKind[e.kind] = (byKind[e.kind] ?? 0) + 1;
  byCategory[e.category] = (byCategory[e.category] ?? 0) + 1;
}

console.log(`${entries.length} entries in ${categoryIds.size} categories`);
console.log("by category:", Object.entries(byCategory).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(", "));
console.log("by kind:", Object.entries(byKind).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(", "));
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const w of warnings.slice(0, 50)) console.log("  " + w);
  if (warnings.length > 50) console.log(`  ... and ${warnings.length - 50} more`);
}
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  for (const x of errors) console.log("  " + x);
  process.exit(1);
}
console.log("\nOK");
