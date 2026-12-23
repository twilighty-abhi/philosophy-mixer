import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Markdown from the offline/ folder. Web links open in a new tab (they need the
 * internet); relative links to files there are pointed at /offline-files/, and
 * links to other notes there at their page.
 */
export function OfflineDocMarkdown({ markdown, file, docSlugs }: { markdown: string; file: string; docSlugs: Map<string, string> }) {
  const dir = file.includes("/") ? file.slice(0, file.lastIndexOf("/")) : "";
  const resolve = (href: string) => {
    const parts = (dir ? `${dir}/${href}` : href).split("/");
    const out: string[] = [];
    for (const p of parts) {
      if (p === "..") out.pop();
      else if (p && p !== ".") out.push(p);
    }
    return out.join("/");
  };
  return (
    <div className="prose">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          a({ href, children }) {
            const h = href ?? "";
            if (/^(https?:|mailto:)/i.test(h)) {
              return (
                <a href={h} target="_blank" rel="noreferrer">
                  {children}
                </a>
              );
            }
            if (h.startsWith("#")) return <a href={h}>{children}</a>;
            const clean = h.split("#")[0];
            if (!clean || clean.startsWith("/")) return <span>{children}</span>;
            const rel = resolve(decodeURI(clean)).replace(/^offline\//, "");
            if (/\.md$/i.test(rel)) {
              const slug = docSlugs.get(rel);
              return slug ? <Link href={`/offline/docs/${slug}`}>{children}</Link> : <span>{children}</span>;
            }
            return (
              <a href={`/offline-files/${rel.split("/").map(encodeURIComponent).join("/")}`} target="_blank" rel="noreferrer">
                {children}
              </a>
            );
          },
        }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}
