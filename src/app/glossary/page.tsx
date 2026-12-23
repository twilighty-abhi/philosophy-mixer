import { compactLessons, compactMap, getConceptMap, getGlossary, moduleRefs } from "@/lib/library";
import { GlossaryExplorer } from "@/components/reference/glossary-explorer";

export const metadata = { title: "Glossary and concept map" };

export default function GlossaryPage() {
  const { terms } = getGlossary();
  const map = compactMap(getConceptMap(terms));
  const compact = compactLessons(terms);
  const modules = moduleRefs().filter((m) => terms.some((t) => t.moduleSlug === m.slug));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Glossary and concept map</h1>
        <p className="mt-2 max-w-2xl text-muted">
          {terms.length} terms from {modules.length} modules, each with the lesson that introduces it. The concept map
          shows how the modules share ideas.
        </p>
      </div>
      <GlossaryExplorer terms={compact.rows} lessons={compact.lessons} modules={modules} map={map} />
    </div>
  );
}
