import type { Metadata } from "next";
import Link from "next/link";
import { MODULES } from "@/lib/content";
import { LABS } from "@/lib/labs";
import { LabDone, LabStatusProvider } from "@/components/labs/status";
import { ArtScope } from "@/components/art/kit";
import { getLabCover, LabsHeader } from "@/components/art/covers/labs";

export const metadata: Metadata = { title: "Labs" };

export default function LabsPage() {
  const order = new Map(MODULES.map((m, i) => [m.slug, i]));
  const labs = [...LABS].sort((a, b) => (order.get(a.module) ?? 99) - (order.get(b.module) ?? 99) || a.week - b.week);

  return (
    <div className="space-y-8">
      <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,19rem)]">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Labs</h1>
          <p className="mt-2 max-w-2xl text-muted">
            Classic experiments to run on yourself. Each lab explains what it measures, runs a timed task, and puts your
            result next to what the research found. They are demonstrations on one person, not calibrated tests; your
            results are saved on this computer so you can compare attempts.
          </p>
        </div>
        <ArtScope hue={200} className="overflow-hidden rounded-2xl border border-line">
          <LabsHeader className="block h-auto w-full" />
        </ArtScope>
      </div>

      <LabStatusProvider ids={labs.map((l) => l.id)}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {labs.map((lab) => {
            const m = MODULES.find((x) => x.slug === lab.module);
            const also = (lab.alsoIn ?? [])
              .map((a) => {
                const am = MODULES.find((x) => x.slug === a.module);
                return am ? `Module ${am.number}, week ${a.week}` : null;
              })
              .filter(Boolean);
            const Cover = getLabCover(lab.id);
            return (
              <li key={lab.id}>
                <Link
                  href={`/labs/${lab.id}`}
                  className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card p-5 transition-shadow hover:shadow-md"
                >
                  {Cover && (
                    <ArtScope hue={m?.hue ?? 215} className="-mx-5 -mt-5 mb-4 border-b border-line">
                      <Cover className="block h-auto w-full" />
                    </ArtScope>
                  )}
                  {m && (
                    <p className="text-xs font-medium" style={{ color: `oklch(0.55 0.13 ${m.hue})` }}>
                      Module {m.number} · {m.title} · week {lab.week}
                    </p>
                  )}
                  <h2 className="mt-1 font-semibold leading-snug">{lab.title}</h2>
                  <p className="mt-2 flex-1 text-sm text-muted">{lab.description}</p>
                  {also.length > 0 && <p className="mt-2 text-xs text-muted">Also used in {also.join("; ")}</p>}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <LabDone id={lab.id} />
                    <span className="text-xs text-muted">about {lab.minutes} min</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </LabStatusProvider>
    </div>
  );
}
