"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import type { Book, Compact, Course, LessonLink, LibrarySource } from "@/lib/library";
import { OfflineBadge, OfflineLink } from "@/components/offline/offline-link";
import { Chip, ModuleTag, UnconfirmedTag, inputClass, normalise, setHash, useHash, type ModuleOption } from "./shared";

type Tab = "papers" | "books" | "courses";
const TABS: { id: Tab; label: string }[] = [
  { id: "papers", label: "Papers and sources" },
  { id: "books", label: "Books" },
  { id: "courses", label: "Courses" },
];

const PAGE = 60;

const TYPE_LABEL: Record<string, string> = {
  paper: "Paper",
  book: "Book",
  chapter: "Chapter",
  lecture: "Lecture",
  web: "Web page",
  other: "Other",
};

function matches(haystack: string, terms: string[]) {
  return terms.every((t) => haystack.includes(t));
}

type SourceRow = Compact<LibrarySource>;

export function LibraryExplorer({
  sources,
  lessons,
  books,
  courses,
  modules,
}: {
  sources: SourceRow[];
  lessons: LessonLink[];
  books: Book[];
  courses: Course[];
  modules: ModuleOption[];
}) {
  const hash = useHash();
  const tab: Tab = hash === "books" || hash === "courses" ? hash : "papers";
  const [query, setQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [unconfirmedOnly, setUnconfirmedOnly] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const deferredQuery = useDeferredValue(query);
  const terms = normalise(deferredQuery).trim().split(/\s+/).filter(Boolean);

  const moduleBySlug = useMemo(() => new Map(modules.map((m) => [m.slug, m])), [modules]);

  const sourceHay = useMemo(
    () => sources.map((s) => normalise(`${s.title} ${s.authors} ${s.venue} ${s.year} ${s.doi} ${s.id}`)),
    [sources],
  );
  const bookHay = useMemo(() => books.map((b) => normalise(`${b.title} ${b.author} ${b.year} ${b.difficulty}`)), [books]);
  const courseHay = useMemo(
    () => courses.map((c) => normalise(`${c.title} ${c.institution} ${c.lecturer} ${c.level} ${c.licence}`)),
    [courses],
  );

  const typeOptions = useMemo(() => {
    const count = (values: string[]) => {
      const c = new Map<string, number>();
      for (const v of values) c.set(v, (c.get(v) ?? 0) + 1);
      return [...c.entries()].sort((a, b) => b[1] - a[1]);
    };
    if (tab === "papers") return count(sources.map((s) => s.type));
    if (tab === "books") return count(books.map((b) => b.difficulty || "unrated"));
    return count(courses.map((c) => c.kind));
  }, [tab, sources, books, courses]);

  const resetPaging = () => setLimit(PAGE);
  const selectTab = (t: Tab) => {
    setHash(t === "papers" ? "" : t);
    setTypeFilter("all");
    resetPaging();
  };

  // Filtering ~2,000 rows against precomputed lowercase text takes well under a millisecond.
  const shownSources =
    tab !== "papers"
      ? []
      : sources.filter(
          (s, i) =>
            (moduleFilter === "all" || s.modules.includes(moduleFilter)) &&
            (typeFilter === "all" || s.type === typeFilter) &&
            (!unconfirmedOnly || !s.verified) &&
            matches(sourceHay[i], terms),
        );
  const shownBooks = books.filter(
    (b, i) =>
      (moduleFilter === "all" || b.modules.includes(moduleFilter)) &&
      (typeFilter === "all" || (b.difficulty || "unrated") === typeFilter) &&
      matches(bookHay[i], terms),
  );
  const shownCourses = courses.filter(
    (c, i) =>
      (moduleFilter === "all" || c.modules.includes(moduleFilter)) &&
      (typeFilter === "all" || c.kind === typeFilter) &&
      matches(courseHay[i], terms),
  );

  const total = tab === "papers" ? shownSources.length : tab === "books" ? shownBooks.length : shownCourses.length;
  const noun = tab === "papers" ? "sources" : tab === "books" ? "books" : "courses";

  return (
    <div>
      <div role="tablist" aria-label="Library sections" className="flex flex-wrap gap-1 border-b border-line">
        {TABS.map((t) => {
          const n = t.id === "papers" ? sources.length : t.id === "books" ? books.length : courses.length;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => selectTab(t.id)}
              className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium ${tab === t.id ? "border-foreground" : "border-transparent text-muted hover:text-foreground"}`}
            >
              {t.label} <span className="font-normal text-muted">{n}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            resetPaging();
          }}
          placeholder={tab === "papers" ? "Search title, author, journal, year or DOI" : `Search ${noun}`}
          aria-label={`Search ${noun}`}
          className={`min-w-56 flex-1 ${inputClass}`}
        />
        <select
          value={moduleFilter}
          onChange={(e) => {
            setModuleFilter(e.target.value);
            resetPaging();
          }}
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

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Chip
          active={typeFilter === "all"}
          onClick={() => {
            setTypeFilter("all");
            resetPaging();
          }}
        >
          All types
        </Chip>
        {typeOptions.map(([t, n]) => (
          <Chip
            key={t}
            active={typeFilter === t}
            onClick={() => {
              setTypeFilter(t);
              resetPaging();
            }}
          >
            {TYPE_LABEL[t] ?? t} {n}
          </Chip>
        ))}
        {tab === "papers" && (
          <label className="ml-auto flex items-center gap-2 text-sm text-muted">
            <input
              type="checkbox"
              checked={unconfirmedOnly}
              onChange={(e) => {
                setUnconfirmedOnly(e.target.checked);
                resetPaging();
              }}
            />
            Only citations not confirmed
          </label>
        )}
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {total} {total === 1 ? noun.replace(/s$/, "") : noun}
      </p>

      {tab === "papers" && (
        <>
          <ul className="mt-2 divide-y divide-line rounded-xl border border-line bg-card">
            {shownSources.slice(0, limit).map((s) => (
              <SourceItem key={s.key} source={s} lessons={lessons} moduleBySlug={moduleBySlug} />
            ))}
            {shownSources.length === 0 && <li className="px-5 py-6 text-sm text-muted">No sources match those filters.</li>}
          </ul>
          {shownSources.length > limit && (
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLimit((n) => n + PAGE * 2)}
                className="rounded-md border border-line bg-card px-4 py-2 text-sm hover:border-foreground/40"
              >
                Show more
              </button>
              <span className="text-sm text-muted">
                Showing {limit} of {shownSources.length}
              </span>
            </div>
          )}
        </>
      )}

      {tab === "books" && (
        <ul className="mt-2 grid gap-3 sm:grid-cols-2">
          {shownBooks.map((b) => (
            <li key={b.slug} className="rounded-xl border border-line bg-card p-4">
              <Link href={`/library/books/${b.slug}`} className="font-medium hover:underline">
                {b.title}
              </Link>
              <p className="text-sm text-muted">
                {b.author}
                {b.year && ` · ${b.year}`}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {b.modules.map((m) => (
                  <ModuleTag key={m} module={moduleBySlug.get(m)} />
                ))}
                {b.difficulty && <span className="text-xs text-muted">{b.difficulty}</span>}
                <OfflineBadge book={b.slug} />
              </div>
              {/^yes/i.test(b.freeCopy) && <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-400">Free legal copy: {b.freeCopy.replace(/^yes\s*/i, "") || "yes"}</p>}
            </li>
          ))}
          {shownBooks.length === 0 && <li className="text-sm text-muted">No books match those filters.</li>}
        </ul>
      )}

      {tab === "courses" && (
        <ul className="mt-2 divide-y divide-line rounded-xl border border-line bg-card">
          {shownCourses.map((c) => (
            <li key={c.slug} className="px-5 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded border border-line px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-muted">
                  {c.kind}
                </span>
                {c.modules.map((m) => (
                  <ModuleTag key={m} module={moduleBySlug.get(m)} />
                ))}
                <OfflineBadge course={c.slug} />
              </div>
              <Link href={`/library/courses/${c.slug}`} className="mt-1.5 block font-medium hover:underline">
                {c.title}
              </Link>
              <p className="text-sm text-muted">
                {[c.institution, c.lecturer, c.level].filter(Boolean).join(" · ")}
              </p>
              <p className="mt-1 text-xs text-muted">
                {c.licence && <span>{c.licence}</span>}
                {c.status && <span> · lecture list {c.status}</span>}
              </p>
              {c.url && (
                <a href={c.url} target="_blank" rel="noreferrer" className="mt-1 inline-block break-all text-sm text-accent underline underline-offset-2">
                  {c.url}
                </a>
              )}
              {c.urlNote && <span className="ml-2 text-xs text-muted">({c.urlNote})</span>}
            </li>
          ))}
          {shownCourses.length === 0 && <li className="px-5 py-6 text-sm text-muted">No courses match those filters.</li>}
        </ul>
      )}
      {tab === "courses" && (
        <p className="mt-4 text-sm text-muted">
          See also{" "}
          <Link href="/library/courses/syllabus-gaps" className="text-accent underline underline-offset-2">
            syllabus gaps
          </Link>
          : topics these courses cover that the course plan does not.
        </p>
      )}
    </div>
  );
}

function SourceItem({
  source: s,
  lessons,
  moduleBySlug,
}: {
  source: SourceRow;
  lessons: LessonLink[];
  moduleBySlug: Map<string, ModuleOption>;
}) {
  return (
    <li className="px-5 py-3.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="rounded border border-line px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-muted">
          {TYPE_LABEL[s.type] ?? s.type}
        </span>
        {s.modules.map((m) => (
          <ModuleTag key={m} module={moduleBySlug.get(m)} />
        ))}
        {s.openAccess && <span className="text-[11px] text-emerald-700 dark:text-emerald-400">open access</span>}
        {!s.verified && <UnconfirmedTag />}
      </div>
      <p className="mt-1.5 leading-snug">
        {s.href ? (
          <a href={s.href} target="_blank" rel="noreferrer" className="font-medium hover:underline">
            {s.title}
          </a>
        ) : (
          <span className="font-medium">{s.title}</span>
        )}
      </p>
      <p className="mt-0.5 text-sm text-muted">
        {[s.authors, s.year && `(${s.year})`, s.venue].filter(Boolean).join(" ")}
        {s.doi && (
          <>
            {" · "}
            <a href={`https://doi.org/${s.doi}`} target="_blank" rel="noreferrer" className="break-all hover:underline">
              doi:{s.doi}
            </a>
          </>
        )}
        <OfflineLink doi={s.doi} url={s.href} ids={[...s.modules.map((m) => `${m}:${s.id}`), s.id]} className="ml-2 align-middle" />
      </p>
      {(s.lessons.length > 0 || s.labs.length > 0) && (
        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
          <span className="text-muted">Cited in</span>
          {s.lessons.map((i) => lessons[i]).map((l) => (
            <Link key={l.key} href={l.href} title={l.title} className="text-accent hover:underline">
              {l.label} {l.title}
            </Link>
          ))}
          {s.labs.map((l) => (
            <span key={l} className="text-muted">
              {l}
            </span>
          ))}
        </p>
      )}
    </li>
  );
}
