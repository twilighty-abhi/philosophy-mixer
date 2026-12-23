import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { OfflineDocMarkdown } from "@/components/offline/doc-markdown";
import { listDocs, readDoc } from "@/lib/offline";

export const metadata = { title: "Offline notes" };

// The notes in offline/ (what to get yourself, terms, what was not downloaded)
// are written by the download scripts, so they are read at request time.
async function Doc({ params }: { params: PageProps<"/offline/docs/[doc]">["params"] }) {
  await connection();
  const { doc: slug } = await params;
  const found = readDoc(slug);
  if (!found) notFound();
  const docs = listDocs();
  const docSlugs = new Map(docs.map((d) => [d.file, d.slug]));
  return (
    <>
      <title>{`${found.doc.title} · Mindworks`}</title>
      <p className="mt-4 text-sm font-medium text-muted">
        Offline notes · <span className="font-mono text-xs">offline/{found.doc.file}</span>
      </p>
      <div className="lesson-prose mt-6">
        <OfflineDocMarkdown markdown={found.markdown} file={found.doc.file} docSlugs={docSlugs} />
      </div>
      {docs.length > 1 && (
        <nav aria-label="Other offline notes" className="mt-12 border-t border-line pt-6 text-sm">
          <p className="font-semibold">Other notes</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {docs
              .filter((d) => d.slug !== slug)
              .map((d) => (
                <li key={d.slug}>
                  <Link href={`/offline/docs/${d.slug}`} className="inline-block rounded-full border border-line bg-card px-3 py-1 hover:border-foreground/40">
                    {d.title}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      )}
    </>
  );
}

export default function OfflineDocPage({ params }: PageProps<"/offline/docs/[doc]">) {
  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/offline" className="text-sm text-muted hover:text-foreground">
        ← Offline library
      </Link>
      <Suspense fallback={<p className="mt-6 text-sm text-muted">Reading the note…</p>}>
        <Doc params={params} />
      </Suspense>
    </article>
  );
}
