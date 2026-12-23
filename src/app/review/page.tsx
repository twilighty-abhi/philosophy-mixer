import { getAllLessons, MODULES } from "@/lib/content";
import { ReviewSession, type LessonIndex } from "@/components/review";
import { StudyTimer } from "@/components/lesson/interactive";

export const metadata = { title: "Review" };

export default function ReviewPage() {
  const titles = new Map(MODULES.map((m) => [m.slug, m.title]));
  const lessons: LessonIndex = Object.fromEntries(
    getAllLessons().map((l) => [l.key, { title: l.title, module: titles.get(l.moduleSlug) ?? "" }]),
  );

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <StudyTimer />
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Review</h1>
        <p className="mt-2 text-muted">
          Recall each answer before you reveal it, then rate how it went. Cards you struggle with come back sooner;
          cards you know well wait longer.
        </p>
      </div>
      <ReviewSession lessons={lessons} />
    </div>
  );
}
