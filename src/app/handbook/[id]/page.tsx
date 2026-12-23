import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/findings";
import { artVars, ArtScope } from "@/components/art/kit";
import { handbookCovers } from "@/components/art/covers/handbook";
import { KIND_HUE, kindSpots } from "@/components/art/spots/kinds";
import { categoryColour, KIND_LABEL } from "@/components/handbook/meta";
import {
  getCategoryNeighbours,
  getFinding,
  getHandbookCategory,
  getHandbookEntries,
  getHandbookEntry,
  resolveLessons,
} from "@/lib/handbook";

// Typed by hand so this route does not depend on generated route types.
type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getHandbookEntries().map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const e = getHandbookEntry(id);
  return e ? { title: e.name, description: e.oneLine } : { title: "Handbook" };
}

const STATUS_MEANING: Record<string, string> = {
  replicated: "Independent attempts have found it again.",
  mixed: "Some tests support it and some do not, or it holds only in some forms.",
  disputed: "Researchers disagree about whether it is real or what it means.",
  failed: "Large, careful attempts did not find it.",
  "not-tested": "There is no replication test of it in the course library.",
};

function Block({ title, children, tone }: { title: string; children: ReactNode; tone?: "watch" | "help" }) {
  const border =
    tone === "watch" ? "border-l-amber-500" : tone === "help" ? "border-l-emerald-600" : "border-l-transparent";
  return (
    <section className={`rounded-xl border border-line border-l-4 ${border} bg-card px-5 py-4`}>
      <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">{title}</h2>
      <div className="mt-2 leading-relaxed">{children}</div>
    </section>
  );
}

export default async function HandbookEntryPage({ params }: Props) {
  const { id } = await params;
  const entry = getHandbookEntry(id);
  if (!entry) notFound();

  const category = getHandbookCategory(entry.category);
  const hue = category?.hue ?? 0;
  const Cover = category ? (handbookCovers[category.id] ?? null) : null;
  const KindSpot = kindSpots[entry.kind] ?? null;
  const finding = getFinding(entry.evidence.findingId);
  const lessons = resolveLessons(entry.lessons);
  const related = entry.related.map((r) => getHandbookEntry(r)).filter((r) => r !== null);
  const { prev, next } = getCategoryNeighbours(entry);
  const evidenceHref = finding?.evidence_url && /^https?:\/\//.test(finding.evidence_url) ? finding.evidence_url : null;

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link href="/handbook" className="text-sm text-muted hover:text-foreground">
          ← Handbook
        </Link>
        {category && Cover && (
          <ArtScope
            hue={hue}
            className="mt-4 overflow-hidden rounded-2xl border border-line bg-[var(--art-wash)] sm:flex sm:items-center"
          >
            <Cover className="block h-auto w-full sm:w-60 sm:shrink-0" />
            <div className="px-5 py-4 sm:pl-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted">Handbook group</p>
              <Link
                href={`/handbook#cat-${category.id}`}
                className="mt-1 inline-block text-lg font-semibold leading-snug hover:underline"
                style={{ color: categoryColour(hue, "text") }}
              >
                {category.name}
              </Link>
              <p className="mt-1 text-sm leading-snug text-muted">{category.description}</p>
            </div>
          </ArtScope>
        )}
        <p className="mt-5 flex flex-wrap items-center gap-x-2 text-sm">
          {KindSpot && (
            <span
              style={artVars(KIND_HUE[entry.kind] ?? 220)}
              className="inline-block h-8 w-8 shrink-0 overflow-hidden rounded-full border border-line"
              aria-hidden="true"
            >
              <KindSpot className="block h-full w-full" />
            </span>
          )}
          <span className="font-medium">{KIND_LABEL[entry.kind]}</span>
          <span className="text-muted">in</span>
          {category ? (
            <Link
              href={`/handbook#cat-${category.id}`}
              className="font-medium hover:underline"
              style={{ color: categoryColour(hue, "text") }}
            >
              {category.name}
            </Link>
          ) : (
            <span className="text-muted">{entry.category}</span>
          )}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{entry.name}</h1>
        {entry.aka && entry.aka.length > 0 && (
          <p className="mt-1 text-sm text-muted">Also called: {entry.aka.join("; ")}</p>
        )}
        <p className="mt-4 text-lg leading-relaxed">{entry.oneLine}</p>
      </div>

      <section className="rounded-xl border border-line bg-card px-5 py-4" aria-labelledby="hb-evidence">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="hb-evidence" className="text-sm font-semibold uppercase tracking-wide text-muted">
            How well it has held up
          </h2>
          <StatusBadge status={entry.evidence.status} />
        </div>
        <p className="mt-2 leading-relaxed">{entry.evidence.note}</p>
        <p className="mt-1 text-sm text-muted">{STATUS_MEANING[entry.evidence.status]}</p>
        {finding && (
          <div className="mt-4 rounded-lg border border-line px-4 py-3 text-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-muted">From the replication record</p>
            <p className="mt-1 font-medium">{finding.finding}</p>
            <p className="mt-1 text-muted">{finding.summary}</p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              <Link href={`/evidence#finding-${finding.id}`} className="text-accent underline underline-offset-2">
                See it on the Evidence page
              </Link>
              {evidenceHref && (
                <a href={evidenceHref} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">
                  Replication evidence
                </a>
              )}
            </p>
          </div>
        )}
      </section>

      <Block title="What it is">
        <p>{entry.explanation}</p>
      </Block>

      <Block title="An example">
        <p>{entry.example}</p>
      </Block>

      {entry.watchFor && (
        <Block title="How to spot it" tone="watch">
          <p>{entry.watchFor}</p>
        </Block>
      )}

      {entry.counter && (
        <Block title="What helps" tone="help">
          <p>{entry.counter}</p>
        </Block>
      )}

      {entry.origin && (
        <Block title="Where it comes from">
          <p>{entry.origin}</p>
        </Block>
      )}

      {lessons.length > 0 && (
        <section aria-labelledby="hb-lessons">
          <h2 id="hb-lessons" className="text-lg font-semibold">
            Lessons that teach it
          </h2>
          <ul className="mt-2 divide-y divide-line rounded-xl border border-line bg-card">
            {lessons.map((l) => (
              <li key={l.key}>
                <Link href={l.href} className="block px-5 py-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]">
                  <span className="block text-xs text-muted">
                    Module {l.moduleNumber} · {l.moduleTitle}
                  </span>
                  <span className="font-medium">{l.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {lessons.length === 0 && (
        <p className="rounded-xl border border-line bg-card px-5 py-4 text-sm text-muted">
          This idea is not taught in a lesson.{" "}
          {finding ? (
            <Link href={`/evidence#finding-${finding.id}`} className="text-accent underline underline-offset-2">
              See its row on the Evidence page
            </Link>
          ) : (
            "It is listed here for reference."
          )}
        </p>
      )}

      {related.length > 0 && (
        <section aria-labelledby="hb-related">
          <h2 id="hb-related" className="text-lg font-semibold">
            Related ideas
          </h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {related.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/handbook/${r.id}`}
                  className="inline-flex items-baseline gap-1.5 rounded-full border border-line bg-card px-3 py-1 text-sm hover:border-muted"
                >
                  {r.name}
                  <span className="text-xs text-muted">{KIND_LABEL[r.kind]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(prev || next) && (
        <nav aria-label="More in this group" className="flex flex-wrap justify-between gap-4 border-t border-line pt-5 text-sm">
          {prev ? (
            <Link href={`/handbook/${prev.id}`} className="text-muted hover:text-foreground">
              ← {prev.name}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/handbook/${next.id}`} className="font-medium hover:underline">
              {next.name} →
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
