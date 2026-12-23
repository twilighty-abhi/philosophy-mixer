import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllLessons, getFinishedLesson, getLesson, getNeighbours, MODULES, type Source } from "@/lib/content";
import { CompleteButton } from "@/components/progress";
import { Segments } from "@/components/lesson/blocks";
import { LessonQuiz, StudyTimer, TextEntry } from "@/components/lesson/interactive";
import { TutorPanel } from "@/components/tutor";
import { ReadingProgress } from "@/components/site-header";
import { ArtScope } from "@/components/art/kit";
import { getLessonArt, LessonArt } from "@/components/art/lessons";
import { OfflineLink } from "@/components/offline/offline-link";

export function generateStaticParams() {
  return getAllLessons().map((l) => ({ module: l.moduleSlug, lesson: l.id }));
}

export async function generateMetadata({ params }: PageProps<"/modules/[module]/[lesson]">) {
  const { module: slug, lesson: id } = await params;
  return { title: getLesson(slug, id)?.title ?? "Lesson" };
}

// Sections that would give away answers are folded until opened.
const FOLDED = /^(quiz seeds|flashcard seeds)/i;
const HIDDEN = /^sources/i;

function sourceHref(s: Source) {
  if (s.url) return s.url;
  if (s.doi) return `https://doi.org/${s.doi}`;
  return null;
}

function SourceList({ sources, moduleSlug }: { sources: Source[]; moduleSlug: string }) {
  if (sources.length === 0) return null;
  return (
    <ul className="mt-3 space-y-2 text-sm">
      {sources.map((s) => {
        const href = sourceHref(s);
        const label = [s.authors, s.year ? `(${s.year})` : null].filter(Boolean).join(" ");
        return (
          <li key={s.id} className="leading-relaxed">
            {label && <span>{label}. </span>}
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">
                {s.title ?? s.id}
              </a>
            ) : (
              <span>{s.title ?? s.id}</span>
            )}
            {s.venue && <span className="text-muted">. {s.venue}</span>}
            <OfflineLink doi={s.doi} url={href} ids={[`${moduleSlug}:${s.id}`, s.id]} className="ml-2 align-middle" />
            {s.verified === false && (
              <span className="ml-2 rounded border border-amber-500/60 px-1.5 py-0.5 text-[11px] text-amber-700 dark:text-amber-400">
                citation not confirmed
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

type Neighbour = { moduleSlug: string; id: string; title: string } | null;

function LessonFooter({ lessonKey, prev, next }: { lessonKey: string; prev: Neighbour; next: Neighbour }) {
  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
      <CompleteButton lessonKey={lessonKey} />
      <div className="flex gap-4 text-sm">
        {prev && (
          <Link href={`/modules/${prev.moduleSlug}/${prev.id}`} className="text-muted hover:text-foreground">
            ← Previous
          </Link>
        )}
        {next && (
          <Link href={`/modules/${next.moduleSlug}/${next.id}`} className="font-medium hover:underline">
            Next: {next.title} →
          </Link>
        )}
      </div>
    </div>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 text-xl font-semibold tracking-tight">{children}</h2>;
}

export default async function LessonPage({ params }: PageProps<"/modules/[module]/[lesson]">) {
  const { module: slug, lesson: id } = await params;
  const meta = MODULES.find((m) => m.slug === slug);
  const lesson = meta ? getLesson(slug, id) : null;
  if (!meta || !lesson) notFound();
  const { prev, next } = getNeighbours(lesson.key);
  const finished = getFinishedLesson(slug, id);

  if (finished) {
    const { data } = finished;
    const hasBanner = getLessonArt(slug, id) !== null;
    return (
      <article className="mx-auto max-w-3xl">
        <StudyTimer />
        <ReadingProgress />
        <Link href={`/modules/${slug}`} className="text-sm text-muted hover:text-foreground">
          ← {meta.title}
        </Link>
        {hasBanner && (
          <ArtScope hue={meta.hue} className="mt-5 overflow-hidden rounded-2xl border border-line">
            <LessonArt moduleSlug={slug} lessonId={id} className="block h-auto w-full" />
          </ArtScope>
        )}
        <p className="mt-5 text-sm font-medium" style={{ color: `oklch(0.55 0.13 ${meta.hue})` }}>
          Module {meta.number} · week {finished.week} · lesson {finished.lesson} · about {finished.minutes} minutes
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{finished.title}</h1>
        {finished.summary && <p className="mt-3 text-lg text-muted">{finished.summary}</p>}

        {finished.objectives.length > 0 && (
          <section className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">By the end you can</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {finished.objectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-8">
          <Segments segments={finished.segments} />
        </div>

        {data.quiz.length > 0 && (
          <section>
            <H2>Check what stuck</H2>
            <p className="mb-4 mt-1 text-sm text-muted">Answer from memory. Your first try on each question is the one that is recorded.</p>
            <LessonQuiz lessonKey={finished.key} questions={data.quiz} />
          </section>
        )}

        {data.written && (
          <section>
            <H2>In your own words</H2>
            <div className="mt-4">
              <TextEntry lessonKey={finished.key} kind="written" prompt={data.written.prompt} guidance={data.written.guidance} />
            </div>
          </section>
        )}

        {data.reflection && (
          <section>
            <H2>Reflect</H2>
            <div className="mt-4">
              <TextEntry lessonKey={finished.key} kind="reflection" prompt={data.reflection} rows={4} />
            </div>
          </section>
        )}

        {data.deeper && data.deeper.length > 0 && (
          <section>
            <H2>Go deeper</H2>
            <ul className="mt-3 space-y-3 text-sm">
              {data.deeper.map((d) => (
                <li key={d.title}>
                  <span className="mr-2 rounded border border-line px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-muted">
                    {d.kind}
                  </span>
                  {d.url ? (
                    <a href={d.url} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">
                      {d.title}
                    </a>
                  ) : (
                    d.title
                  )}
                  {d.url && <OfflineLink url={d.url} className="ml-2 align-middle" />}
                  <span className="block text-muted">{d.why}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {finished.sources.length > 0 && (
          <details className="mt-12 rounded-xl border border-line bg-card">
            <summary className="cursor-pointer px-5 py-3 font-semibold">Sources ({finished.sources.length})</summary>
            <div className="border-t border-line px-5 pb-4">
              <SourceList sources={finished.sources} moduleSlug={slug} />
            </div>
          </details>
        )}

        {data.cards.length > 0 && (
          <p className="mt-8 text-sm text-muted">
            Marking this lesson complete adds its {data.cards.length} flashcards to your review deck.
          </p>
        )}
        <LessonFooter lessonKey={finished.key} prev={prev} next={next} />
        <TutorPanel lessonKey={finished.key} lessonTitle={finished.title} />
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link href={`/modules/${slug}`} className="text-sm text-muted hover:text-foreground">
        ← {meta.title}
      </Link>
      <p className="mt-4 text-sm font-medium" style={{ color: `oklch(0.55 0.13 ${meta.hue})` }}>
        Module {meta.number} · week {lesson.week} · lesson {lesson.lesson}
      </p>
      <h1 className="text-3xl font-semibold tracking-tight">{lesson.title}</h1>

      <p className="mt-4 rounded-md border border-line bg-card px-4 py-2 text-sm text-muted">
        This is the research brief for the lesson. The finished lesson, with its visuals and quiz, will be written from
        it.
      </p>

      {lesson.objectives.length > 0 && (
        <section className="mt-6 rounded-xl border border-line bg-card p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">By the end you can</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {lesson.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      )}

      {lesson.sections
        .filter((s) => !HIDDEN.test(s.heading))
        .map((s) =>
          FOLDED.test(s.heading) ? (
            <details key={s.heading} className="mt-8 rounded-xl border border-line bg-card">
              <summary className="cursor-pointer px-5 py-3 font-semibold">{s.heading} (answers inside)</summary>
              <div className="prose border-t border-line px-5 py-4">
                <Markdown remarkPlugins={[remarkGfm]}>{s.body}</Markdown>
              </div>
            </details>
          ) : (
            <section key={s.heading} className="mt-10">
              <h2 className="text-xl font-semibold tracking-tight">{s.heading}</h2>
              <div className="prose mt-3">
                <Markdown remarkPlugins={[remarkGfm]}>{s.body}</Markdown>
              </div>
            </section>
          ),
        )}

      {lesson.sources.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">Sources</h2>
          <SourceList sources={lesson.sources} moduleSlug={slug} />
        </section>
      )}

      <LessonFooter lessonKey={lesson.key} prev={prev} next={next} />
    </article>
  );
}
