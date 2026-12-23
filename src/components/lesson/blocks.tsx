import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Segment, StudyCardData } from "@/lib/content";
import { StatusBadge } from "@/components/findings";
import { QuestionCard } from "@/components/lesson/interactive";
import { Viz } from "@/components/viz";

function Md({ children }: { children: string }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ href, children }) => (
          <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
            {children}
          </a>
        ),
      }}
    >
      {children}
    </Markdown>
  );
}

function StudyCard({ data }: { data: StudyCardData }) {
  const rows: [string, string][] = [
    ["Method", data.method],
    ["Who took part", data.sample],
    ["Result", data.result],
  ];
  return (
    <aside className="rounded-xl border border-line bg-card p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted">Key study</span>
        <StatusBadge status={data.status} />
      </div>
      <h3 className="mt-2 font-semibold leading-snug">
        {data.who} ({data.year})
      </h3>
      <p className="text-sm text-muted">{data.title}</p>
      <dl className="mt-3 space-y-2 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 sm:grid-cols-[7.5rem_1fr]">
            <dt className="font-medium text-muted">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
        <div className="grid gap-1 sm:grid-cols-[7.5rem_1fr]">
          <dt className="font-medium text-muted">Held up?</dt>
          <dd>{data.statusNote}</dd>
        </div>
      </dl>
      {data.href && (
        <a href={data.href} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-accent underline underline-offset-2">
          Read the paper
        </a>
      )}
    </aside>
  );
}

export function Segments({ segments }: { segments: Segment[] }) {
  return (
    <div className="space-y-7">
      {segments.map((s, i) => {
        switch (s.type) {
          case "md":
            return (
              <div key={i} className="prose lesson-prose">
                <Md>{s.text}</Md>
              </div>
            );
          case "viz":
            return <Viz key={i} name={s.name} props={s.props} />;
          case "study":
            return <StudyCard key={i} data={s.data} />;
          case "check":
            return <QuestionCard key={i} question={s.data} label="Quick check" />;
          case "myth":
            return (
              <aside key={i} className="rounded-xl border border-line bg-card p-5 text-sm leading-relaxed">
                <p>
                  <span className="mr-2 rounded bg-red-700 px-1.5 py-0.5 text-xs font-semibold text-white">Myth</span>
                  {s.myth}
                </p>
                <p className="mt-2">
                  <span className="mr-2 rounded bg-emerald-600 px-1.5 py-0.5 text-xs font-semibold text-white">Fact</span>
                  {s.fact}
                </p>
              </aside>
            );
          case "note":
            return (
              <aside key={i} className="rounded-xl border-l-4 border-accent bg-card px-5 py-4">
                {s.title && <p className="text-sm font-semibold">{s.title}</p>}
                <div className="prose mt-1 text-[0.95rem]">
                  <Md>{s.text}</Md>
                </div>
              </aside>
            );
        }
      })}
    </div>
  );
}
