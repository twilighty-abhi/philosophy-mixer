"use client";

import Link from "next/link";
import { StateSpot } from "@/components/art/spots/states";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import type { SearchDoc } from "@/lib/library";
import { inputClass } from "./shared";

type Indexed = SearchDoc & { lt: string; ltext: string };

const GROUPS: { t: SearchDoc["t"]; label: string }[] = [
  { t: "lesson", label: "Lessons" },
  { t: "term", label: "Glossary" },
  { t: "finding", label: "Evidence" },
  { t: "brief", label: "Research briefs" },
];

const PER_GROUP = 8;

function count(hay: string, needle: string, cap = 10) {
  let n = 0;
  for (let i = hay.indexOf(needle); i !== -1 && n < cap; i = hay.indexOf(needle, i + needle.length)) n++;
  return n;
}

function excerpt(doc: Indexed, terms: string[], width = 90): string {
  let at = -1;
  for (const t of terms) {
    const i = doc.ltext.indexOf(t);
    if (i !== -1 && (at === -1 || i < at)) at = i;
  }
  if (at === -1) return doc.text.slice(0, width * 2) + (doc.text.length > width * 2 ? "…" : "");
  const start = Math.max(0, at - width);
  const end = Math.min(doc.text.length, at + width);
  let s = doc.text.slice(start, end);
  if (start > 0) s = `…${s.replace(/^\S*\s/, "")}`;
  if (end < doc.text.length) s = `${s.replace(/\s\S*$/, "")}…`;
  return s;
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>;
  const re = new RegExp(`(${[...terms].sort((a, b) => b.length - a.length).map(escapeRe).join("|")})`, "gi");
  const parts = text.split(re);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded-sm bg-amber-300/50 px-0.5 text-inherit dark:bg-amber-400/30">
            {p}
          </mark>
        ) : (
          p
        ),
      )}
    </>
  );
}

export function SearchClient() {
  const [docs, setDocs] = useState<Indexed[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const deferred = useDeferredValue(query);

  useEffect(() => {
    let cancelled = false;
    fetch("/search/data")
      .then((r) => {
        if (!r.ok) throw new Error(`Could not load the search index (${r.status}).`);
        return r.json() as Promise<{ docs: SearchDoc[] }>;
      })
      .then(({ docs }) => {
        if (cancelled) return;
        setDocs(docs.map((d) => ({ ...d, lt: d.title.toLowerCase(), ltext: d.text.toLowerCase() })));
        const initial = new URLSearchParams(window.location.search).get("q");
        if (initial) setQuery((q) => q || initial);
      })
      .catch((e: Error) => {
        if (!cancelled) setError(e.message);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const q = deferred.trim().toLowerCase();
  const terms = useMemo(() => [...new Set(q.split(/\s+/).filter((t) => t.length > 0))], [q]);

  const results = useMemo(() => {
    if (!docs || terms.length === 0 || q.length < 2) return null;
    const scored: { d: Indexed; score: number }[] = [];
    for (const d of docs) {
      let ok = true;
      let score = 0;
      for (const t of terms) {
        const inTitle = d.lt.includes(t);
        const n = count(d.ltext, t);
        if (!inTitle && n === 0) {
          ok = false;
          break;
        }
        score += (inTitle ? 20 : 0) + n;
      }
      if (!ok) continue;
      if (d.lt === q) score += 200;
      else if (d.lt.includes(q)) score += 60;
      else if (d.ltext.includes(q)) score += 10;
      scored.push({ d, score });
    }
    scored.sort((a, b) => b.score - a.score || a.d.title.localeCompare(b.d.title));
    const byType = new Map<string, Indexed[]>();
    for (const { d } of scored) {
      if (!byType.has(d.t)) byType.set(d.t, []);
      byType.get(d.t)!.push(d);
    }
    return byType;
  }, [docs, terms, q]);

  const total = results ? [...results.values()].reduce((n, l) => n + l.length, 0) : 0;

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setExpanded({});
          const url = e.target.value.trim() ? `?q=${encodeURIComponent(e.target.value.trim())}` : window.location.pathname;
          window.history.replaceState(null, "", url);
        }}
        placeholder="Search lessons, briefs, glossary terms and findings"
        aria-label="Search everything"
        autoFocus
        className={`w-full text-base ${inputClass} py-3`}
      />

      <div className="mt-3 text-sm text-muted" aria-live="polite">
        {error ? (
          <span className="text-red-700 dark:text-red-400">{error}</span>
        ) : !docs ? (
          "Loading the index…"
        ) : !results ? (
          `${docs.length} items indexed. Type at least two letters; every word must match.`
        ) : (
          `${total} ${total === 1 ? "result" : "results"}`
        )}
      </div>

      {results && (
        <div className="mt-4 space-y-8">
          {GROUPS.filter((g) => results.get(g.t)?.length).map((g) => {
            const list = results.get(g.t)!;
            const open = expanded[g.t];
            return (
              <section key={g.t}>
                <h2 className="flex items-baseline gap-2 border-b border-line pb-1 text-lg font-semibold">
                  {g.label} <span className="text-sm font-normal text-muted">{list.length}</span>
                </h2>
                <ul className="mt-2 space-y-3">
                  {(open ? list : list.slice(0, PER_GROUP)).map((d, i) => (
                    <li key={`${d.href}-${d.title}-${i}`}>
                      <Link href={d.href} className="font-medium hover:underline">
                        <Highlight text={d.title} terms={terms} />
                      </Link>
                      <p className="text-xs text-muted">{d.sub}</p>
                      {d.text && (
                        <p className="mt-0.5 text-sm text-muted">
                          <Highlight text={excerpt(d, terms)} terms={terms} />
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
                {list.length > PER_GROUP && (
                  <button
                    type="button"
                    onClick={() => setExpanded((e) => ({ ...e, [g.t]: !open }))}
                    className="mt-3 text-sm text-accent hover:underline"
                  >
                    {open ? "Show fewer" : `Show all ${list.length}`}
                  </button>
                )}
              </section>
            );
          })}
          {total === 0 && (
            <div className="flex items-center gap-4">
              <StateSpot name="noResults" className="h-20 w-20 shrink-0" />
              <p className="text-sm text-muted">Nothing matches every word. Try fewer or shorter words.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
