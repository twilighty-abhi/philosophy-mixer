import { getFindings } from "@/lib/content";
import { FindingsExplorer, type FindingRow } from "@/components/findings";
import { PageCover } from "@/components/art/covers/pages";

export const metadata = { title: "Evidence" };

export default function EvidencePage() {
  const rows: FindingRow[] = getFindings().map((f) => ({
    id: f.id,
    finding: f.finding,
    area: f.area || f.subfield?.split(":")[0] || "Other",
    status: f.status,
    summary: f.summary,
    evidenceRead: f.evidence_read === true,
    href: f.evidence_url && /^https?:\/\//.test(f.evidence_url) ? f.evidence_url : null,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-6">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-semibold tracking-tight">How well has it held up?</h1>
          <p className="mt-2 max-w-2xl text-muted">
            {rows.length} well-known findings and what happened when others tried to repeat them. Replicated means
            independent attempts found the effect again; failed means large, careful attempts did not; mixed and disputed
            sit in between.
          </p>
        </div>
        <PageCover page="evidence" />
      </div>
      <FindingsExplorer rows={rows} />
    </div>
  );
}
