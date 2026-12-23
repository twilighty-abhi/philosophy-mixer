#!/usr/bin/env node
// Writes offline/lectures/manifest.json and offline/lectures/NOT-DOWNLOADED.md from what is on disk,
// the lesson files (content/modules/*/*.json) and the per-course data inside each MIT OCW zip.
// Plain Node, no packages. Uses cached Yale pages in $SCRATCH/cache (fetches again if missing).
import fs from 'node:fs';
import path from 'node:path';
import { OUT, ROOT, YALE, MIT, yaleLectures, fileBase, dirOf, dirSize } from './download-lectures.mjs';

const rel = (p) => path.relative(OUT, p).split(path.sep).join('/');
const YALE_LIC = 'CC BY-NC-SA 3.0 (Open Yale Courses, third-party material excluded)';
const MIT_LIC = 'CC BY-NC-SA 4.0 (MIT OpenCourseWare; third-party items may differ)';

// ---- lesson citations --------------------------------------------------------------------
const MODS = path.join(ROOT, 'content', 'modules');
const lessonFiles = {}; // module -> [lesson ids]
for (const m of fs.readdirSync(MODS)) lessonFiles[m] = fs.readdirSync(path.join(MODS, m)).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
const citations = []; // {url, lesson}
const clean = (u) => u.replace(/[.,;)\]]+$/, '');
for (const m of Object.keys(lessonFiles)) {
  for (const l of lessonFiles[m]) {
    const t = fs.readFileSync(path.join(MODS, m, l + '.json'), 'utf8');
    for (const x of t.matchAll(/https:\/\/(?:oyc\.yale\.edu|ocw\.mit\.edu)\/[^"\s<>\\]+/g)) citations.push({ url: clean(x[0]), lesson: `${m}/${l}` });
  }
  for (const sf of fs.readdirSync(path.join(ROOT, 'library', 'modules', m)).filter((f) => /^sources.*\.json$/.test(f))) {
    let arr;
    try { arr = JSON.parse(fs.readFileSync(path.join(ROOT, 'library', 'modules', m, sf), 'utf8')); } catch { continue; }
    for (const s of arr) {
      if (!s.url || !/oyc\.yale\.edu|ocw\.mit\.edu/.test(s.url)) continue;
      for (const lp of s.lessons || []) {
        const hit = lessonFiles[m].find((l) => l.startsWith(lp + '-') || l === lp);
        if (hit) citations.push({ url: clean(s.url), lesson: `${m}/${hit}` });
      }
    }
  }
}
const citedBy = (pred) => [...new Set(citations.filter((c) => pred(c.url)).map((c) => c.lesson))].sort();

const entries = [];
const add = (e) => {
  const abs = path.join(OUT, e.path);
  if (!fs.existsSync(abs)) return;
  entries.push({ ...e, size: fs.statSync(abs).size });
};

// ---- Yale ---------------------------------------------------------------------------------
const yaleMissing = [];
for (const c of YALE) {
  for (const lec of await yaleLectures(c)) {
    const n = Number(lec.key.match(/\d+$/)[0]);
    const base = { course: c.id, course_name: `${c.code} ${c.name}`, lecture: lec.key, lecture_number: n, lecture_title: lec.title.replace(/^[A-Z]+ \d+ - /, ''), licence: YALE_LIC };
    const cited = citedBy((u) => u === lec.url);
    const t = path.join(dirOf(c, 'transcripts'), fileBase(lec) + '.pdf');
    const have = [];
    if (fs.existsSync(t)) { add({ ...base, kind: 'transcript', source_url: lec.url, source_note: 'transcript text from the lecture page, printed to PDF', path: rel(t), cited_by_lessons: cited }); have.push('t'); }
    for (const s of lec.slides) {
      const f = path.join(dirOf(c, 'notes'), `${fileBase(lec)}--${path.basename(new URL(s.href).pathname)}`);
      if (fs.existsSync(f)) add({ ...base, kind: 'notes', source_url: s.href, source_note: s.label, path: rel(f), cited_by_lessons: cited });
    }
    const a = path.join(dirOf(c, 'audio'), fileBase(lec) + '.mp3');
    if (lec.mp3) { if (fs.existsSync(a)) { add({ ...base, kind: 'audio', source_url: lec.mp3, path: rel(a), cited_by_lessons: cited }); have.push('a'); } }
    if (!have.length || !lec.mp3) yaleMissing.push({ course: c.code, lecture: lec.key, title: lec.title, url: lec.url, cited, transcript: have.includes('t'), audio: have.includes('a'), hasMp3: !!lec.mp3 });
  }
}

// ---- MIT ----------------------------------------------------------------------------------
const mitVideo = [];
for (const c of MIT) {
  const site = path.join(OUT, c.id, 'ocw-site');
  if (!fs.existsSync(path.join(site, 'index.html'))) continue;
  const rd = path.join(site, 'resources');
  const res = {}; // dir -> data
  for (const d of fs.readdirSync(rd)) { const p = path.join(rd, d, 'data.json'); if (fs.existsSync(p)) res[d.toLowerCase()] = JSON.parse(fs.readFileSync(p, 'utf8')); }
  const sr = (f) => path.join(site, 'static_resources', path.basename(f));
  const url = (f) => 'https://ocw.mit.edu' + f;
  // per-resource -> entries (by file path), merged
  const byFile = new Map();
  const mk = (file, kind, title, num, source, extra = {}) => {
    const abs = sr(file);
    if (!fs.existsSync(abs)) return null;
    const key = rel(abs);
    if (!byFile.has(key)) byFile.set(key, { course: c.id, course_name: `${c.code} ${c.name}`, lecture_number: num, lecture_title: title, kind, source_url: source, licence: MIT_LIC, path: key, cited_by_lessons: [], ...extra });
    return byFile.get(key);
  };
  const numOf = (s) => { const m = /lec(?:ture)?[ _-]?0*(\d+)/i.exec(s || '') || /_L0*(\d+)\b/.exec(s || '') || /^Lecture (\d+)/i.exec(s || ''); return m ? Number(m[1]) : null; };
  const dirFiles = {}; // resource dir -> [entry]
  const seenVideo = new Set();
  const byVideo = new Map();
  for (const [dir, d] of Object.entries(res)) {
    const out = [];
    const vf = d.video_files;
    if (vf && d.resourcetype === 'Video') {
      const yid = d.video_metadata?.youtube_id;
      if (yid && byVideo.has(yid)) { dirFiles[dir] = byVideo.get(yid); continue; }
      const arch = vf.archive_url || null;
      const num = numOf(arch) ?? numOf(d.title);
      const tr = (vf.video_transcript_resources || []).find((r) => r.language === 'en');
      const cp = (vf.video_captions_resources || []).find((r) => r.language === 'en');
      if (tr) out.push(mk(tr.file, 'transcript', d.title, num, url(tr.file), { video_title: d.title }));
      if (cp) out.push(mk(cp.file, 'captions', d.title, num, url(cp.file), { video_title: d.title }));
      const id = d.video_metadata?.youtube_id || dir;
      if (arch && !seenVideo.has(arch)) { seenVideo.add(arch); mitVideo.push({ course: c.id, code: c.code, title: d.title, num, archive_url: arch.replace(/^http:/, 'https:'), bytes: Number(d.file_size) || 0, youtube_id: id }); }
    } else if (d.file && !/^(Image)$/.test(d.resourcetype || '')) {
      const types = d.learning_resource_types || [];
      const ext = d.file.split('.').pop().toLowerCase();
      if (!['pdf', 'mp3', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'zip', 'txt'].includes(ext)) continue;
      const kind = ext === 'mp3' ? 'audio' : types.some((t) => /Lecture Notes|Lecture Slides/.test(t)) ? 'notes' : 'other';
      // documents with no learning type are the (non-English) transcript files already handled above
      if (!types.length && ext === 'pdf' && /^[0-9a-f]{32}_[\w-]{11}\.pdf$/.test(path.basename(d.file))) continue;
      out.push(mk(d.file, kind, d.title, numOf(d.file) ?? numOf(d.title), url(d.file), { resource_type: types.join('; ') || null }));
    }
    dirFiles[dir] = out.filter(Boolean);
    if (vf && d.resourcetype === 'Video' && d.video_metadata?.youtube_id) byVideo.set(d.video_metadata.youtube_id, dirFiles[dir]);
  }
  // pages -> resources/static files they reference
  const pd = path.join(site, 'pages');
  const pageFiles = {};
  const walk = (dir, slug) => {
    const p = path.join(dir, 'data.json');
    if (fs.existsSync(p) && slug) {
      const d = JSON.parse(fs.readFileSync(p, 'utf8'));
      const files = new Set();
      for (const m of (d.content || '').matchAll(/resources\/([^\/"]+)\//g)) for (const e of dirFiles[m[1].toLowerCase()] || []) files.add(e.path);
      for (const m of (d.content || '').matchAll(/static_resources\/([^"?#]+)/g)) { const k = rel(path.join(site, 'static_resources', decodeURIComponent(m[1]))); if (byFile.has(k)) files.add(k); }
      pageFiles[slug.toLowerCase()] = files;
    }
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) walk(path.join(dir, e.name), slug ? slug + '/' + e.name : e.name);
  };
  if (fs.existsSync(pd)) for (const e of fs.readdirSync(pd, { withFileTypes: true })) if (e.isDirectory()) walk(path.join(pd, e.name), e.name);
  // for lecture-notes style pages whose entries are resources, add every 'notes' entry
  const allNotes = [...byFile.values()].filter((e) => e.kind === 'notes').map((e) => e.path);
  // citations for this course
  const prefix = `https://ocw.mit.edu/courses/${c.slug}/`;
  for (const cit of citations.filter((x) => x.url.startsWith(prefix))) {
    const tail = cit.url.slice(prefix.length).replace(/\/$/, '');
    const [kind, seg] = tail.split('/');
    let targets = [];
    if (kind === 'resources' && seg) targets = (dirFiles[seg.toLowerCase()] || []).map((e) => e.path);
    else if (kind === 'pages' && seg) {
      targets = [...(pageFiles[seg.toLowerCase()] || [])];
      if (seg === 'lecture-notes') targets = [...new Set([...targets, ...allNotes])];
    }
    for (const t of targets) { const e = byFile.get(t); if (e && !e.cited_by_lessons.includes(cit.lesson)) e.cited_by_lessons.push(cit.lesson); }
  }
  for (const e of byFile.values()) { e.cited_by_lessons.sort(); entries.push({ ...e, size: fs.statSync(path.join(OUT, e.path)).size }); }
  // whole-site entry
  entries.push({ course: c.id, course_name: `${c.code} ${c.name}`, kind: 'site', lecture_number: null, lecture_title: 'Complete course site (open index.html)', source_url: `https://ocw.mit.edu/courses/${c.slug}/${c.zip}`, source_note: 'the provider\'s own "Download Course" zip, video removed', licence: MIT_LIC, path: rel(path.join(site, 'index.html')), size: dirSize(site), cited_by_lessons: citedBy((u) => u.startsWith(prefix)) });
}

entries.sort((a, b) => a.course.localeCompare(b.course) || (a.lecture_number ?? 9999) - (b.lecture_number ?? 9999) || a.kind.localeCompare(b.kind) || a.path.localeCompare(b.path));
const manifest = { generated: new Date().toISOString().slice(0, 10), note: 'Only provider-offered, CC-licensed files. No video. See TERMS.md and NOT-DOWNLOADED.md.', total_files: entries.length, total_bytes: entries.reduce((s, e) => s + (e.kind === 'site' ? 0 : e.size), 0), files: entries };
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 1) + '\n');

// ---- summary to stdout --------------------------------------------------------------------
const sum = {};
for (const e of entries) { const k = `${e.course} ${e.kind}`; sum[k] = sum[k] || { n: 0, b: 0 }; sum[k].n++; sum[k].b += e.size; }
for (const [k, v] of Object.entries(sum)) console.log(k.padEnd(28), String(v.n).padStart(4), (v.b / 1e6).toFixed(1) + ' MB');
console.log('total', entries.length, (manifest.total_bytes / 1e6).toFixed(0) + ' MB (site entries counted once, inside their own files)');

// ---- NOT-DOWNLOADED.md --------------------------------------------------------------------
const gb = (b) => (b / 1e9).toFixed(2) + ' GB';
let md = `# Not downloaded, and where the video is\n\nGenerated by scripts/offline/build-manifest.mjs on ${manifest.generated}. Open these while you have internet. Rule applied: only files the provider offers for download under a licence that allows a copy are kept (see TERMS.md).\n\n`;

md += `## Video: provider download locations and sizes (nothing downloaded)\n\n| Course | Where the provider's own video download is | Files | Size |\n|---|---|---|---|\n`;
for (const c of MIT) {
  const v = mitVideo.filter((x) => x.course === c.id && !/chalk-radio/.test(x.archive_url));
  const bytes = v.reduce((s, x) => s + x.bytes, 0);
  if (v.length) md += `| MIT ${c.code} ${c.name} | Course "Download" page https://ocw.mit.edu/courses/${c.slug}/download/ lists each lecture mp4; files live on the Internet Archive item https://archive.org/details/${c.arch} (low-bitrate "300k" mp4, licence field CC BY-NC-SA) | ${v.length} mp4 files (lectures plus a few tiny demo clips) | ${gb(bytes)} |\n`;
  else md += `| MIT ${c.code} ${c.name} | none: the course page offers lecture notes only, no lecture video was found in the course data | 0 | 0 |\n`;
}
md += `| Open Yale PSYC 110, PHIL 176, PHIL 181, PSYC 123 | Open Yale Courses offers no video download. Each lecture page embeds the video from YouTube (Yale's channel). Yale's Internet Archive items oyc_Introduction_to_Psychology, oyc_Death, oyc_Philosophy_and_the_Science_of_Human_Nature and oyc_The_Psychology__Biology_and_Politics_of_Food hold audio (mp3) only | none offered | not measurable |\n\n`;
md += `Per-video detail for the two MIT courses with video:\n\n`;
for (const c of MIT.filter((x) => mitVideo.some((v) => v.course === x.id))) {
  md += `### MIT ${c.code}\n\n`;
  for (const v of mitVideo.filter((x) => x.course === c.id).sort((a, b) => (a.num ?? 999) - (b.num ?? 999))) md += `- ${v.num != null ? 'Lecture ' + v.num + ': ' : ''}${v.title}. ${(v.bytes / 1e6).toFixed(0)} MB. ${v.archive_url}\n`;
  md += '\n';
}

md += `## Yale lectures with no media\n\n`;
const nm = yaleMissing.filter((x) => !x.transcript || !x.hasMp3);
if (nm.length) { for (const x of nm) md += `- ${x.course} ${x.lecture}: ${x.title}. ${x.url}. Transcript kept: ${x.transcript ? 'yes' : 'no'}; audio offered: ${x.hasMp3 ? 'yes' : 'no'}. Cited by: ${x.cited.join(', ') || 'no lesson'}\n`; }
else md += 'None.\n';
md += '\n';

// other cited lectures / videos in lessons
const rows = new Map();
for (const m of Object.keys(lessonFiles)) for (const l of lessonFiles[m]) {
  const d = JSON.parse(fs.readFileSync(path.join(MODS, m, l + '.json'), 'utf8'));
  for (const x of d.deeper || []) {
    if (!['Lecture', 'Video'].includes(x.kind) || !x.url || /oyc\.yale\.edu|ocw\.mit\.edu/.test(x.url)) continue;
    const host = x.url.replace(/https?:\/\/(?:www\.)?([^/]+)\/?.*/, '$1');
    const k = x.url;
    if (!rows.has(k)) rows.set(k, { title: x.title, url: x.url, host, lessons: [] });
    rows.get(k).lessons.push(`${m}/${l}`);
  }
}
const group = (h) => (/youtube/.test(h) ? 'YouTube (terms do not allow downloading)' : /ted\.com/.test(h) ? 'TED talks (not downloaded)' : /thecrashcourse/.test(h) ? 'Crash Course (not downloaded)' : /coursera/.test(h) ? 'Coursera (not downloaded)' : 'Other hosts (no licence to copy found; not downloaded)');
const groups = {};
for (const r of rows.values()) (groups[group(r.host)] ||= []).push(r);
for (const g of Object.keys(groups).sort()) {
  md += `## ${g}\n\n`;
  for (const r of groups[g].sort((a, b) => a.title.localeCompare(b.title))) md += `- ${r.title}. ${r.url}. Lessons: ${[...new Set(r.lessons)].join(', ')}\n`;
  md += '\n';
}
md += `## Other courses in the library that are not CC-licensed for copying\n\nStanford Human Behavioral Biology (Sapolsky), Harvard Justice (Sandel), Vervaeke Awakening from the Meaning Crisis, Coursera courses (Santos, Bloom, Plous, Wright, Edinburgh, Duke, Toronto, Learning How to Learn), Crash Course, and the podcasts (Hidden Brain, Philosophize This, History of Philosophy without any Gaps) are not in this folder. Links are in library/courses/. Podcast audio can be saved from the publishers' own free download links if you want it, but that was outside this task.\n\n`;
md += `## OCW and Yale items skipped on purpose\n\n- MIT OCW video (see the table above), by the no-video rule.\n- Yale lecture video, which Yale does not offer for download.\n- Translations of MIT transcripts and captions (non-English) and the duplicate subtitle formats; they remain inside each course's ocw-site/ folder.\n`;
fs.writeFileSync(path.join(OUT, 'NOT-DOWNLOADED.md'), md);
console.log('wrote manifest.json and NOT-DOWNLOADED.md; yale missing:', yaleMissing.length);
