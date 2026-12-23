import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MODULES } from "@/lib/content";
import { getLab, LABS } from "@/lib/labs";
import { LAB_COMPONENTS } from "@/components/labs/registry";

type Props = { params: Promise<{ lab: string }> };

export function generateStaticParams() {
  return LABS.map((l) => ({ lab: l.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lab } = await params;
  return { title: getLab(lab)?.title ?? "Lab" };
}

export default async function LabPage({ params }: Props) {
  const { lab: id } = await params;
  const lab = getLab(id);
  const Lab = LAB_COMPONENTS[id];
  if (!lab || !Lab) notFound();
  const m = MODULES.find((x) => x.slug === lab.module);

  return (
    <div className="space-y-6">
      <div>
        <Link href="/labs" className="text-sm text-muted hover:text-foreground">
          ← All labs
        </Link>
        {m && (
          <p className="mt-4 text-sm font-medium">
            <Link href={`/modules/${m.slug}`} className="hover:underline" style={{ color: `oklch(0.55 0.13 ${m.hue})` }}>
              Module {m.number} · {m.title}
            </Link>
            <span className="text-muted"> · week {lab.week} lab</span>
          </p>
        )}
        <h1 className="text-3xl font-semibold tracking-tight">{lab.title}</h1>
        <p className="mt-2 max-w-2xl text-muted">{lab.description}</p>
      </div>
      <Lab />
    </div>
  );
}
