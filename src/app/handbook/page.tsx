import Link from "next/link";
import { getHandbookCategories, getHandbookRows } from "@/lib/handbook";
import { HandbookExplorer } from "@/components/handbook/explorer";
import { ArtScope } from "@/components/art/kit";
import { HandbookHeader } from "@/components/art/covers/handbook";

export const metadata = {
  title: "Handbook",
  description: "Every named effect, bias, heuristic, theory, fallacy and thought experiment in the course, grouped and searchable.",
};

export default function HandbookPage() {
  const rows = getHandbookRows();
  const categories = getHandbookCategories().filter((c) => c.count > 0);

  return (
    <div className="space-y-8">
      <div>
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,19rem)]">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Handbook of the mind</h1>
            <p className="mt-2 max-w-2xl text-muted">
              {rows.length} named ideas from the course: effects, biases, heuristics, models, theories, laws, paradoxes,
              fallacies, thought experiments, techniques and principles. Each one has a plain explanation, an everyday
              example, how well the evidence has held up, and the lessons that teach it.
            </p>
          </div>
          <ArtScope hue={250} className="overflow-hidden rounded-2xl border border-line">
            <HandbookHeader className="block h-auto w-full" />
          </ArtScope>
        </div>
        <div className="mt-4 grid max-w-3xl gap-3 text-sm sm:grid-cols-3">
          <p className="rounded-lg border border-line bg-card p-3">
            <span className="block font-medium">Look something up</span>
            <span className="text-muted">Search by name, another name for it, or a word from its summary.</span>
          </p>
          <p className="rounded-lg border border-line bg-card p-3">
            <span className="block font-medium">Browse a group</span>
            <span className="text-muted">Pick a group below to see related ideas side by side.</span>
          </p>
          <p className="rounded-lg border border-line bg-card p-3">
            <span className="block font-medium">Check the evidence</span>
            <span className="text-muted">
              The badge says how the idea has fared when tested. Philosophical ideas are marked not tested. See{" "}
              <Link href="/evidence" className="text-accent underline underline-offset-2">
                Evidence
              </Link>{" "}
              for what each label means.
            </span>
          </p>
        </div>
      </div>
      <HandbookExplorer rows={rows} categories={categories} />
    </div>
  );
}
