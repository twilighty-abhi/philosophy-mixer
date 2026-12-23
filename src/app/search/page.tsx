import { SearchClient } from "@/components/reference/search-client";
import { PageCover } from "@/components/art/covers/pages";

export const metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-6">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-semibold tracking-tight">Search</h1>
          <p className="mt-2 max-w-2xl text-muted">
            Lesson titles, objectives and text, the research briefs, the glossary and the evidence database, all in one
            place.
          </p>
        </div>
        <PageCover page="search" />
      </div>
      <SearchClient />
    </div>
  );
}
