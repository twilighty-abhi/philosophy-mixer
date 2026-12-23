import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Markdown from the library folder. Links between library files ("other-book.md",
 * "../courses/x.md") are pointed at the matching detail page; anything else
 * relative is shown as plain text, because the raw files are not served.
 */
export function LibraryMarkdown({ markdown, base }: { markdown: string; base: "books" | "courses" }) {
  return (
    <div className="prose">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          a({ href, children }) {
            const h = href ?? "";
            if (/^(https?:|mailto:)/.test(h)) {
              return (
                <a href={h} target="_blank" rel="noreferrer">
                  {children}
                </a>
              );
            }
            const m = h.match(/^(?:\.\.\/(books|courses)\/|\.\/)?([a-z0-9][a-z0-9.\-]*)\.md(#.*)?$/i);
            if (m && m[2] !== "core-books" && m[2] !== "open-courses") {
              return <Link href={`/library/${m[1] ?? base}/${m[2]}`}>{children}</Link>;
            }
            if (h.startsWith("#")) return <a href={h}>{children}</a>;
            return <span>{children}</span>;
          },
        }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}
