#!/usr/bin/env node
// Offline lecture archive: downloads only what Open Yale Courses and MIT OpenCourseWare
// themselves offer (CC BY-NC-SA). No video. Plain Node (>=18), no packages.
//
// Usage: node scripts/offline/download-lectures.mjs [phase ...]
//   phases: yale-transcripts yale-notes mit-zips mit-extras yale-audio manifest   (default: all, in that order)
// Env: SCRATCH (cache + chrome profile), GAP_MS (request gap per host, default 2600), MAX_GB (default 8)
//
// Resumable: a file that already exists with a valid signature is skipped; downloads go to *.part first.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = path.join(ROOT, 'offline', 'lectures');
const SCRATCH = process.env.SCRATCH || path.join(os.tmpdir(), 'off-lectures');
const CACHE = path.join(SCRATCH, 'cache');
const GAP = Number(process.env.GAP_MS || 2600);
const MAX_BYTES = Number(process.env.MAX_GB || 8) * 1024 ** 3;
const UA = 'CourseOfflineArchiver/1.0 (personal offline study copy of CC-licensed course files)';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(CACHE, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lastHit = new Map();
async function pace(url) {
  const h = new URL(url).host;
  const wait = (lastHit.get(h) || 0) + GAP - Date.now();
  if (wait > 0) await sleep(wait);
  lastHit.set(h, Date.now());
}

async function get(url, tries = 3) {
  for (let i = 1; i <= tries; i++) {
    try {
      await pace(url);
      const r = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(600000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return Buffer.from(await r.arrayBuffer());
    } catch (e) {
      if (i === tries) throw new Error(`${url}: ${e.message}`);
      await sleep(4000 * i);
    }
  }
}

async function getPage(url) {
  const f = path.join(CACHE, url.replace(/[^a-z0-9]+/gi, '_').slice(0, 180) + '.html');
  if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8');
  const s = (await get(url)).toString('utf8');
  fs.writeFileSync(f, s);
  return s;
}

// ---- verification -------------------------------------------------------------------
function sigOk(file, kind) {
  let fd;
  try {
    fd = fs.openSync(file, 'r');
    const b = Buffer.alloc(8);
    fs.readSync(fd, b, 0, 8, 0);
    const size = fs.statSync(file).size;
    if (kind === 'pdf') return b.slice(0, 5).toString() === '%PDF-' && size > 2000;
    if (kind === 'mp3') return (b.slice(0, 3).toString() === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0)) && size > 100000;
    if (kind === 'zip') return b.slice(0, 2).toString() === 'PK' && size > 100000;
    return size > 0;
  } catch {
    return false;
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}

async function download(url, dest, kind) {
  if (fs.existsSync(dest) && sigOk(dest, kind)) return 'have';
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const buf = await get(url);
  const part = dest + '.part';
  fs.writeFileSync(part, buf);
  if (!sigOk(part, kind)) {
    fs.rmSync(part);
    throw new Error(`verification failed (${kind}, ${buf.length} bytes): ${url}`);
  }
  fs.renameSync(part, dest);
  return 'got';
}

function dirSize(d) {
  let n = 0;
  if (!fs.existsSync(d)) return 0;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    n += e.isDirectory() ? dirSize(p) : fs.statSync(p).size;
  }
  return n;
}

// ---- courses ------------------------------------------------------------------------
const YALE = [
  { id: 'yale-psyc-110', code: 'PSYC 110', name: 'Introduction to Psychology (Paul Bloom)', base: 'https://oyc.yale.edu/psychology/psyc-110', page: 'https://oyc.yale.edu/introduction-psychology/psyc-110' },
  { id: 'yale-phil-176', code: 'PHIL 176', name: 'Death (Shelly Kagan)', base: 'https://oyc.yale.edu/philosophy/phil-176', page: 'https://oyc.yale.edu/death/phil-176' },
  { id: 'yale-phil-181', code: 'PHIL 181', name: 'Philosophy and the Science of Human Nature (Tamar Gendler)', base: 'https://oyc.yale.edu/philosophy/phil-181', page: 'https://oyc.yale.edu/philosophy/phil-181' },
  { id: 'yale-psyc-123', code: 'PSYC 123', name: 'The Psychology, Biology and Politics of Food (Kelly Brownell)', base: 'https://oyc.yale.edu/psychology/psyc-123', page: 'https://oyc.yale.edu/psychology/psyc-123' },
];
const MIT = [
  { id: 'mit-9-00sc', code: '9.00SC', name: 'Introduction to Psychology (Fall 2011)', slug: '9-00sc-introduction-to-psychology-fall-2011', zip: '9.00sc-fall-2011.zip', arch: 'MIT9.00SCF11' },
  { id: 'mit-9-13', code: '9.13', name: 'The Human Brain (Spring 2019)', slug: '9-13-the-human-brain-spring-2019', zip: '9.13-spring-2019.zip', arch: 'MIT9.13S19' },
  { id: 'mit-9-01', code: '9.01', name: 'Introduction to Neuroscience (Fall 2007)', slug: '9-01-introduction-to-neuroscience-fall-2007', zip: '9.01-fall-2007.zip' },
  { id: 'mit-9-85', code: '9.85', name: 'Infant and Early Childhood Cognition (Fall 2012)', slug: '9-85-infant-and-early-childhood-cognition-fall-2012', zip: '9.85-fall-2012.zip' },
  { id: 'mit-9-65', code: '9.65', name: 'Cognitive Processes (Spring 2004)', slug: '9-65-cognitive-processes-spring-2004', zip: '9.65-spring-2004.zip' },
  { id: 'mit-24-09', code: '24.09', name: 'Minds and Machines (Fall 2011)', slug: '24-09-minds-and-machines-fall-2011', zip: '24.09-fall-2011.zip' },
  { id: 'mit-24-00', code: '24.00', name: 'Problems of Philosophy (Fall 2019)', slug: '24-00-problems-of-philosophy-fall-2019', zip: '24.00-fall-2019.zip' },
];

const unent = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const stripTags = (s) => unent(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

// Lecture list of one Yale course, in page order, with parsed details.
async function yaleLectures(c) {
  const html = await getPage(c.page);
  const re = new RegExp(`href="(${c.base.replace('https://oyc.yale.edu', '')}/((?:guest-)?lecture-\\d+))"`, 'g');
  const seen = new Set();
  const keys = [];
  for (const m of html.matchAll(re)) if (!seen.has(m[2])) { seen.add(m[2]); keys.push(m[2]); }
  const num = (k) => Number(k.match(/(\d+)$/)[1]) + (k.startsWith('guest') ? 1000 : 0);
  keys.sort((a, b) => num(a) - num(b));
  const out = [];
  for (const key of keys) {
    const url = `${c.base}/${key}`;
    const page = await getPage(url);
    const h2 = page.match(/<div id="inline_content">[\s\S]*?<h2>([\s\S]*?)<\/h2>/);
    const title = h2 ? stripTags(h2[1]) : stripTags((page.match(/<title>([^<]*)/) || [, key])[1]);
    const mp3 = (page.match(/href="([^"]+\.mp3)"/) || [])[1];
    const slides = [...page.matchAll(/<a href="([^"]+\.pdf)"[^>]*rel="download"[^>]*>([^<]*)/g)].map((m) => ({ href: m[1], label: stripTags(m[2]) }));
    out.push({ key, url, title, page, mp3: mp3 && new URL(mp3, url).href, slides: slides.map((s) => ({ ...s, href: new URL(s.href, url).href })) });
  }
  return out;
}

function transcriptBlock(page) {
  const i = page.indexOf('<div id="inline_content">');
  if (i < 0) return null;
  let depth = 0;
  const re = /<(\/?)div\b[^>]*>/g;
  re.lastIndex = i;
  let m;
  while ((m = re.exec(page))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return page.slice(i, re.lastIndex);
  }
  return null;
}

const dirOf = (c, kind) => path.join(OUT, c.id, kind);
const fileBase = (lec) => {
  const n = lec.key.startsWith('guest') ? 'guest-' + String(lec.key.match(/\d+$/)[0]).padStart(2, '0') : String(lec.key.match(/\d+$/)[0]).padStart(2, '0');
  const t = lec.title.replace(/^[A-Z]+ \d+ - (Guest )?Lecture \d+ - /, '');
  return `${n}-${slugify(t) || 'lecture'}`;
};

// ---- phase: yale transcripts (headless Chrome print of the transcript text) ------------
async function yaleTranscripts() {
  const prof = path.join(SCRATCH, 'chrome');
  const tmp = path.join(SCRATCH, 'print');
  fs.mkdirSync(tmp, { recursive: true });
  for (const c of YALE) {
    const lecs = await yaleLectures(c);
    for (const lec of lecs) {
      const dest = path.join(dirOf(c, 'transcripts'), fileBase(lec) + '.pdf');
      if (fs.existsSync(dest) && sigOk(dest, 'pdf')) continue;
      const block = transcriptBlock(lec.page);
      if (!block || block.length < 3000) { console.log('NO TRANSCRIPT', lec.url); continue; }
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      const body = block.replace(/<div id="inline_content">/, '<div>');
      const html = `<!doctype html><html><head><meta charset="utf-8"><title>${lec.title.replace(/</g, '')}</title>
<style>body{font:12pt/1.5 Georgia,serif;max-width:42em;margin:2em auto;color:#111}h1{font-size:20pt}h2{font-size:15pt}h3{font-size:12.5pt;margin-top:1.6em}
.src{font:9.5pt/1.4 sans-serif;border:1px solid #999;padding:.6em .8em;margin-bottom:1.5em}p{margin:.6em 0}</style></head><body>
<div class="src">${c.code} ${c.name}. Open Yale Courses, Yale University. Source: ${lec.url}<br>
Licensed CC BY-NC-SA 3.0 (https://creativecommons.org/licenses/by-nc-sa/3.0/us/), third-party material excluded. Attribution: Yale University and the named professor. Non-commercial use only. Transcript text as published by Open Yale Courses.</div>
${body}</body></html>`;
      const hf = path.join(tmp, path.basename(dest, '.pdf') + '.html');
      fs.writeFileSync(hf, html);
      const r = spawnSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${prof}`, '--virtual-time-budget=5000', `--print-to-pdf=${dest + '.part'}`, 'file://' + hf], { timeout: 90000, stdio: 'ignore' });
      if (!fs.existsSync(dest + '.part') || !sigOk(dest + '.part', 'pdf')) { console.log('PRINT FAILED', lec.url, r.status); fs.rmSync(dest + '.part', { force: true }); continue; }
      fs.renameSync(dest + '.part', dest);
      console.log('transcript', c.id, path.basename(dest), fs.statSync(dest).size);
    }
  }
}

// ---- phase: yale slides / notes pdf ----------------------------------------------------
async function yaleNotes() {
  for (const c of YALE) {
    for (const lec of await yaleLectures(c)) {
      for (const s of lec.slides) {
        const dest = path.join(dirOf(c, 'notes'), `${fileBase(lec)}--${path.basename(new URL(s.href).pathname)}`);
        try { const r = await download(s.href, dest, 'pdf'); if (r === 'got') console.log('notes', c.id, path.basename(dest)); } catch (e) { console.log('NOTES FAILED', e.message); }
      }
    }
  }
}

// ---- phase: yale audio -------------------------------------------------------------------
function citedLectureUrls() {
  const set = new Set();
  const scan = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) scan(p);
      else if (/\.(json|md)$/.test(e.name)) for (const m of fs.readFileSync(p, 'utf8').matchAll(/https:\/\/oyc\.yale\.edu\/[a-z]+\/[a-z]+-\d+\/(?:guest-)?lecture-\d+/g)) set.add(m[0]);
    }
  };
  scan(path.join(ROOT, 'content', 'modules'));
  scan(path.join(ROOT, 'library', 'modules'));
  return set;
}

async function yaleAudio() {
  const cited = citedLectureUrls();
  const jobs = [];
  for (const c of YALE) for (const lec of await yaleLectures(c)) if (lec.mp3) jobs.push({ c, lec, cited: cited.has(lec.url) });
  jobs.sort((a, b) => Number(b.cited) - Number(a.cited));
  for (const { c, lec } of jobs) {
    if (dirSize(OUT) > MAX_BYTES) { console.log('8 GB cap reached, stopping audio'); return; }
    const dest = path.join(dirOf(c, 'audio'), fileBase(lec) + '.mp3');
    try { const r = await download(lec.mp3, dest, 'mp3'); if (r === 'got') console.log('audio', c.id, path.basename(dest), fs.statSync(dest).size); } catch (e) { console.log('AUDIO FAILED', e.message); }
  }
}

// ---- phase: MIT OCW course zips (the provider's own "Download Course" file) ------------
function unzipInto(zip, dir) {
  fs.mkdirSync(dir, { recursive: true });
  execFileSync('unzip', ['-q', '-o', zip, '-x', '*.mp4', '*.mov', '*.m4v', '-d', dir], { stdio: 'inherit' });
}

async function mitZips() {
  for (const c of MIT) {
    const dir = path.join(OUT, c.id);
    const marker = path.join(dir, 'ocw-site', 'index.html');
    if (fs.existsSync(marker)) continue;
    const zip = path.join(SCRATCH, c.zip);
    await download(`https://ocw.mit.edu/courses/${c.slug}/${c.zip}`, zip, 'zip');
    unzipInto(zip, path.join(dir, 'ocw-site'));
    console.log('mit zip extracted', c.id, dirSize(dir));
  }
}

export { OUT, ROOT, SCRATCH, UA, YALE, MIT, get, getPage, download, sigOk, dirSize, sleep, stripTags, yaleLectures, fileBase, dirOf, citedLectureUrls, CHROME, CACHE };

const PHASES = { 'yale-transcripts': yaleTranscripts, 'yale-notes': yaleNotes, 'mit-zips': mitZips, 'yale-audio': yaleAudio };
if (import.meta.url === 'file://' + process.argv[1]) {
  const want = process.argv.slice(2);
  const run = want.length ? want : Object.keys(PHASES);
  for (const p of run) {
    if (!PHASES[p]) { console.log('skip unknown phase', p); continue; }
    console.log('== phase', p);
    await PHASES[p]();
  }
}
