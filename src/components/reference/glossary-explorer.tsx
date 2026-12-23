"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import type { Compact, CompactMap, GlossaryTerm, LessonLink } from "@/lib/library";
import { ConceptMap } from "./concept-map";
import { Chip, ModuleTag, inputClass, normalise, type ModuleOption } from "./shared";

function letterOf(term: string) {
  const c = normalise(term).match(/[a-z]/)?.[0];
  return c ? c.toUpperCase() : "#";
}

const LETTERS = ["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

type TermRow = Compact<GlossaryTerm>;

export function GlossaryExplorer({
  terms,
  lessons,
  modules,
  map,
}: {
  terms: TermRow[];
  lessons: LessonLink[];
  modules: ModuleOption[];
  map: CompactMap;
}) {
  const [view, setView] = useState<"terms" | "map">("terms");
  const [query, setQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const deferred = useDeferredValue(query);
  const moduleBySlug = useMemo(() => new Map(modules.map((m) => [m.slug, m])), [modules]);
  const mapData = useMemo(
    () => ({
      modules: map.modules,
      edges: map.edges,
      terms: terms.map((t) => ({ id: t.id, term: t.term, moduleSlug: t.moduleSlug, appearsIn: map.appears[t.id] ?? [] })),
    }),
    [map, terms],
  );
  const hay = useMemo(() => terms.map((t) => normalise(`${t.term} ${t.definition}`)), [terms]);
  const termHay = useMemo(() => terms.map((t) => normalise(t.term)), [terms]);

  const q = normalise(deferred).trim();
  const shown = useMemo(() => {
    const words = q.split(/\s+/).filter(Boolean);
    const list = terms
      .map((t, i) => ({ t, i }))
      .filter(({ t, i }) => (moduleFilter === "all" || t.moduleSlug === moduleFilter) && words.every((w) => hay[i].includes(w)));
    // Term-name matches first when searching.
    if (words.length) list.sort((a, b) => Number(!termHay[a.i].includes(q)) - Number(!termHay[b.i].includes(q)));
    return list.map((x) => x.t);
  }, [terms, hay, termHay, q, moduleFilter]);

  const groups = useMemo(() => {
    if (q) return [{ letter: "", items: shown }];
    const g = new Map<string, TermRow[]>();
    for (const t of shown) {
      const l = letterOf(t.term);
      if (!g.has(l)) g.set(l, []);
      g.get(l)!.push(t);
    }
    return LETTERS.filter((l) => g.has(l)).map((l) => ({ letter: l, items: g.get(l)! }));
  }, [shown, q]);
  const present = new Set(groups.map((g) => g.letter));

  const goToTerm = (id: string) => {
    setView("terms");
    setQuery("");
    setModuleFilter("all");
    // Wait for the list to render before jumping to the entry.
    window.setTimeout(() => {
      if (window.location.hash === `#${id}`) document.getElementById(id)?.scrollIntoView({ block: "center" });
      else window.location.hash = id;
    }, 30);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Glossary views">
        <Chip active={view === "terms"} onClick={() => setView("terms")}>
          Terms A-Z
        </Chip>
        <Chip active={view === "map"} onClick={() => setView("map")}>
          Concept map
        </Chip>
      </div>

      {view === "map" ? (
        <div className="mt-6">
          <ConceptMap data={mapData} onTerm={goToTerm} />
        </div>
      ) : (
        <div className="mt-5">
          <div className="flex flex-wrap gap-3">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms and definitions"
              aria-label="Search the glossary"
              className={`min-w-56 flex-1 ${inputClass}`}
            />
            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              aria-label="Filter by module"
              className={inputClass}
            >
              <option value="all">All modules</option>
              {modules.map((m) => (
                <option key={m.slug} value={m.slug}>
                  {m.number}. {m.title}
                </option>
              ))}
            </select>
          </div>

          {!q && (
            <nav aria-label="Jump to letter" className="sticky top-0 z-10 -mx-1 mt-4 flex flex-wrap gap-0.5 bg-background/95 px-1 py-2 backdrop-blur">
              {LETTERS.map((l) =>
                present.has(l) ? (
                  <a key={l} href={`#letter-${l === "#" ? "num" : l}`} className="w-7 rounded py-1 text-center text-sm font-medium hover:bg-foreground hover:text-background">
                    {l}
                  </a>
                ) : (
                  <span key={l} className="w-7 py-1 text-center text-sm text-muted/40" aria-hidden>
                    {l}
                  </span>
                ),
              )}
            </nav>
          )}

          <p className="mt-3 text-sm text-muted" aria-live="polite">
            {shown.length} {shown.length === 1 ? "term" : "terms"}
          </p>

          {groups.map((g) => (
            <section key={g.letter || "results"} id={g.letter ? `letter-${g.letter === "#" ? "num" : g.letter}` : undefined} className="mt-4 scroll-mt-14">
              {g.letter && <h2 className="border-b border-line pb-1 text-lg font-semibold">{g.letter}</h2>}
              <dl className="divide-y divide-line">
                {g.items.map((t) => {
                  const others = map.appears[t.id] ?? [];
                  const links = t.lessons.map((i) => lessons[i]);
                  return (
                    <div key={t.id} id={t.id} className="scroll-mt-16 py-3 target:rounded-md target:bg-amber-400/15 target:px-2">
                      <dt className="flex flex-wrap items-center gap-2">
                        <span className="font-medium">{t.term}</span>
                        <ModuleTag module={moduleBySlug.get(t.moduleSlug)} />
                      </dt>
                      <dd className="mt-0.5 text-sm">{t.definition}</dd>
                      <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted">
                        {links.length > 0 && (
                          <span>
                            Introduced in{" "}
                            <Link href={links[0].href} className="text-accent hover:underline">
                              {links[0].label}: {links[0].title}
                            </Link>
                            {links.slice(1).map((l) => (
                              <span key={l.key}>
                                {", also "}
                                <Link href={l.href} className="text-accent hover:underline">
                                  {l.label}
                                </Link>
                              </span>
                            ))}
                          </span>
                        )}
                        {links.length === 0 && t.labs.length > 0 && <span>Introduced in {t.labs.join(", ")}</span>}
                        {links.length === 0 && t.labs.length === 0 && (
                          <span>{moduleBySlug.get(t.moduleSlug)?.title}</span>
                        )}
                        {others.length > 0 && (
                          <span>
                            Also appears in{" "}
                            {others.map((o, i) => (
                              <span key={o}>
                                {i > 0 && ", "}
                                <Link href={`/modules/${o}`} className="hover:underline">
                                  M{moduleBySlug.get(o)?.number}
                                </Link>
                              </span>
                            ))}
                          </span>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          ))}
          {shown.length === 0 && <p className="mt-4 text-sm text-muted">No terms match.</p>}
        </div>
      )}
    </div>
  );
}
