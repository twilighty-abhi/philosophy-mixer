import { getAllLessons, MODULES } from "@/lib/content";
import { JournalList } from "@/components/journal";
import type { LessonIndex } from "@/components/review";

export const metadata = { title: "Journal" };

export default function JournalPage() {
  const titles = new Map(MODULES.map((m) => [m.slug, m.title]));
  const lessons: LessonIndex = Object.fromEntries(
    getAllLessons().map((l) => [l.key, { title: l.title, module: titles.get(l.moduleSlug) ?? "" }]),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Journal</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Your written answers and reflections from every lesson, newest first, with the tutor&apos;s feedback where you
          asked for it.
        </p>
      </div>
      <JournalList lessons={lessons} />
    </div>
  );
}
