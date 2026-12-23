import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourse, getFinishedKeys, getWeeks, MODULES } from "@/lib/content";
import { LessonTick, ProgressBar } from "@/components/progress";
import { labsFor } from "@/lib/labs";

export function generateStaticParams() {
  return getCourse().map((m) => ({ module: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/modules/[module]">) {
  const { module: slug } = await params;
  return { title: MODULES.find((m) => m.slug === slug)?.title ?? "Module" };
}

export default async function ModulePage({ params }: PageProps<"/modules/[module]">) {
  const { module: slug } = await params;
  const meta = MODULES.find((m) => m.slug === slug);
  if (!meta) notFound();
  const weeks = getWeeks(slug);
  if (weeks.length === 0) notFound();
  const keys = weeks.flatMap((w) => w.lessons.map((l) => l.key));
  const finished = getFinishedKeys();

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-sm text-muted hover:text-foreground">
          ← All modules
        </Link>
        <p className="mt-4 text-sm font-medium" style={{ color: `oklch(0.55 0.13 ${meta.hue})` }}>
          Module {meta.number}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{meta.title}</h1>
        <p className="mt-2 max-w-2xl text-muted">{meta.blurb}</p>
        <div className="mt-5 max-w-md">
          <ProgressBar keys={keys} hue={meta.hue} />
        </div>
      </div>

      <ol className="space-y-6">
        {weeks.map((w) => (
          <li key={w.number} className="rounded-xl border border-line bg-card">
            <div className="border-b border-line px-5 py-3">
              <h2 className="font-semibold">
                Week {w.number}
                {w.title && <span className="font-normal text-muted"> · {w.title}</span>}
              </h2>
            </div>
            <ul className="divide-y divide-line">
              {w.lessons.map((l) => (
                <li key={l.id}>
                  <Link
                    href={`/modules/${slug}/${l.id}`}
                    className="flex items-start gap-3 px-5 py-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                  >
                    <span className="mt-0.5">
                      <LessonTick lessonKey={l.key} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">
                        {l.title}
                        {!finished.has(l.key) && (
                          <span
                            title="This lesson is not written yet. The page shows its research brief."
                            className="ml-2 inline-block rounded border border-line px-1.5 py-px align-[2px] text-[10px] font-medium uppercase tracking-wide text-muted"
                          >
                            Brief only
                          </span>
                        )}
                      </span>
                      {l.objectives[0] && <span className="mt-0.5 block text-sm text-muted">{l.objectives[0]}</span>}
                    </span>
                  </Link>
                </li>
              ))}
              {labsFor(slug, w.number).map((lab) => (
                <li key={lab.id}>
                  <Link
                    href={`/labs/${lab.id}`}
                    className="flex items-start gap-3 px-5 py-3 text-sm hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                  >
                    <span className="mt-0.5 rounded bg-accent px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-background">
                      Lab
                    </span>
                    <span>
                      <span className="block font-medium">{lab.title}</span>
                      <span className="block text-muted">{lab.description}</span>
                    </span>
                  </Link>
                </li>
              ))}
              {w.lab && labsFor(slug, w.number).length === 0 && (
                <li className="flex items-start gap-3 px-5 py-3 text-sm text-muted">
                  <span className="mt-0.5 rounded border border-line px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide">
                    Lab idea
                  </span>
                  <span>{w.lab}. The lesson visuals cover this; no separate lab page.</span>
                </li>
              )}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
