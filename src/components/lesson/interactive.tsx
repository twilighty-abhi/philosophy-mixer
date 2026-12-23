"use client";

import { useEffect, useRef, useState } from "react";
import { useOnline } from "@/components/offline/use-online";

export type Question = { id: string; q: string; options: string[]; answer: number; explain: string };

async function post(url: string, body: unknown) {
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

/** One multiple-choice question. Locks after the first answer so the first try is the one that counts. */
export function QuestionCard({
  question,
  number,
  onAnswer,
  label,
}: {
  question: Question;
  number?: number;
  onAnswer?: (choice: number, correct: boolean) => void;
  label?: string;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const answered = choice !== null;
  return (
    <div className="rounded-xl border border-line bg-card p-5">
      {label && <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>}
      <p className="font-medium">
        {number ? `${number}. ` : ""}
        {question.q}
      </p>
      <div className="mt-3 space-y-2">
        {question.options.map((opt, i) => {
          const isAnswer = i === question.answer;
          const picked = i === choice;
          let tone = "border-line hover:border-foreground/40";
          if (answered && isAnswer) tone = "border-emerald-600 bg-emerald-600/10";
          else if (answered && picked) tone = "border-red-600 bg-red-600/10";
          else if (answered) tone = "border-line opacity-60";
          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              onClick={() => {
                setChoice(i);
                onAnswer?.(i, isAnswer);
              }}
              className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2 text-left text-sm transition-colors ${tone}`}
            >
              <span className="mt-0.5 font-mono text-xs text-muted">{String.fromCharCode(65 + i)}</span>
              <span className="flex-1">{opt}</span>
              {answered && isAnswer && <span aria-label="Correct answer">✓</span>}
              {answered && picked && !isAnswer && <span aria-label="Your answer, incorrect">✗</span>}
            </button>
          );
        })}
      </div>
      {answered && (
        <p className="mt-3 rounded-lg bg-black/[0.04] px-3 py-2 text-sm dark:bg-white/[0.06]" role="status">
          <strong>{choice === question.answer ? "Correct. " : "Not quite. "}</strong>
          {question.explain}
        </p>
      )}
    </div>
  );
}

export function LessonQuiz({ lessonKey, questions }: { lessonKey: string; questions: Question[] }) {
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [error, setError] = useState(false);
  const answered = Object.keys(results).length;
  const correct = Object.values(results).filter(Boolean).length;
  return (
    <div className="space-y-4">
      {questions.map((q, i) => (
        <QuestionCard
          key={q.id}
          question={q}
          number={i + 1}
          onAnswer={(choice, ok) => {
            setResults((r) => ({ ...r, [q.id]: ok }));
            post("/api/quiz", { lessonKey, questionId: q.id, choice }).catch(() => setError(true));
          }}
        />
      ))}
      {answered === questions.length && questions.length > 0 && (
        <p className="rounded-xl border border-line bg-card px-5 py-3 font-medium" role="status">
          {correct} of {questions.length} correct on the first try.{" "}
          <span className="font-normal text-muted">
            {correct === questions.length
              ? "The flashcards will bring these back before you forget them."
              : "The ones you missed will come back as flashcards."}
          </span>
        </p>
      )}
      {error && <p className="text-sm text-red-700 dark:text-red-400">Your answers were not saved. The quiz still works.</p>}
    </div>
  );
}

/** A saved free-text answer: the written question or the reflection. */
export function TextEntry({
  lessonKey,
  kind,
  prompt,
  guidance,
  rows = 6,
}: {
  lessonKey: string;
  kind: "written" | "reflection";
  prompt: string;
  guidance?: string;
  rows?: number;
}) {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [grading, setGrading] = useState<"idle" | "busy" | "error" | "nokey" | "offline">("idle");
  const online = useOnline();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/journal?lesson=${encodeURIComponent(lessonKey)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const entry = d?.entries?.find((e: { kind: string }) => e.kind === kind);
        if (!cancelled && entry) {
          setText(entry.body);
          setFeedback(entry.feedback ?? null);
          setSaved("saved");
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [lessonKey, kind]);

  async function save() {
    setSaved("saving");
    try {
      await post("/api/journal", { lessonKey, kind, prompt, body: text });
      setSaved("saved");
      return true;
    } catch {
      setSaved("error");
      return false;
    }
  }

  async function grade() {
    if (!(await save())) return;
    if (!navigator.onLine) return setGrading("offline");
    setGrading("busy");
    try {
      const r = await fetch("/api/tutor/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonKey }),
      });
      if (r.status === 503) return setGrading("nokey");
      if (!r.ok) {
        const d = (await r.json().catch(() => null)) as { code?: string } | null;
        if (d?.code === "connection") return setGrading("offline");
        throw new Error();
      }
      const d = await r.json();
      setFeedback(d.feedback);
      setGrading("idle");
    } catch {
      setGrading(navigator.onLine ? "error" : "offline");
    }
  }

  return (
    <div className="rounded-xl border border-line bg-card p-5">
      <p className="font-medium">{prompt}</p>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSaved("idle");
        }}
        rows={rows}
        aria-label={kind === "written" ? "Your written answer" : "Your reflection"}
        placeholder={kind === "written" ? "Answer from memory first, without scrolling up." : "A few honest sentences are enough."}
        className="mt-3 w-full rounded-lg border border-line bg-background px-3 py-2 text-sm leading-relaxed"
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={!text.trim() || saved === "saving"}
          className="rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background disabled:opacity-40"
        >
          Save to journal
        </button>
        {kind === "written" && (
          <button
            type="button"
            onClick={grade}
            disabled={!text.trim() || grading === "busy" || !online}
            title={online ? undefined : "Tutor feedback needs the internet. Your answer can still be saved."}
            className="rounded-md border border-line px-3 py-1.5 text-sm font-medium disabled:opacity-40"
          >
            {grading === "busy" ? "Reading your answer…" : online ? "Get tutor feedback" : "Tutor feedback needs internet"}
          </button>
        )}
        {guidance && (
          <button type="button" onClick={() => setShowGuide((s) => !s)} className="text-sm text-accent underline underline-offset-2">
            {showGuide ? "Hide" : "Show"} what a good answer covers
          </button>
        )}
        <span className="text-sm text-muted" role="status">
          {saved === "saved" && "Saved"}
          {saved === "error" && "Not saved. Try again."}
        </span>
      </div>
      {grading === "nokey" && (
        <p className="mt-3 text-sm text-muted">
          The tutor needs an Anthropic API key. Add ANTHROPIC_API_KEY to a file named .env.local in the project folder and
          restart the app.
        </p>
      )}
      {(grading === "offline" || (!online && kind === "written")) && (
        <p className="mt-3 text-sm text-muted" role="status">
          {grading === "offline"
            ? `${online ? "The tutor could not reach the internet" : "You are offline"}, so there is no feedback this time. Your answer is saved in your journal; ask for feedback when you are connected again.`
            : "You are offline. Tutor feedback needs the internet: save your answer to the journal now and ask for feedback when you are connected again."}
        </p>
      )}
      {grading === "error" && <p className="mt-3 text-sm text-red-700 dark:text-red-400">The tutor could not be reached. Your answer is saved.</p>}
      {showGuide && guidance && <p className="mt-3 rounded-lg bg-black/[0.04] px-3 py-2 text-sm dark:bg-white/[0.06]">{guidance}</p>}
      {feedback && (
        <div className="mt-3 rounded-lg border border-line px-3 py-2 text-sm leading-relaxed">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Tutor feedback</p>
          <p className="mt-1 whitespace-pre-wrap">{feedback}</p>
        </div>
      )}
    </div>
  );
}

/** Counts time while the tab is visible and reports it every 30 seconds. */
export function StudyTimer() {
  const last = useRef<number | null>(null);
  useEffect(() => {
    last.current = Date.now();
    const flush = () => {
      if (last.current === null) return;
      const seconds = (Date.now() - last.current) / 1000;
      last.current = document.visibilityState === "visible" ? Date.now() : null;
      if (seconds >= 5) {
        navigator.sendBeacon?.("/api/time", new Blob([JSON.stringify({ seconds, tz: -new Date().getTimezoneOffset() })], { type: "application/json" }));
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") last.current = Date.now();
      else flush();
    };
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") flush();
    }, 30000);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", flush);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, []);
  return null;
}
