// Downloads a legal open-access copy of every cited paper that has one, for
// offline reading. It never bypasses a paywall: a paper is fetched only when
// Europe PMC or OpenAlex lists a free full-text location for it, or when the
// source list itself links straight to a PDF.
//
// Usage: node scripts/offline/download-papers.mjs [--limit N] [--retry-failed]
// Safe to stop and re-run: finished and known-unavailable sources are skipped.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "offline", "papers");
const logFile = path.join(root, "offline", "papers-log.jsonl");
fs.mkdirSync(outDir, { recursive: true });

const args = process.argv.slice(2);
const limit = args.includes("--limit") ? Number(args[args.indexOf("--limit") + 1]) : Infinity;
const retryFailed = args.includes("--retry-failed");
const UA = "mindworks-offline-reader/1.0 (personal study copy)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- collect unique sources ----
const sources = new Map();
const modulesDir = path.join(root, "library", "modules");
for (const mod of fs.readdirSync(modulesDir).sort()) {
  const dir = path.join(modulesDir, mod);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir).filter((f) => /^sources.*\.json$/.test(f))) {
    for (const s of JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"))) {
      const doi = typeof s.doi === "string" ? s.doi.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").toLowerCase() : "";
      const key = doi || `${mod}:${s.id}`;
      if (!sources.has(key)) sources.set(key, { ...s, doi, module: mod, modules: [mod] });
      else if (!sources.get(key).modules.includes(mod)) sources.get(key).modules.push(mod);
    }
  }
}

// ---- previous results ----
const done = new Map();
if (fs.existsSync(logFile)) {
  for (const line of fs.readFileSync(logFile, "utf8").split("\n").filter(Boolean)) {
    try {
      const r = JSON.parse(line);
      done.set(r.key, r);
    } catch {}
  }
}
const log = (r) => fs.appendFileSync(logFile, JSON.stringify(r) + "\n");

function fileName(s) {
  const base = (s.doi || s.id).replace(/[^a-z0-9._-]+/gi, "_").slice(0, 120);
  return `${base}.pdf`;
}

async function getJson(url) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" }, signal: AbortSignal.timeout(30000) });
      if (r.status === 429 || r.status >= 500) {
        await sleep(4000 * (attempt + 1));
        continue;
      }
      if (!r.ok) return null;
      return await r.json();
    } catch {
      await sleep(2000 * (attempt + 1));
    }
  }
  return null;
}

async function fetchPdf(url, dest) {
  try {
    const r = await fetch(url, {
      headers: { "User-Agent": UA, Accept: "application/pdf,*/*;q=0.8" },
      redirect: "follow",
      signal: AbortSignal.timeout(90000),
    });
    if (!r.ok) return `http ${r.status}`;
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 8000 || buf.subarray(0, 5).toString("latin1") !== "%PDF-") return "not a pdf";
    if (buf.length > 80 * 1024 * 1024) return "too large";
    fs.writeFileSync(dest, buf);
    return null;
  } catch (e) {
    return `error ${e.name}`;
  }
}

/** Free full-text locations for a DOI, best first. Each is { url, via, licence }. */
async function findOpenCopies(doi) {
  const out = [];
  const epmc = await getJson(
    `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(`DOI:"${doi}"`)}&resultType=core&format=json&pageSize=1`,
  );
  const hit = epmc?.resultList?.result?.[0];
  if (hit?.pmcid && (hit.isOpenAccess === "Y" || hit.inEPMC === "Y" || hit.inPMC === "Y")) {
    out.push({ url: `https://europepmc.org/backend/ptpmcrender.fcgi?accid=${hit.pmcid}&blobtype=pdf`, via: "Europe PMC", licence: hit.license ?? null });
  }
  for (const ft of hit?.fullTextUrlList?.fullTextUrl ?? []) {
    if (ft.documentStyle === "pdf" && /free|open access/i.test(ft.availability ?? "")) {
      out.push({ url: ft.url, via: `Europe PMC (${ft.site})`, licence: hit.license ?? null });
    }
  }
  await sleep(600);
  const oa = await getJson(`https://api.openalex.org/works/doi:${encodeURIComponent(doi)}?select=open_access,best_oa_location,locations`);
  if (oa?.open_access?.is_oa) {
    const locs = [oa.best_oa_location, ...(oa.locations ?? [])].filter((l) => l?.is_oa && l.pdf_url);
    for (const l of locs) out.push({ url: l.pdf_url, via: `OpenAlex (${l.source?.display_name ?? "open copy"})`, licence: l.license ?? null });
  }
  const seen = new Set();
  return out.filter((c) => !seen.has(c.url) && seen.add(c.url)).slice(0, 5);
}

let count = 0;
let saved = 0;
const list = [...sources.entries()];
for (const [key, s] of list) {
  if (count >= limit) break;
  const prev = done.get(key);
  if (prev && (prev.status === "saved" ? fs.existsSync(path.join(outDir, prev.file)) : !retryFailed)) continue;
  const directPdf = !s.doi && /\.pdf($|\?)/i.test(s.url ?? "");
  if (!s.doi && !directPdf) continue;
  count++;
  const file = fileName(s);
  const dest = path.join(outDir, file);
  const base = { key, id: s.id, doi: s.doi || null, title: s.title ?? null, authors: s.authors ?? null, year: s.year ?? null, modules: s.modules };

  let copies = [];
  if (directPdf) copies = [{ url: s.url, via: "link in the source list", licence: null }];
  else copies = await findOpenCopies(s.doi);

  if (copies.length === 0) {
    log({ ...base, status: "no-open-copy", at: new Date().toISOString() });
  } else {
    let ok = false;
    const tried = [];
    for (const c of copies) {
      const err = await fetchPdf(c.url, dest);
      if (!err) {
        log({ ...base, status: "saved", file, from: c.url, via: c.via, licence: c.licence, bytes: fs.statSync(dest).size, at: new Date().toISOString() });
        saved++;
        ok = true;
        break;
      }
      tried.push(`${c.via}: ${err}`);
      await sleep(500);
    }
    if (!ok) log({ ...base, status: "open-copy-not-fetched", tried, at: new Date().toISOString() });
  }
  if (count % 25 === 0) console.log(`${count} checked, ${saved} saved`);
  await sleep(700);
}
console.log(`done: ${count} checked this run, ${saved} saved`);
