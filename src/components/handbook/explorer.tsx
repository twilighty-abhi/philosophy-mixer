"use client";

import Link from "next/link";
import { memo, useDeferredValue, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { StatusBadge } from "@/components/findings";
import { artVars, ArtScope } from "@/components/art/kit";
import { getHandbookCover } from "@/components/art/covers/handbook";
import { KIND_HUE, kindSpots } from "@/components/art/spots/kinds";
import {
  categoryColour,
  KIND_LABEL,
  KINDS,
  letterOf,
  STATUS_BAR,
  STATUS_LABEL,
  STATUSES,
  type EvidenceStatus,
  type HandbookCategory,
  type HandbookRow,
  type Kind,
} from "./meta";

type View = "category" | "az";

const LETTERS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "#"];

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

type Prepared = HandbookRow & { letter: string; hay: string; nameKey: string };

/** The small illustration for a kind, sized for a filter chip. */
function KindIcon({ kind }: { kind: Kind }) {
  const Spot = kindSpots[kind];
  if (!Spot) return null;
  return (
    <span style={artVars(KIND_HUE[kind] ?? 220)} className="inline-block h-5 w-5 shrink-0 overflow-hidden rounded-full" aria-hidden="true">
      <Spot className="block h-full w-full" />
    </span>
  );
}

function chip(active: boolean, pad = "px-3") {
  return `rounded-full border ${pad} py-1 text-sm transition-colors ${
    active ? "border-foreground bg-foreground text-background" : "border-line hover:border-muted"
  }`;
}

export function HandbookExplorer({ rows, categories }: { rows: HandbookRow[]; categories: HandbookCategory[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [kind, setKind] = useState<Kind | "all">("all");
  const [status, setStatus] = useState<EvidenceStatus | "all">("all");
  const [view, setView] = useState<View>("category");
  const deferredQuery = useDeferredValue(query);

  const prepared = useMemo<Prepared[]>(
    () =>
      rows.map((r) => ({
        ...r,
        letter: letterOf(r.name),
        nameKey: fold(r.name),
        hay: fold([r.name, ...r.aka, r.oneLine, KIND_LABEL[r.kind]].join(" \u0001 ")),
      })),
    [rows],
  );

  const catById = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);

  // Per-category counts and evidence mix, for the overview.
  const overview = useMemo(() => {
    const m = new Map<string, { total: number; byStatus: Record<string, number> }>();
    for (const c of categories) m.set(c.id, { total: 0, byStatus: {} });
    for (const r of rows) {
      const o = m.get(r.category);
      if (!o) continue;
      o.total++;
      o.byStatus[r.status] = (o.byStatus[r.status] ?? 0) + 1;
    }
    return m;
  }, [rows, categories]);
  const maxCount = Math.max(1, ...[...overview.values()].map((o) => o.total));

  const kindCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const r of rows) c[r.kind] = (c[r.kind] ?? 0) + 1;
    return c;
  }, [rows]);
  const statusCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const r of rows) c[r.status] = (c[r.status] ?? 0) + 1;
    return c;
  }, [rows]);

  const shown = useMemo(() => {
    const terms = fold(deferredQuery).split(/\s+/).filter(Boolean);
    return prepared.filter(
      (r) =>
        (category === "all" || r.category === category) &&
        (kind === "all" || r.kind === kind) &&
        (status === "all" || r.status === status) &&
        terms.every((t) => r.hay.includes(t)),
    );
  }, [prepared, deferredQuery, category, kind, status]);

  const lettersShown = useMemo(() => new Set(shown.map((r) => r.letter)), [shown]);

  const filtered = category !== "all" || kind !== "all" || status !== "all" || query.trim() !== "";
  const reset = () => {
    setQuery("");
    setCategory("all");
    setKind("all");
    setStatus("all");
  };

  const jump = (letter: string) => {
    if (view !== "az") flushSync(() => setView("az"));
    document.getElementById(`letter-${letter === "#" ? "num" : letter}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pickCategory = (id: string) => {
    setCategory((c) => (c === id ? "all" : id));
    document.getElementById("handbook-entries")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="space-y-8">
      <section aria-labelledby="hb-overview">
        <h2 id="hb-overview" className="text-lg font-semibold">
          How the ideas are grouped
        </h2>
        <p className="mt-1 text-sm text-muted">
          Pick a group to see only its entries. The coloured strip shows how the group&apos;s ideas have fared when tested.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const o = overview.get(c.id)!;
            const active = category === c.id;
            const Cover = getHandbookCover(c.id);
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => pickCategory(c.id)}
                  aria-pressed={active}
                  className={`flex h-full w-full flex-col overflow-hidden rounded-xl border bg-card p-4 text-left transition-colors hover:border-muted ${
                    active ? "border-foreground" : "border-line"
                  }`}
                >
                  {Cover && (
                    <ArtScope hue={c.hue} className="-mx-4 -mt-4 mb-3 border-b border-line">
                      <Cover className="block h-auto w-full" />
                    </ArtScope>
                  )}
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-medium" style={{ color: categoryColour(c.hue, "text") }}>
                      {c.name}
                    </span>
                    <span className="text-sm tabular-nums text-muted">{o.total}</span>
                  </span>
                  <span className="mt-1 text-sm leading-snug text-muted">{c.description}</span>
                  <span className="mt-auto block pt-3" aria-hidden="true">
                    <span className="block h-1.5 rounded-full bg-line">
                      <span
                        className="block h-1.5 rounded-full"
                        style={{ width: `${(o.total / maxCount) * 100}%`, background: categoryColour(c.hue) }}
                      />
                    </span>
                    <span className="mt-1.5 flex h-1.5 overflow-hidden rounded-full">
                      {STATUSES.filter((s) => o.byStatus[s]).map((s) => (
                        <span key={s} className={STATUS_BAR[s]} style={{ width: `${(o.byStatus[s] / o.total) * 100}%` }} />
                      ))}
                    </span>
                  </span>
                  <span className="sr-only">
                    {STATUSES.filter((s) => o.byStatus[s])
                      .map((s) => `${o.byStatus[s]} ${STATUS_LABEL[s].toLowerCase()}`)
                      .join(", ")}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted" aria-hidden="true">
          {STATUSES.map((s) => (
            <span key={s} className="inline-flex items-center gap-1.5">
              <span className={`inline-block h-2 w-2 rounded-full ${STATUS_BAR[s]}`} />
              {STATUS_LABEL[s]}
            </span>
          ))}
        </p>
      </section>

      <section id="handbook-entries" aria-label="Entries" className="scroll-mt-4">
        <div className="sticky top-0 z-10 -mx-5 border-b border-line bg-background/95 px-5 py-3 backdrop-blur">
          <div className="flex flex-wrap gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search names, other names and summaries"
              aria-label="Search the handbook"
              className="min-w-56 flex-1 rounded-md border border-line bg-card px-3 py-2 text-sm"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by group"
              className="rounded-md border border-line bg-card px-3 py-2 text-sm"
            >
              <option value="all">All groups</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="flex rounded-md border border-line bg-card p-0.5 text-sm" role="group" aria-label="Order">
              {(["category", "az"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setView(v)}
                  aria-pressed={view === v}
                  className={`rounded px-3 py-1.5 ${view === v ? "bg-foreground text-background" : "text-muted hover:text-foreground"}`}
                >
                  {v === "category" ? "By group" : "A to Z"}
                </button>
              ))}
            </div>
          </div>
          <nav aria-label="Jump to letter" className="mt-2 flex flex-wrap gap-0.5 text-xs">
            {LETTERS.map((l) => {
              const on = lettersShown.has(l);
              return (
                <button
                  key={l}
                  type="button"
                  disabled={!on}
                  onClick={() => jump(l)}
                  aria-label={l === "#" ? "Jump to entries starting with a number or symbol" : `Jump to ${l}`}
                  className={`h-7 w-7 rounded font-medium ${on ? "hover:bg-foreground hover:text-background" : "text-muted/40"}`}
                >
                  {l}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium uppercase tracking-wide text-muted">Kind</span>
            <button type="button" onClick={() => setKind("all")} aria-pressed={kind === "all"} className={chip(kind === "all")}>
              All
            </button>
            {KINDS.filter((k) => kindCounts[k]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKind(kind === k ? "all" : k)}
                aria-pressed={kind === k}
                className={`${chip(kind === k, "pl-1 pr-3")} inline-flex items-center gap-1.5`}
              >
                <KindIcon kind={k} />
                {KIND_LABEL[k]} <span className="tabular-nums opacity-70">{kindCounts[k]}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium uppercase tracking-wide text-muted">Evidence</span>
            <button type="button" onClick={() => setStatus("all")} aria-pressed={status === "all"} className={chip(status === "all")}>
              All
            </button>
            {STATUSES.filter((s) => statusCounts[s]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(status === s ? "all" : s)}
                aria-pressed={status === s}
                className={chip(status === s)}
              >
                {STATUS_LABEL[s]} <span className="tabular-nums opacity-70">{statusCounts[s]}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-4 text-sm text-muted" aria-live="polite">
          {shown.length} of {rows.length} {rows.length === 1 ? "entry" : "entries"}
          {filtered && (
            <>
              {" · "}
              <button type="button" onClick={reset} className="text-accent underline underline-offset-2">
                Clear filters
              </button>
            </>
          )}
        </p>

        {shown.length === 0 ? (
          <p className="mt-3 rounded-xl border border-line bg-card px-5 py-6 text-sm text-muted">Nothing matches those filters.</p>
        ) : view === "category" ? (
          <div className="mt-3 space-y-8">
            {categories.map((c) => {
              const list = shown.filter((r) => r.category === c.id);
              if (list.length === 0) return null;
              return (
                <section key={c.id} id={`cat-${c.id}`} className="scroll-mt-32" aria-labelledby={`cat-h-${c.id}`}>
                  <h3 id={`cat-h-${c.id}`} className="flex items-baseline gap-2 border-l-4 pl-3 font-semibold" style={{ borderColor: categoryColour(c.hue) }}>
                    {c.name} <span className="text-sm font-normal tabular-nums text-muted">{list.length}</span>
                  </h3>
                  <p className="mt-1 pl-4 text-sm text-muted">{c.description}</p>
                  <EntryList rows={list} catById={catById} showCategory={false} />
                </section>
              );
            })}
          </div>
        ) : (
          <div className="mt-3 space-y-6">
            {LETTERS.filter((l) => lettersShown.has(l)).map((l) => {
              const list = shown.filter((r) => r.letter === l).sort((a, b) => a.nameKey.localeCompare(b.nameKey));
              return (
                <section key={l} id={`letter-${l === "#" ? "num" : l}`} className="scroll-mt-32" aria-label={l === "#" ? "Numbers and symbols" : `Letter ${l}`}>
                  <h3 className="text-2xl font-semibold tracking-tight">{l}</h3>
                  <EntryList rows={list} catById={catById} showCategory />
                </section>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

const EntryList = memo(function EntryList({
  rows,
  catById,
  showCategory,
}: {
  rows: Prepared[];
  catById: Map<string, HandbookCategory>;
  showCategory: boolean;
}) {
  return (
    <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-card">
      {rows.map((r) => {
        const c = catById.get(r.category);
        return (
          <li key={r.id} className="[contain-intrinsic-size:auto_76px] [content-visibility:auto]">
            <Link
              href={`/handbook/${r.id}`}
              className="flex flex-col gap-1 px-5 py-3 hover:bg-black/[0.03] sm:flex-row sm:items-start sm:gap-4 dark:hover:bg-white/[0.04]"
            >
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-medium">{r.name}</span>
                  <span className="text-xs text-muted">{KIND_LABEL[r.kind]}</span>
                  {showCategory && c && (
                    <span className="text-xs" style={{ color: categoryColour(c.hue, "text") }}>
                      {c.name}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block text-sm text-muted">{r.oneLine}</span>
              </span>
              <span className="shrink-0 sm:pt-0.5">
                <StatusBadge status={r.status} />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
});
