import Link from "next/link";
import { getAllLessons, getCourse, MODULES } from "@/lib/content";
import { NextUp, ProgressBar, type NextUpItem } from "@/components/progress";
import { TodayStrip } from "@/components/dashboard";
import { ArtScope } from "@/components/art/kit";
import { HOME_HUE, HomeHero } from "@/components/art/covers/home";
import { getModuleCover, ModuleCover } from "@/components/art/covers/modules";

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
      <section className="flex flex-col overflow-hidden rounded-2xl border border-line bg-card md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <h1 className="text-3xl font-semibold tracking-tight">How the mind works</h1>
          <p className="mt-2 max-w-2xl text-muted">
            {course.length} modules, {weeks} weeks and {items.length} lessons on psychology and philosophy, each built
            from cited research with its evidence strength shown.
          </p>
        </div>
        <ArtScope
          hue={HOME_HUE}
          className="order-first flex items-center border-b border-line bg-[var(--art-wash)] md:order-last md:border-b-0 md:border-l"
        >
          <HomeHero className="block h-auto w-full" />
        </ArtScope>
      </section>

      <TodayStrip />

      <NextUp items={items} />

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {course.map((m) => {
          const hasCover = Boolean(getModuleCover(m.slug));
          return (
            <li key={m.slug}>
              <Link
                href={`/modules/${m.slug}`}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-shadow hover:shadow-md"
              >
                {hasCover && (
                  <ArtScope hue={m.hue} className="border-b border-line">
                    <ModuleCover slug={m.slug} className="block h-auto w-full" />
                  </ArtScope>
                )}
                <div className="flex flex-1 flex-col p-5">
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
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
