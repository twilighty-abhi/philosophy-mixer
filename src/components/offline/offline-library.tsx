"use client";

import Link from "next/link";
import { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import { Chip, ModuleTag, inputClass, normalise, type ModuleOption } from "@/components/reference/shared";
import { AudioPlayer, type Track } from "./audio-player";
import { KIND_LABEL, formatBytes, type MissingOther, type MissingPaper, type OfflineIndex, type OfflineItem, type OfflineKind } from "./match";
import { useOnline } from "./use-online";

const KIND_ORDER: OfflineKind[] = ["paper", "book", "web", "transcript", "notes", "audio", "other"];
const GROUP_PAGE = 40;

const STATUS_TEXT: Record<string, string> = {
  "no-open-copy": "No free legal copy found",
  "open-copy-not-fetched": "Free copy found, download failed",
  "not-checked": "Not checked yet",
};

function matches(hay: string, terms: string[]) {
  return terms.every((t) => hay.includes(t));
}

function KindIcon({ kind }: { kind: OfflineKind }) {
  const d: Record<OfflineKind, string> = {
    paper: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
    book: "M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10",
    web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z",
    transcript: "M5 5h14v10H9l-4 4zM9 9h6M9 12h4",
    notes: "M6 3h12v18H6zM9 7h6M9 11h6M9 15h3",
    audio: "M9 18V6l10-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM19 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    other: "M6 3h8l4 4v14H6zM14 3v4h4",
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d[kind]} />
    </svg>
  );
}

export function OfflineLibrary() {
  const online = useOnline();
  const [data, setData] = useState<OfflineIndex | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [kindFilter, setKindFilter] = useState<OfflineKind | "all">("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [track, setTrack] = useState<Track | null>(null);
  const deferred = useDeferredValue(query);
  const terms = normalise(deferred).trim().split(/\s+/).filter(Boolean);

  const fetchIndex = useCallback(
    () =>
      fetch("/api/offline", { cache: "no-store" }).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<OfflineIndex>;
      }),
    [],
  );

  // Read the folder again on request, to pick up downloads that finished since.
  const load = useCallback(async () => {
    setLoading(true);
    try {
      setData(await fetchIndex());
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [fetchIndex]);

  useEffect(() => {
    let cancelled = false;
    fetchIndex()
      .then((d) => {
        if (!cancelled) setData(d);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [fetchIndex]);

  const moduleBySlug = useMemo(() => new Map((data?.modules ?? []).map((m) => [m.slug, m as ModuleOption])), [data]);
  const hay = useMemo(
    () => (data?.items ?? []).map((i) => normalise(`${i.title} ${i.detail} ${i.file} ${i.licence ?? ""} ${i.doi ?? ""} ${i.source ?? ""}`)),
    [data],
  );

  if (!data) {
    return (
      <div className="rounded-xl border border-line bg-card p-6 text-sm">
        {error ? (
          <div className="space-y-3">
            <p>Could not read the offline folder from the local server.</p>
            <button type="button" onClick={() => void load()} className="rounded-md border border-line px-3 py-1.5 font-medium">
              Try again
            </button>
          </div>
        ) : (
          <p className="text-muted" role="status">
            Reading the offline folder…
          </p>
        )}
      </div>
    );
  }

  const shown = data.items.filter(
    (it, i) =>
      (kindFilter === "all" || it.kind === kindFilter) &&
      (moduleFilter === "all" || it.modules.includes(moduleFilter)) &&
      matches(hay[i], terms),
  );
  const groups = KIND_ORDER.map((k) => ({ kind: k, items: shown.filter((i) => i.kind === k) })).filter((g) => g.items.length > 0);
  const totalBytes = data.items.reduce((n, i) => n + i.bytes, 0);
  const kindsPresent = KIND_ORDER.filter((k) => data.totals[k].count > 0);

  const missingPapers = data.missingPapers.filter(
    (p) => (moduleFilter === "all" || p.modules.includes(moduleFilter)) && matches(normalise(`${p.title} ${p.authors} ${p.year} ${p.doi ?? ""}`), terms),
  );
  const missingOther = data.missingOther.filter(
    (m) => (moduleFilter === "all" || m.modules.includes(moduleFilter) || m.modules.length === 0) && matches(normalise(`${m.title} ${m.detail} ${m.reason}`), terms),
  );

  return (
    <div className={track ? "pb-24" : undefined}>
      <ConnectionNote online={online} />

      <section aria-label="What is on this computer" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Tile
          label="On this computer"
          value={String(data.items.length)}
          sub={`${formatBytes(totalBytes)} in total`}
          strong
          active={kindFilter === "all"}
          onClick={() => setKindFilter("all")}
        />
        {(["paper", "book", "web", "transcript", "notes", "audio", "other"] as OfflineKind[])
          .filter((k) => data.totals[k].count > 0 || k === "paper" || k === "book" || k === "web")
          .map((k) => (
            <Tile
              key={k}
              label={KIND_LABEL[k]}
              value={String(data.totals[k].count)}
              sub={formatBytes(data.totals[k].bytes)}
              kind={k}
              active={kindFilter === k}
              onClick={() => setKindFilter(kindFilter === k ? "all" : k)}
            />
          ))}
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search titles, authors, courses, DOIs"
          aria-label="Search the offline library"
          className={`min-w-56 flex-1 ${inputClass}`}
        />
        <select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)} aria-label="Filter by module" className={inputClass}>
          <option value="all">All modules</option>
          {data.modules.map((m) => (
            <option key={m.slug} value={m.slug}>
              {m.number}. {m.title}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => void load()}
          disabled={loading}
          className="rounded-md border border-line bg-card px-3 py-2 text-sm hover:border-foreground/40 disabled:opacity-50"
          title="Downloads still running? Read the folder again to pick up new files."
        >
          {loading ? "Reading…" : "Check the folders again"}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Chip active={kindFilter === "all"} onClick={() => setKindFilter("all")}>
          Everything
        </Chip>
        {kindsPresent.map((k) => (
          <Chip key={k} active={kindFilter === k} onClick={() => setKindFilter(k)}>
            {KIND_LABEL[k]} {data.totals[k].count}
          </Chip>
        ))}
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {shown.length} {shown.length === 1 ? "file" : "files"}
        {shown.length !== data.items.length && ` of ${data.items.length}`}
      </p>

      {data.items.length === 0 && (
        <p className="mt-2 rounded-xl border border-line bg-card px-5 py-6 text-sm text-muted">
          Nothing has been saved yet. Run the download scripts described in OFFLINE.md at the top of the project folder, then
          check the folders again.
        </p>
      )}

      <div className="mt-2 space-y-8">
        {groups.map((g) => {
          const open = expanded[g.kind] || terms.length > 0;
          const list = open ? g.items : g.items.slice(0, GROUP_PAGE);
          return (
            <section key={g.kind} aria-labelledby={`group-${g.kind}`}>
              <h2 id={`group-${g.kind}`} className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                <span className="text-muted">
                  <KindIcon kind={g.kind} />
                </span>
                {KIND_LABEL[g.kind]}
                <span className="text-sm font-normal text-muted">
                  {g.items.length} · {formatBytes(g.items.reduce((n, i) => n + i.bytes, 0))}
                </span>
              </h2>
              <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-card">
                {list.map((it) => (
                  <ItemRow key={it.key} item={it} moduleBySlug={moduleBySlug} onPlay={setTrack} playing={track?.href === it.href} />
                ))}
              </ul>
              {list.length < g.items.length && (
                <button
                  type="button"
                  onClick={() => setExpanded((e) => ({ ...e, [g.kind]: true }))}
                  className="mt-3 rounded-md border border-line bg-card px-4 py-2 text-sm hover:border-foreground/40"
                >
                  Show all {g.items.length}
                </button>
              )}
            </section>
          );
        })}
        {data.items.length > 0 && groups.length === 0 && <p className="text-sm text-muted">No saved files match those filters.</p>}
      </div>

      <NotOffline data={data} papers={missingPapers} other={missingOther} moduleBySlug={moduleBySlug} filtered={moduleFilter !== "all" || terms.length > 0} />

      <AudioPlayer track={track} onClose={() => setTrack(null)} />
    </div>
  );
}

function ConnectionNote({ online }: { online: boolean }) {
  return (
    <p
      className={`mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${
        online ? "border-line text-muted" : "border-amber-500/60 text-amber-800 dark:text-amber-300"
      }`}
      role="status"
    >
      <span className={`h-2 w-2 rounded-full ${online ? "bg-emerald-500" : "bg-amber-500"}`} aria-hidden />
      {online
        ? "Connected. Everything listed here also opens with no connection."
        : "No internet connection. Everything listed here still opens; web links and the AI tutor need the internet."}
    </p>
  );
}

function Tile({
  label,
  value,
  sub,
  kind,
  strong,
  active,
  onClick,
}: {
  label: string;
  value: string;
  sub: string;
  kind?: OfflineKind;
  strong?: boolean;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      title={kind ? `Show only ${label.toLowerCase()}` : "Show everything"}
      className={`rounded-xl border p-4 text-left transition-colors hover:border-foreground/40 ${
        strong ? "border-emerald-600/40 bg-emerald-600/[0.05]" : "border-line bg-card"
      } ${active && !strong ? "ring-2 ring-foreground/30" : ""}`}
    >
      <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted">
        {kind && <KindIcon kind={kind} />}
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      <p className="text-xs text-muted">{sub}</p>
    </button>
  );
}

function ItemRow({
  item: it,
  moduleBySlug,
  onPlay,
  playing,
}: {
  item: OfflineItem;
  moduleBySlug: Map<string, ModuleOption>;
  onPlay: (t: Track) => void;
  playing: boolean;
}) {
  const [allLessons, setAllLessons] = useState(false);
  const lessons = allLessons ? it.lessons : it.lessons.slice(0, 3);
  const isAudio = it.kind === "audio";
  return (
    <li className="px-5 py-3.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="rounded border border-line px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-muted">{it.ext || "file"}</span>
        {it.modules.map((m) => (
          <ModuleTag key={m} module={moduleBySlug.get(m)} />
        ))}
        {it.addedByYou && <span className="rounded border border-sky-500/50 px-1.5 py-0.5 text-[11px] text-sky-700 dark:text-sky-300">added by you</span>}
        <span className="ml-auto text-xs tabular-nums text-muted">{formatBytes(it.bytes)}</span>
      </div>
      <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        {isAudio ? (
          <button
            type="button"
            onClick={() => onPlay({ href: it.href, title: it.title, detail: it.detail })}
            className="text-left font-medium hover:underline"
            aria-pressed={playing}
          >
            <span className="mr-1.5 text-accent" aria-hidden>
              {playing ? "▮▮" : "▶"}
            </span>
            {it.title}
          </button>
        ) : (
          <a href={it.href} target="_blank" rel="noreferrer" className="font-medium leading-snug hover:underline">
            {it.title}
          </a>
        )}
        {isAudio && (
          <a href={it.href} target="_blank" rel="noreferrer" className="text-xs text-muted underline underline-offset-2">
            open file
          </a>
        )}
      </div>
      {(it.detail || it.licence || it.via) && (
        <p className="mt-0.5 text-sm text-muted">
          {[it.detail, it.licence && `licence: ${it.licence}`, it.via && `from ${it.via}`].filter(Boolean).join(" · ")}
        </p>
      )}
      <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
        {it.libraryHref && (
          <Link href={it.libraryHref} className="text-accent hover:underline">
            Library page
          </Link>
        )}
        {it.doi && (
          <a href={`https://doi.org/${it.doi}`} target="_blank" rel="noreferrer" className="text-muted hover:underline" title="Needs the internet">
            doi:{it.doi}
          </a>
        )}
        {!it.doi && it.source && (
          <a href={it.source} target="_blank" rel="noreferrer" className="max-w-full truncate text-muted hover:underline" title="The original on the web (needs the internet)">
            original on the web
          </a>
        )}
        {lessons.length > 0 && <span className="text-muted">Cited in</span>}
        {lessons.map((l) => (
          <Link key={l.href} href={l.href} className="text-accent hover:underline">
            {l.label}
          </Link>
        ))}
        {it.lessons.length > 3 && !allLessons && (
          <button type="button" onClick={() => setAllLessons(true)} className="text-muted underline underline-offset-2">
            and {it.lessons.length - 3} more
          </button>
        )}
      </p>
    </li>
  );
}

function NotOffline({
  data,
  papers,
  other,
  moduleBySlug,
  filtered,
}: {
  data: OfflineIndex;
  papers: MissingPaper[];
  other: MissingOther[];
  moduleBySlug: Map<string, ModuleOption>;
  filtered: boolean;
}) {
  const c = data.missingPaperCounts;
  const otherBooks = other.filter((m) => m.kind === "book");
  const otherWeb = other.filter((m) => m.kind === "web");
  const otherLectures = other.filter((m) => m.kind !== "book" && m.kind !== "web");
  const doc = (slug: string) => data.docs.find((d) => d.slug === slug);
  const getYourself = doc("get-these-yourself");
  const lecturesDoc = doc("lectures-not-downloaded");
  const missingManifests = data.manifests.filter((m) => !m.present || m.error);

  return (
    <section aria-labelledby="not-offline" className="mt-14 border-t border-line pt-10">
      <h2 id="not-offline" className="text-2xl font-semibold tracking-tight">
        What is not available offline
      </h2>
      <div className="mt-3 max-w-3xl space-y-2 text-muted">
        <p>
          Only copies that are free and legal to keep are downloaded. Everything else stays a web link, and needs the
          internet.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <span className="text-foreground">Paywalled papers.</span> {c.noOpenCopy} cited papers have no free legal copy
            that Europe PMC or OpenAlex knows of.
            {c.notFetched > 0 && ` For ${c.notFetched} more a free copy exists but the download was refused or failed; a re-run with --retry-failed may get them.`}
            {c.notChecked > 0 && ` ${c.notChecked} have not been checked yet (the download may still be running).`}
          </li>
          <li>
            <span className="text-foreground">Books under copyright.</span> {data.booksNotFree} of the core books have no
            free legal copy. The Library keeps a summary of each.
            {getYourself && (
              <>
                {" "}
                <Link href={`/offline/docs/${getYourself.slug}`} className="text-accent underline underline-offset-2">
                  {getYourself.title}
                </Link>{" "}
                lists what to buy or borrow.
              </>
            )}
          </li>
          <li>
            <span className="text-foreground">Lecture videos.</span> Video is not downloaded: where a course allows it,
            transcripts, notes or audio are saved instead.
            {lecturesDoc && (
              <>
                {" "}
                <Link href={`/offline/docs/${lecturesDoc.slug}`} className="text-accent underline underline-offset-2">
                  {lecturesDoc.title}
                </Link>{" "}
                explains which and why.
              </>
            )}
          </li>
          <li>
            <span className="text-foreground">Online-only features.</span> The AI tutor and written-answer feedback call the
            Anthropic API and need the internet. Every lesson, quiz, flashcard, lab, the journal and your progress work
            offline.
          </li>
        </ul>
      </div>

      {data.docs.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Notes on the downloads</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {data.docs.map((d) => (
              <li key={d.slug}>
                <Link href={`/offline/docs/${d.slug}`} className="inline-block rounded-full border border-line bg-card px-3 py-1 text-sm hover:border-foreground/40">
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {papers.length > 0 && (
        <details className="mt-8 rounded-xl border border-line bg-card">
          <summary className="cursor-pointer px-5 py-3 font-semibold">
            Cited papers without an offline copy ({papers.length}
            {filtered ? " matching" : ""}), most cited first
          </summary>
          <ul className="divide-y divide-line border-t border-line">
            {papers.slice(0, 300).map((p) => (
              <li key={p.key} className="px-5 py-3 text-sm">
                <div className="flex flex-wrap items-center gap-1.5">
                  {p.modules.map((m) => (
                    <ModuleTag key={m} module={moduleBySlug.get(m)} />
                  ))}
                  <span className="text-[11px] text-muted">{STATUS_TEXT[p.status] ?? p.status}</span>
                  {p.cited > 0 && <span className="ml-auto text-[11px] text-muted">cited in {p.cited}</span>}
                </div>
                <p className="mt-1">
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className="hover:underline" title="Needs the internet">
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                </p>
                <p className="text-xs text-muted">{[p.authors, p.year && `(${p.year})`].filter(Boolean).join(" ")}</p>
              </li>
            ))}
          </ul>
          {papers.length > 300 && <p className="border-t border-line px-5 py-3 text-xs text-muted">Showing the 300 most cited. Search or pick a module to narrow the list.</p>}
        </details>
      )}

      {otherBooks.length > 0 && <MissingList title="Books without an offline copy" rows={otherBooks} moduleBySlug={moduleBySlug} />}
      {otherWeb.length > 0 && <MissingList title="Reference pages not saved" rows={otherWeb} moduleBySlug={moduleBySlug} />}
      {otherLectures.length > 0 && <MissingList title="Lecture material not downloaded" rows={otherLectures} moduleBySlug={moduleBySlug} />}

      {missingManifests.length > 0 && (
        <p className="mt-6 text-xs text-muted">
          Not found yet:{" "}
          {missingManifests.map((m) => `offline/${m.name}${m.error ? " (being written, could not be read)" : ""}`).join(", ")}. The
          matching downloads have not run or are still running.
        </p>
      )}
    </section>
  );
}

function MissingList({ title, rows, moduleBySlug }: { title: string; rows: MissingOther[]; moduleBySlug: Map<string, ModuleOption> }) {
  const reasons = new Map<string, number>();
  for (const r of rows) reasons.set(r.reason, (reasons.get(r.reason) ?? 0) + 1);
  return (
    <details className="mt-4 rounded-xl border border-line bg-card">
      <summary className="cursor-pointer px-5 py-3 font-semibold">
        {title} ({rows.length})
        <span className="ml-2 text-sm font-normal text-muted">
          {[...reasons.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([r, n]) => `${n} ${r.toLowerCase()}`)
            .join(" · ")}
        </span>
      </summary>
      <ul className="divide-y divide-line border-t border-line">
        {rows.slice(0, 400).map((r, i) => (
          <li key={`${r.title}-${i}`} className="px-5 py-3 text-sm">
            <div className="flex flex-wrap items-center gap-1.5">
              {r.modules.map((m) => (
                <ModuleTag key={m} module={moduleBySlug.get(m)} />
              ))}
              <span className="text-[11px] text-muted">{r.reason}</span>
            </div>
            <p className="mt-1">
              {r.libraryHref ? (
                <Link href={r.libraryHref} className="hover:underline">
                  {r.title}
                </Link>
              ) : r.href ? (
                <a href={r.href} target="_blank" rel="noreferrer" className="hover:underline" title="Needs the internet">
                  {r.title}
                </a>
              ) : (
                r.title
              )}
            </p>
            {r.detail && <p className="text-xs text-muted">{r.detail}</p>}
          </li>
        ))}
      </ul>
    </details>
  );
}
