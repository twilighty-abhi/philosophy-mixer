import Link from "next/link";
import { notFound } from "next/navigation";
import { MODULES } from "@/lib/content";
import { courseDocSlugs, getCourseDoc } from "@/lib/library";
import { LibraryMarkdown } from "@/components/reference/markdown";
import { OfflineFiles } from "@/components/offline/offline-link";

type Props = { params: Promise<{ course: string }> };

export function generateStaticParams() {
  return courseDocSlugs().map((course) => ({ course }));
}

export async function generateMetadata({ params }: Props) {
  const { course } = await params;
  const doc = getCourseDoc(course);
  return { title: doc?.course?.title ?? doc?.title ?? "Course" };
}

const META_LABELS: Record<string, string> = {
  institution: "Institution",
  lecturer: "Lecturer",
  host: "Host",
  level: "Level",
  licence: "Licence",
  recorded: "Recorded",
  format: "Format",
  verified: "Verified",
};

export default async function CoursePage({ params }: Props) {
  const { course: slug } = await params;
  const doc = getCourseDoc(slug);
  if (!doc) notFound();
  const { course, meta, markdown } = doc;
  const modules = MODULES.filter((m) => course?.modules.includes(m.slug));
  const url = course?.url ?? meta.url?.match(/https?:\/\/\S+/)?.[0] ?? null;
  const rows = Object.entries(meta).filter(([k, v]) => v && k !== "course" && k !== "url");

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/library#courses" className="text-sm text-muted hover:text-foreground">
        ← Library
      </Link>
      <p className="mt-4 text-sm font-medium text-muted">{course ? course.kind : "Notes"}</p>
      <h1 className="text-3xl font-semibold tracking-tight">{course?.title ?? doc.title}</h1>
      {course && (course.institution || course.lecturer) && (
        <p className="mt-1 text-lg text-muted">{[course.institution, course.lecturer].filter(Boolean).join(" · ")}</p>
      )}

      {(rows.length > 0 || modules.length > 0 || url) && (
        <dl className="mt-5 grid gap-x-6 gap-y-2 rounded-xl border border-line bg-card p-5 text-sm sm:grid-cols-[auto_1fr]">
          {url && (
            <>
              <dt className="text-muted">Link</dt>
              <dd>
                <a href={url} target="_blank" rel="noreferrer" className="break-all text-accent underline underline-offset-2">
                  {url}
                </a>
              </dd>
            </>
          )}
          {modules.length > 0 && (
            <>
              <dt className="text-muted">Supports</dt>
              <dd className="flex flex-wrap gap-x-3 gap-y-1">
                {modules.map((m) => (
                  <Link key={m.slug} href={`/modules/${m.slug}`} className="hover:underline" style={{ color: `oklch(0.5 0.13 ${m.hue})` }}>
                    {m.number}. {m.title}
                  </Link>
                ))}
              </dd>
            </>
          )}
          {course?.status && (
            <>
              <dt className="text-muted">Lecture list</dt>
              <dd>{course.status}</dd>
            </>
          )}
          {rows.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-muted">{META_LABELS[k] ?? k.charAt(0).toUpperCase() + k.slice(1)}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}

      <OfflineFiles course={slug} />

      <div className="lesson-prose mt-8">
        <LibraryMarkdown markdown={markdown} base="courses" />
      </div>
    </article>
  );
}
