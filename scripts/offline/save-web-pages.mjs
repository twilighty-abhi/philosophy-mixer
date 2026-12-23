// Saves a personal offline PDF copy of each cited web page whose site terms allow it.
//
// Usage: node scripts/offline/collect-web-urls.mjs      (builds offline/web/urls.json)
//        node scripts/offline/save-web-pages.mjs [--limit N] [--host h] [--retry-failed] [--manifest-only]
//
// Needs Google Chrome (headless print-to-PDF) and, to check text, the PDFKit helper
// scripts/offline/pdf-text.swift compiled to $PDFTEXT_BIN (falls back to `swift` interpreting it).
// Resumable: results go to offline/web/web-log.jsonl; finished pages are skipped.
// One page at a time, >= 3 s between requests to a host (5 s for plato.stanford.edu, whose
// robots.txt asks for a crawl delay of 5). Pages disallowed by robots.txt are not fetched.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const webDir = path.join(root, "offline", "web");
const logFile = path.join(webDir, "web-log.jsonl");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SCRATCH = process.env.OFFLINE_SCRATCH || "/private/tmp/claude-501/s/016038738165/scratchpad/off-web";
const PDFTEXT = process.env.PDFTEXT_BIN || path.join(SCRATCH, "bin", "pdf-text");
const args = process.argv.slice(2);
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : undefined);
const limit = opt("--limit") ? Number(opt("--limit")) : Infinity;
const onlyHost = opt("--host");
const retryFailed = args.includes("--retry-failed");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Terms decisions. See offline/web/TERMS.md for the wording and URLs behind each.
const SAVE = {
  "plato.stanford.edu": "SEP Terms of Use: each user is granted a licence to read, download, make copies and print each entry (https://plato.stanford.edu/info.html)",
  "iep.utm.edu": "No terms page found; free non-profit site, robots.txt allows crawling; single private study copy, not redistributed",
  "en.wikipedia.org": "CC BY-SA 4.0 (https://en.wikipedia.org/wiki/Wikipedia:Copyrights)",
  "nimh.nih.gov": "NIMH Copyright Policy: public domain, may be copied and reused without permission (https://www.nimh.nih.gov/site-info/policies)",
  "nida.nih.gov": "US government work, public domain (NIH)",
  "cdc.gov": "US government work, public domain",
  "hhs.gov": "US government work, public domain",
  "ftc.gov": "US government work, public domain",
  "pubmed.ncbi.nlm.nih.gov": "US government (NLM) abstract record; abstract text belongs to its publisher; single private copy",
  "legislation.gov.uk": "Open Government Licence v3.0",
  "gutenberg.org": "Public domain in the US; Project Gutenberg permissions page: no permission needed for non-commercial use (https://www.gutenberg.org/policy/permission.html)",
  "psychclassics.yorku.ca": "Classics in the History of Psychology copyright note: documents on the site are public domain or free to use (https://psychclassics.yorku.ca/copyright.htm)",
  "elifesciences.org": "eLife articles are CC BY 4.0",
  "lakens.github.io": "Open textbook, CC BY-NC-SA 4.0",
  "forallx.openlogicproject.org": "Open textbook, CC BY 4.0",
  "rand.org": "RAND permits non-commercial copying and distribution of its publications in full",
  "rm.coe.int": "Council of Europe document; reproduction for non-commercial use with attribution",
  "arxiv.org": "arXiv abstract page; arXiv grants a non-exclusive licence to distribute; single private copy",
  "nature.com": "Open-access article (CC BY 4.0) - verified on the page, otherwise not saved",
  "wma.net": "World Medical Association declaration, freely published; single private copy",
  "fcmconference.org": "Published declaration, freely distributed; single private copy",
  "sites.google.com": "Published declaration, freely distributed; single private copy",
  "consc.net": "Author's own site, free to read; single private copy",
  "dagitty.net": "Free academic tool page; single private copy",
  "tylervigen.com": "Free educational site; single private copy",
  "rpsychologist.com": "Free educational site; single private copy",
  "edge.org": "Free to read transcript; single private copy",
  "hitop-system.org": "Free consortium website; single private copy",
  "modernstoicism.com": "Free non-profit site; single private copy",
  "dlab.sauder.ubc.ca": "Open-access journal article (Judgment and Decision Making); single private copy",
  "experts.arizona.edu": "University repository record; single private copy",
  "profiles.wustl.edu": "University repository record; single private copy",
  "repository.royalholloway.ac.uk": "University repository PDF; single private copy",
  "faculty.haas.berkeley.edu": "Author's own published statement; single private copy",
  "stat.berkeley.edu": "Author-hosted article PDF; single private copy",
  "canonsociaalwerk.eu": "Public-archive scan of a 1936 article; single private copy",
  "aft.org": "Freely published article; single private copy",
  "blogs.ucl.ac.uk": "University blog post, free to read; single private copy",
  "bjorklab.psych.ucla.edu": "Author-hosted chapter PDF; single private copy",
  "sites.lsa.umich.edu": "University lab page; single private copy",
  "selfdeterminationtheory.org": "Free academic site; single private copy",
  "lmu.de": "University project page; single private copy",
  "guzey.com": "Personal blog; single private copy",
  "sleepdiplomat.wordpress.com": "Personal blog; single private copy",
  "thehotline.org": "Non-profit information page; single private copy",
  "deceptive.design": "Non-profit information site; single private copy",
  "philosophersannual.org": "Freely published reprint PDF; single private copy",
  "ctext.org": "Chinese Text Project: free to read; single private copy",
};
const SKIP = {
  "pmc.ncbi.nlm.nih.gov": "terms: PMC Copyright Notice forbids automated downloading from the main PMC site (\"Do not use any other automated processes for downloading articles\")",
  "nobelprize.org": "terms: Nobel Prize Outreach terms forbid copying or storing content without written permission, apart from legal exemptions",
  "apa.org": "terms: APA content is copyrighted; permission required to reproduce",
  "hbr.org": "terms: commercial publisher, paywalled",
  "strategy-business.com": "terms: commercial publisher",
  "scientificamerican.com": "terms: commercial publisher",
  "science.org": "terms: commercial publisher (AAAS), paywalled",
  "bmj.com": "terms: commercial journal publisher",
  "guilford.com": "terms: publisher shop page",
  "global.oup.com": "terms: publisher shop page",
  "goodreads.com": "terms: shop or catalogue page",
  "quantamagazine.org": "terms: commercial magazine, republication restricted",
  "harvardhealth.org": "terms: commercial publisher",
  "news.harvard.edu": "terms: Harvard terms restrict copying of site content",
  "pon.harvard.edu": "terms: commercial executive-education site",
  "nationalacademies.org": "terms: National Academies Press content is copyrighted; read online instead",
  "behaviourchangewheel.com": "terms: commercial consultancy site",
  "bps.org.uk": "terms: society magazine, copyrighted",
  "retractionwatch.com": "terms: no permission found; news site",
  "gwern.net": "terms: hosts third-party journal PDFs",
  "archive.org": "catalogue: Internet Archive item page, not a reading copy",
  "justiceharvard.org": "lectures: video course, handled by the lectures agent",
  "longnow.org": "lectures: talk recordings, handled by the lectures agent",
  "rigb.org": "lectures: talk recording, handled by the lectures agent",
  "microbiologysociety.org": "lectures: talk recording, handled by the lectures agent",
  "philosophybites.com": "lectures: podcast, handled by the lectures agent",
  "sagesociology.libsyn.com": "lectures: podcast, handled by the lectures agent",
  "implicit.harvard.edu": "terms: Project Implicit site terms not reviewed; not saved",
  "inoculation.science": "lectures: video site, handled by the lectures agent",
};
// Pages checked by hand after a failed save: the site serves a bot wall to automated retrieval
// (not circumvented), the page is a stub or the link is dead.
const BLOCKED = "site blocks automated retrieval (bot wall or Access Denied); open it in a browser";
const OVERRIDE = {
  "https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/read-the-belmont-report/index.html": ["not saved: blocked", BLOCKED],
  "https://www.hhs.gov/ohrp/regulations-and-policy/regulations/45-cfr-46/index.html": ["not saved: blocked", BLOCKED],
  "https://elifesciences.org/articles/39787": ["not saved: blocked", BLOCKED],
  "https://www.rand.org/pubs/perspectives/PE198.html": ["not saved: blocked", BLOCKED],
  "https://rm.coe.int/information-disorder-toward-an-interdisciplinary-framework-for-researc/168076277c": ["not saved: blocked", BLOCKED],
  "https://pubmed.ncbi.nlm.nih.gov/2230660/": ["not saved: blocked", BLOCKED],
  "https://experts.arizona.edu/en/publications/intuitions-about-personal-identity-an-empirical-study/": ["not saved: blocked", BLOCKED],
  "https://profiles.wustl.edu/en/publications/can-bartletts-repeated-reproduction-experiments-be-replicated/": ["not saved: blocked", BLOCKED],
  "https://sites.lsa.umich.edu/berridge-lab/research-overview/neuroscience-of-linking-and-wanting/": ["not saved: blocked", BLOCKED],
  "https://plato.stanford.edu/entries/epistemic-injustice/": ["not saved: stub", "SEP shows \"Not Yet Available\" for this entry; open it later when published"],
  "https://www.canonsociaalwerk.eu/1936_dodo/1936,%20Rosenzweig,%20common%20factors%20OCR%20C.pdf": ["not saved: dead link", "the address redirects to an HTML error page, not the PDF"],
  "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf": ["not saved: dead link", "HTTP 404 at the cited address; search ftc.gov for Bringing Dark Patterns to Light"],
  "https://dlab.sauder.ubc.ca/sjdm/journal/15/15405/jdm15405.html": ["failed", "Chrome timed out twice rendering the page (it loads in a browser); retry with --retry-failed"],
};
const hostDelay = (h) => (h === "plato.stanford.edu" ? 5500 : 3200);

// ---- state ----
const urls = JSON.parse(fs.readFileSync(path.join(webDir, "urls.json"), "utf8"));
const done = new Map();
if (fs.existsSync(logFile))
  for (const l of fs.readFileSync(logFile, "utf8").split("\n").filter(Boolean)) {
    try { const r = JSON.parse(l); done.set(r.url, r); } catch {}
  }
const log = (r) => { done.set(r.url, r); fs.appendFileSync(logFile, JSON.stringify(r) + "\n"); };

const slugOf = (e) => {
  const u = new URL(e.url);
  let s = (u.pathname + u.search).replace(/\.(html?|php|pdf)$/i, "").replace(/^\/+|\/+$/g, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
  if (!s) s = "home";
  return s.slice(0, 90);
};
const hostKey = (h) => h.replace(/^www\./, "");

// ---- robots ----
const robots = new Map();
async function robotsRules(h) {
  if (robots.has(h)) return robots.get(h);
  let rules = [];
  try {
    const r = await fetch(`https://${h}/robots.txt`, { headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(20000) });
    if (r.ok && /text\/plain/.test(r.headers.get("content-type") || "text/plain")) {
      let star = false;
      for (const raw of (await r.text()).split("\n")) {
        const l = raw.replace(/#.*/, "").trim();
        const m = l.match(/^([a-z-]+)\s*:\s*(.*)$/i);
        if (!m) continue;
        const k = m[1].toLowerCase();
        if (k === "user-agent") star = m[2].trim() === "*";
        else if (star && k === "disallow" && m[2].trim()) rules.push(m[2].trim());
      }
    }
  } catch {}
  robots.set(h, rules);
  return rules;
}
const robotsBlocks = (rules, p) => rules.some((r) => p.startsWith(r.replace(/\*.*$/, "")) && !r.includes("*") ? true : false);

// ---- pdf helpers ----
function pdfText(file, pages = 4) {
  const bin = fs.existsSync(PDFTEXT) ? [PDFTEXT, [file, String(pages)]] : ["swift", [path.join(root, "scripts/offline/pdf-text.swift"), file, String(pages)]];
  const r = spawnSync(bin[0], bin[1], { encoding: "utf8", maxBuffer: 50e6, timeout: 120000 });
  const out = r.stdout || "";
  const m = out.match(/^PAGES:(\d+)\n/);
  return { pages: m ? Number(m[1]) : 0, text: out.replace(/^PAGES:\d+\n/, "") };
}
const BAD = /(access denied|page not found|404 not found|403 forbidden|just a moment|verify you are human|enable javascript and cookies|not yet available|this entry is not available|attention required|are you a robot|unusual traffic)/i;
const STOP = new Set("about their these which where while there other those between through study studies theory chapter psychology philosophy stanford encyclopedia internet wikipedia website page home".split(" "));
function verify(file, title) {
  const buf = fs.readFileSync(file);
  if (buf.length < 4000) return { ok: false, why: `file only ${buf.length} bytes` };
  if (buf.subarray(0, 5).toString() !== "%PDF-") return { ok: false, why: "not a PDF" };
  const { pages, text } = pdfText(file);
  const t = text.replace(/\s+/g, " ").trim();
  if (pages < 1) return { ok: false, why: "unreadable PDF" };
  if (t.length < 400) return { ok: false, why: `only ${t.length} characters of text` };
  const head = t.slice(0, 1200);
  if (BAD.test(head) && t.length < 6000) return { ok: false, why: "error or stub text: " + head.slice(0, 120) };
  const words = (title || "").toLowerCase().replace(/\([^)]*\)/g, " ").match(/[a-z]{5,}/g) || [];
  const keys = [...new Set(words)].filter((w) => !STOP.has(w));
  const lower = t.toLowerCase();
  const hit = keys.filter((w) => lower.includes(w)).length;
  if (keys.length >= 2 && hit === 0 && t.length < 3000) return { ok: false, why: "page text does not match title" };
  return { ok: true, pages, chars: t.length };
}

async function savePdfDirect(e, out) {
  const r = await fetch(e.url, { headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(90000), redirect: "follow" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
}
function chromePrint(url, out) {
  const profile = path.join(SCRATCH, "chrome");
  fs.mkdirSync(profile, { recursive: true });
  const r = spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--user-data-dir=${profile}`, "--virtual-time-budget=15000", `--print-to-pdf=${out}`, url], { encoding: "utf8", timeout: 120000 });
  if (r.error) throw r.error;
}
function targetUrl(e) {
  const m = e.url.match(/^https:\/\/www\.gutenberg\.org\/ebooks\/(\d+)$/);
  return m ? `https://www.gutenberg.org/cache/epub/${m[1]}/pg${m[1]}-images.html` : e.url;
}

// ---- main ----
const last = new Map();
let n = 0;
if (!args.includes("--manifest-only")) {
  for (const e of urls) {
    const hk = hostKey(e.host);
    if (onlyHost && hk !== onlyHost) continue;
    if (SKIP[hk]) continue;
    const prev = done.get(e.url);
    if (prev && (prev.status === "saved" || (prev.status === "failed" && !retryFailed))) continue;
    if (!SAVE[hk]) continue;
    if (n >= limit) break;
    n++;
    const dir = path.join(webDir, hk);
    fs.mkdirSync(dir, { recursive: true });
    const rel = `offline/web/${hk}/${slugOf(e)}.pdf`;
    const out = path.join(root, rel);
    const u = new URL(e.url);
    const rules = await robotsRules(e.host);
    if (rules.some((r) => !r.includes("*") && u.pathname.startsWith(r))) {
      log({ url: e.url, status: "not_saved", reason: "robots.txt disallows this path", at: new Date().toISOString() });
      continue;
    }
    let result = null, why = "";
    for (let attempt = 0; attempt < 2 && !result; attempt++) {
      const wait = hostDelay(hk) - (Date.now() - (last.get(hk) || 0));
      if (wait > 0) await sleep(wait);
      last.set(hk, Date.now());
      try {
        fs.rmSync(out, { force: true });
        if (/\.pdf$/i.test(u.pathname)) await savePdfDirect(e, out);
        else chromePrint(targetUrl(e), out);
        if (!fs.existsSync(out)) { why = "no output file"; continue; }
        const v = verify(out, e.title);
        if (v.ok) result = v; else { why = v.why; fs.rmSync(out, { force: true }); }
      } catch (err) { why = String(err.message || err).slice(0, 200); }
    }
    if (result && hk === "nature.com") {
      const { text } = pdfText(out, 3);
      if (!/(open access|creative commons|CC BY)/i.test(text)) { fs.rmSync(out, { force: true }); result = null; why = "nature.com page not verified as open access"; log({ url: e.url, status: "not_saved", reason: "terms: " + why, at: new Date().toISOString() }); console.log("TERMS", e.url); continue; }
    }
    if (result) { log({ url: e.url, status: "saved", file: rel, size: fs.statSync(out).size, pages: result.pages, at: new Date().toISOString() }); console.log("OK  ", e.url, fs.statSync(out).size); }
    else { log({ url: e.url, status: "failed", reason: why, at: new Date().toISOString() }); console.log("FAIL", e.url, why); }
  }
}

// ---- manifest ----
const entries = urls.map((e) => {
  const hk = hostKey(e.host);
  const base = { url: e.url, title: e.title, host: hk, cited_by: e.cited_by };
  if (SKIP[hk]) return { ...base, status: "not saved: " + SKIP[hk].split(":")[0], reason: SKIP[hk].replace(/^[a-z]+:\s*/, ""), file: null, terms_basis: SKIP[hk], size: 0 };
  const r = done.get(e.url);
  if (OVERRIDE[e.url] && r?.status !== "saved") return { ...base, status: OVERRIDE[e.url][0], reason: OVERRIDE[e.url][1], file: null, size: 0, terms_basis: SAVE[hk] || "" };
  const basis = SAVE[hk] || "no decision";
  if (r?.status === "saved") return { ...base, status: "saved", file: r.file, size: r.size, pages: r.pages, terms_basis: basis };
  if (r?.status === "not_saved") return { ...base, status: "not saved: " + r.reason.split(":")[0], reason: r.reason, file: null, size: 0, terms_basis: basis };
  if (r?.status === "failed") return { ...base, status: "failed", reason: r.reason, file: null, size: 0, terms_basis: basis };
  return { ...base, status: "pending", file: null, size: 0, terms_basis: basis };
});
fs.writeFileSync(path.join(webDir, "manifest.json"), JSON.stringify({ generated: new Date().toISOString(), count: entries.length, entries }, null, 1));
const tally = {};
for (const e of entries) { const k = e.status; tally[k] = (tally[k] || 0) + 1; }
console.log(tally);
