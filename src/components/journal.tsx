"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { LessonIndex } from "@/components/review";
import { StateSpot } from "@/components/art/spots/states";

type Entry = {
  id: number;
  lesson_key: string;
  kind: string;
  prompt: string;
  body: string;
  feedback: string | null;
  created_at: string;
  updated_at: string;
};

const KIND_LABEL: Record<string, string> = { written: "Written answer", reflection: "Reflection" };

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

export function JournalList({ lessons }: { lessons: LessonIndex }) {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/journal")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { entries: Entry[] }) => {
        if (!cancelled) setEntries(d.entries ?? []);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = (entries ?? [])
      .filter(
        (e) =>
          !q ||
          e.body.toLowerCase().includes(q) ||
          e.prompt.toLowerCase().includes(q) ||
          (lessons[e.lesson_key]?.title ?? "").toLowerCase().includes(q),
      )
      .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
    // Entries arrive newest first, so each group's position is set by its newest entry.
    const map = new Map<string, Entry[]>();
    for (const e of list) {
      if (!map.has(e.lesson_key)) map.set(e.lesson_key, []);
      map.get(e.lesson_key)!.push(e);
    }
    return [...map.entries()];
  }, [entries, query, lessons]);

  function replaceLesson(lessonKey: string, fresh: Entry[]) {
    setEntries((cur) => [...(cur ?? []).filter((e) => e.lesson_key !== lessonKey), ...fresh]);
  }

  if (error) {
    return (
      <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
        The journal could not be loaded.
      </p>
    );
  }
  if (!entries) return <div className="h-48 animate-pulse rounded-xl border border-line bg-card" aria-label="Loading journal" />;

  if (entries.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-card px-6 py-10 text-center">
        <StateSpot name="emptyJournal" className="mx-auto mb-4 w-24" />
        <p className="text-lg font-semibold">Your journal is empty.</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Each finished lesson ends with a written question and a reflection. What you save there collects here, so you
          can look back at how your thinking changed.
        </p>
        <Link href="/" className="mt-5 inline-block rounded-md border border-line px-4 py-2 text-sm font-medium hover:bg-black/[0.03] dark:hover:bg-white/[0.04]">
          Go to the course
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your entries"
          aria-label="Search your entries"
          className="w-full max-w-sm rounded-md border border-line bg-card px-3 py-1.5 text-sm"
        />
        <span className="text-sm text-muted">
          {entries.length} {entries.length === 1 ? "entry" : "entries"} across {new Set(entries.map((e) => e.lesson_key)).size}{" "}
          {new Set(entries.map((e) => e.lesson_key)).size === 1 ? "lesson" : "lessons"}
        </span>
      </div>

      {groups.length === 0 && (
        <div className="flex items-center gap-3">
          <StateSpot name="noResults" className="w-12" />
          <p className="text-sm text-muted">No entries match that search.</p>
        </div>
      )}

      {groups.map(([lessonKey, list]) => {
        const lesson = lessons[lessonKey];
        return (
          <section key={lessonKey} className="rounded-xl border border-line bg-card">
            <div className="border-b border-line px-5 py-3">
              {lesson && <p className="text-xs text-muted">{lesson.module}</p>}
              <Link href={`/modules/${lessonKey}`} className="font-semibold hover:underline">
                {lesson?.title ?? lessonKey}
              </Link>
            </div>
            <ul className="divide-y divide-line">
              {list.map((e) => (
                <li key={e.id}>
                  <EntryView entry={e} onSaved={(fresh) => replaceLesson(lessonKey, fresh)} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function EntryView({ entry, onSaved }: { entry: Entry; onSaved: (fresh: Entry[]) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(entry.body);
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const edited = entry.updated_at.slice(0, 16) !== entry.created_at.slice(0, 16);

  async function save() {
    setStatus("saving");
    try {
      const r = await fetch("/api/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonKey: entry.lesson_key, kind: entry.kind, prompt: entry.prompt, body: draft }),
      });
      if (!r.ok) throw new Error(String(r.status));
      const d = (await r.json()) as { entries: Entry[] };
      setStatus("idle");
      setEditing(false);
      onSaved(d.entries ?? []);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="px-5 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{KIND_LABEL[entry.kind] ?? entry.kind}</p>
        <p className="text-xs text-muted">
          {formatDate(entry.created_at)}
          {edited && ` · edited ${formatDate(entry.updated_at)}`}
        </p>
      </div>
      {entry.prompt && <p className="mt-1 text-sm font-medium">{entry.prompt}</p>}

      {editing ? (
        <div className="mt-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={Math.min(16, Math.max(5, draft.split("\n").length + 2))}
            aria-label="Edit entry"
            autoFocus
            className="w-full rounded-lg border border-line bg-background px-3 py-2 text-sm leading-relaxed"
          />
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={save}
              disabled={!draft.trim() || status === "saving"}
              className="rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background disabled:opacity-40"
            >
              {status === "saving" ? "Saving…" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(entry.body);
                setEditing(false);
                setStatus("idle");
              }}
              className="rounded-md border border-line px-3 py-1.5 text-sm font-medium"
            >
              Cancel
            </button>
            {status === "error" && (
              <span role="alert" className="text-sm text-red-700 dark:text-red-400">
                Not saved. Try again.
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-2">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{entry.body}</p>
          <button
            type="button"
            onClick={() => {
              setDraft(entry.body);
              setEditing(true);
            }}
            className="mt-2 text-sm text-accent underline underline-offset-2"
          >
            Edit
          </button>
        </div>
      )}

      {entry.feedback && (
        <div className="mt-3 rounded-lg border border-line px-3 py-2 text-sm leading-relaxed">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Tutor feedback</p>
          <p className="mt-1 whitespace-pre-wrap">{entry.feedback}</p>
        </div>
      )}
    </div>
  );
}
