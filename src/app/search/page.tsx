import { SearchClient } from "@/components/reference/search-client";

export const metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Search</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Lesson titles, objectives and text, the research briefs, the glossary and the evidence database, all in one
          place.
        </p>
      </div>
      <SearchClient />
    </div>
  );
}
