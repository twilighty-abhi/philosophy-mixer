import { compactLessons, getBooks, getCourses, getSources, moduleRefs } from "@/lib/library";
import { LibraryExplorer } from "@/components/reference/library-explorer";
import { DataBackup } from "@/components/reference/data-backup";
import Link from "next/link";
import { PageCover } from "@/components/art/covers/pages";

export const metadata = { title: "Library" };

function compactSources(sources: ReturnType<typeof getSources>["sources"]) {
  const { rows, lessons } = compactLessons(sources);
  return { sources: rows, lessons };
}

export default function LibraryPage() {
  const { sources } = getSources();
  const books = getBooks();
  const courses = getCourses();
  const modules = moduleRefs().filter(
    (m) =>
      sources.some((s) => s.modules.includes(m.slug)) ||
      books.some((b) => b.modules.includes(m.slug)) ||
      courses.some((c) => c.modules.includes(m.slug)),
  );
  const unconfirmed = sources.filter((s) => !s.verified).length;

  return (
    <div className="space-y-10">
      <div className="flex items-center gap-6">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-semibold tracking-tight">Library</h1>
          <p className="mt-2 max-w-2xl text-muted">
            Every paper, book and lecture the course draws on: {sources.length} sources cited in the lesson briefs,{" "}
            {books.length} core books with summaries, and {courses.length} free courses and lecture series.
            {unconfirmed > 0 && (
              <>
                {" "}
                {unconfirmed} {unconfirmed === 1 ? "citation" : "citations"} could not be confirmed online and{" "}
                {unconfirmed === 1 ? "is" : "are"} tagged.
              </>
            )}
          </p>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Sources with a copy saved on this computer carry an <span className="font-medium text-emerald-700 dark:text-emerald-400">Offline copy</span> link. Everything saved for reading without internet is in the{" "}
            <Link href="/offline" className="text-accent underline underline-offset-2">
              Offline library
            </Link>
            .
          </p>
        </div>
        <PageCover page="library" />
      </div>
      <LibraryExplorer {...compactSources(sources)} books={books} courses={courses} modules={modules} />
      <DataBackup />
    </div>
  );
}
