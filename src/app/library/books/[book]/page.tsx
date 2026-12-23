import Link from "next/link";
import { notFound } from "next/navigation";
import { MODULES } from "@/lib/content";
import { getBook, getBooks } from "@/lib/library";
import { LibraryMarkdown } from "@/components/reference/markdown";
import { OfflineFiles } from "@/components/offline/offline-link";

type Props = { params: Promise<{ book: string }> };

export function generateStaticParams() {
  return getBooks().map((b) => ({ book: b.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { book } = await params;
  return { title: getBook(book)?.book.title ?? "Book" };
}

export default async function BookPage({ params }: Props) {
  const { book: slug } = await params;
  const found = getBook(slug);
  if (!found) notFound();
  const { book, markdown } = found;
  const modules = MODULES.filter((m) => book.modules.includes(m.slug));

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/library#books" className="text-sm text-muted hover:text-foreground">
        ← Library
      </Link>
      <p className="mt-4 text-sm font-medium text-muted">Book summary</p>
      <h1 className="text-3xl font-semibold tracking-tight">{book.title}</h1>
      <p className="mt-1 text-lg text-muted">
        {book.author}
        {book.year && ` · ${book.year}`}
      </p>

      <dl className="mt-5 grid gap-x-6 gap-y-2 rounded-xl border border-line bg-card p-5 text-sm sm:grid-cols-[auto_1fr]">
        {modules.length > 0 && (
          <>
            <dt className="text-muted">Supports</dt>
            <dd className="flex flex-wrap gap-x-3 gap-y-1">
              {modules.map((m) => (
                <Link key={m.slug} href={`/modules/${m.slug}`} className="hover:underline" style={{ color: `oklch(0.5 0.13 ${m.hue})` }}>
                  {m.number}. {m.title}
                </Link>
              ))}
            </dd>
          </>
        )}
        {book.difficulty && (
          <>
            <dt className="text-muted">Difficulty</dt>
            <dd>{book.difficulty}</dd>
          </>
        )}
        {book.freeCopy && (
          <>
            <dt className="text-muted">Free legal copy</dt>
            <dd>{book.freeCopy}</dd>
          </>
        )}
      </dl>

      <OfflineFiles book={book.slug} />

      <div className="lesson-prose mt-8">
        <LibraryMarkdown markdown={markdown} base="books" />
      </div>
    </article>
  );
}
