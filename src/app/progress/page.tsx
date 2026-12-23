import { getCourse, getFinishedKeys } from "@/lib/content";
import { ProgressDashboard, type ModuleRow } from "@/components/dashboard";
import { PageCover } from "@/components/art/covers/pages";

export const metadata = { title: "Progress" };

export default function ProgressPage() {
  const finished = getFinishedKeys();
  const modules: ModuleRow[] = getCourse().map((m) => ({
    slug: m.slug,
    number: m.number,
    title: m.title,
    hue: m.hue,
    lessonKeys: m.lessonKeys,
    finished: m.lessonKeys.filter((k) => finished.has(k)).length,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-6">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-semibold tracking-tight">Progress</h1>
          <p className="mt-2 max-w-2xl text-muted">
            What you have completed, how well you recall it, and how much time you have put in. Quiz accuracy counts only
            your first answer to each question.
          </p>
        </div>
        <PageCover page="progress" />
      </div>
      <ProgressDashboard modules={modules} />
    </div>
  );
}
