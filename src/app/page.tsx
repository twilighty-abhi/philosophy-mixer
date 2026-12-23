import Link from "next/link";
import { getAllLessons, getCourse, MODULES } from "@/lib/content";
import { NextUp, ProgressBar, type NextUpItem } from "@/components/progress";
import { TodayStrip } from "@/components/dashboard";

export default function Home() {
  const course = getCourse();
  const titles = new Map(MODULES.map((m) => [m.slug, m.title]));
  const items: NextUpItem[] = getAllLessons().map((l) => ({
    key: l.key,
    title: l.title,
    href: `/modules/${l.moduleSlug}/${l.id}`,
    moduleTitle: titles.get(l.moduleSlug) ?? "",
    week: l.week,
  }));
  const weeks = course.reduce((n, m) => n + m.weeks, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">How the mind works</h1>
        <p className="mt-2 max-w-2xl text-muted">
          {course.length} modules, {weeks} weeks and {items.length} lessons on psychology and philosophy, each built
          from cited research with its evidence strength shown.
        </p>
      </div>

      <TodayStrip />

      <NextUp items={items} />

      <ol className="grid gap-4 sm:grid-cols-2">
        {course.map((m) => (
          <li key={m.slug}>
            <Link
              href={`/modules/${m.slug}`}
              className="flex h-full flex-col rounded-xl border border-line bg-card p-5 transition-shadow hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold text-white"
                  style={{ background: `oklch(0.55 0.13 ${m.hue})` }}
                >
                  {m.number}
                </span>
                <div>
                  <h2 className="font-semibold leading-snug">{m.title}</h2>
                  <p className="mt-0.5 text-xs text-muted">
                    {m.weeks} {m.weeks === 1 ? "week" : "weeks"}
                  </p>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm text-muted">{m.blurb}</p>
              <div className="mt-4">
                <ProgressBar keys={m.lessonKeys} hue={m.hue} />
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
