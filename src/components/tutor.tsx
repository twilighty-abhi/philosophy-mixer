"use client";

import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useOnline } from "@/components/offline/use-online";

// Mirrors the server limits in src/lib/tutor.ts.
const MAX_HISTORY = 30;
const MAX_USER_CHARS = 6000;

type Mode = "ask" | "explain-back" | "debate";
type Msg = { role: "user" | "assistant"; content: string };
type Status = { state: "unknown" } | { state: "checking" } | { state: "ready"; available: boolean; model: string } | { state: "error" };

const MODE_INFO: Record<Mode, { label: string; intro: string; starters: string[]; placeholder: string }> = {
  ask: {
    label: "Ask",
    intro:
      "Ask anything about this lesson. Answers come from the lesson and its sources, and the tutor tells you when a question goes beyond them.",
    starters: ["Explain the main idea of this lesson simply", "How strong is the evidence in this lesson?", "Quiz me with one question"],
    placeholder: "Ask about this lesson…",
  },
  "explain-back": {
    label: "Explain back",
    intro:
      "Teaching is one of the best ways to learn. Pick an idea from this lesson and explain it in your own words, from memory. The tutor checks it against the lesson and asks about the gaps, one question at a time.",
    starters: ["Suggest a concept for me to explain"],
    placeholder: "Explain a concept from this lesson…",
  },
  debate: {
    label: "Debate",
    intro:
      "State a position on a question from this lesson. The tutor argues the strongest opposing case, one question at a time, then steps out of role to sum up where your argument was strong and weak.",
    starters: ["Suggest positions I could defend"],
    placeholder: "State your position…",
  },
};

const SUMMARISE = "Please step out of the debate now and summarise it.";

const OFFLINE_TEXT =
  "The tutor needs the internet: it sends your question to the Anthropic API. You can read the lesson, take the quiz, write in the journal and review flashcards offline; ask the tutor again when you are connected.";

function OfflineNotice({ lost }: { lost?: boolean }) {
  return (
    <div className="rounded-lg border border-amber-500/60 bg-amber-500/[0.06] px-3 py-2 text-sm leading-relaxed" role="status">
      <p className="font-medium">{lost ? "The tutor could not reach the internet." : "You are offline."}</p>
      <p className="mt-1 text-muted">{OFFLINE_TEXT}</p>
    </div>
  );
}

function isPhilosophy(lessonKey: string) {
  return /^1[01]-/.test(lessonKey);
}

function Reply({ text }: { text: string }) {
  return (
    <div className="prose" style={{ fontSize: "0.92rem", lineHeight: 1.6 }}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {text}
      </Markdown>
    </div>
  );
}

function SetupHelp({ onRetry, checking }: { onRetry: () => void; checking: boolean }) {
  return (
    <div className="space-y-3 text-sm leading-relaxed">
      <p className="font-medium">The tutor needs an Anthropic API key.</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Create an API key in the Anthropic Console (console.anthropic.com, under API keys).
        </li>
        <li>
          In the project folder, copy <code className="rounded bg-black/[0.05] px-1 dark:bg-white/[0.08]">.env.example</code> to a
          file named <code className="rounded bg-black/[0.05] px-1 dark:bg-white/[0.08]">.env.local</code>.
        </li>
        <li>
          Put your key after <code className="rounded bg-black/[0.05] px-1 dark:bg-white/[0.08]">ANTHROPIC_API_KEY=</code> and save the
          file.
        </li>
        <li>Stop the app (Ctrl+C in its terminal) and start it again with npm run dev.</li>
      </ol>
      <p className="text-muted">The key stays on your computer and is used only by the local server. It is never sent to this page.</p>
      <button
        type="button"
        onClick={onRetry}
        disabled={checking}
        className="rounded-md border border-line px-3 py-1.5 text-sm font-medium disabled:opacity-40"
      >
        {checking ? "Checking…" : "Check again"}
      </button>
    </div>
  );
}

/** Floating tutor button and side panel for a lesson page. */
export function TutorPanel({ lessonKey, lessonTitle }: { lessonKey: string; lessonTitle: string }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>({ state: "unknown" });
  const [mode, setMode] = useState<Mode>("ask");
  const [convos, setConvos] = useState<Record<Mode, Msg[]>>({ ask: [], "explain-back": [], debate: [] });
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState<Mode | null>(null);
  const [error, setError] = useState<string | null>(null);
  // The last request failed because the Anthropic API could not be reached.
  const [unreachable, setUnreachable] = useState(false);
  const online = useOnline();
  const offline = !online || unreachable;

  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const modes: Mode[] = isPhilosophy(lessonKey) ? ["ask", "explain-back", "debate"] : ["ask", "explain-back"];
  const messages = convos[mode];
  const available = status.state === "ready" && status.available;
  const streaming = busy === mode;

  async function checkStatus() {
    setStatus({ state: "checking" });
    try {
      const r = await fetch("/api/tutor/status", { cache: "no-store" });
      if (!r.ok) throw new Error(String(r.status));
      const d = (await r.json()) as { available: boolean; model: string };
      setStatus({ state: "ready", available: d.available, model: d.model });
    } catch {
      setStatus({ state: "error" });
    }
  }

  function openPanel() {
    setOpen(true);
    if (status.state === "unknown" || status.state === "error" || (status.state === "ready" && !status.available)) {
      void checkStatus();
    }
  }

  function closePanel() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  // Escape closes the panel from anywhere on the page while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Move focus into the panel when it opens or the chat box appears.
  useEffect(() => {
    if (!open) return;
    (inputRef.current ?? panelRef.current)?.focus();
  }, [open, available, mode]);

  // Keep the newest text in view while a reply streams in.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  // Stop any reply in flight when leaving the lesson.
  useEffect(() => () => abortRef.current?.abort(), []);

  function update(target: Mode, fn: (msgs: Msg[]) => Msg[]) {
    setConvos((c) => ({ ...c, [target]: fn(c[target]) }));
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    if (!navigator.onLine) {
      setUnreachable(true);
      return;
    }
    const target = mode;
    const history: Msg[] = [...convos[target], { role: "user", content }];
    setError(null);
    setUnreachable(false);
    setInput("");
    update(target, () => [...history, { role: "assistant", content: "" }]);
    setBusy(target);

    const controller = new AbortController();
    abortRef.current = controller;
    let received = "";
    try {
      const r = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonKey, mode: target, messages: history }),
        signal: controller.signal,
      });
      if (!r.ok || !r.body) {
        const d = (await r.json().catch(() => null)) as { error?: string; code?: string } | null;
        if (r.status === 503) setStatus({ state: "ready", available: false, model: status.state === "ready" ? status.model : "" });
        if (d?.code === "connection") setUnreachable(true);
        throw new Error(d?.error ?? `The tutor could not answer (error ${r.status}).`);
      }
      const reader = r.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        received += decoder.decode(value, { stream: true });
        const snapshot = received;
        update(target, (msgs) => [...msgs.slice(0, -1), { role: "assistant", content: snapshot }]);
      }
      received += decoder.decode();
      const final = received;
      update(target, (msgs) => [...msgs.slice(0, -1), { role: "assistant", content: final }]);
    } catch (e) {
      if (controller.signal.aborted) {
        // Stopped by the learner: keep what arrived, drop an empty reply.
        if (!received.trim()) update(target, (msgs) => msgs.slice(0, -1));
      } else if (received.trim()) {
        if (!navigator.onLine) setUnreachable(true);
        update(target, (msgs) => [
          ...msgs.slice(0, -1),
          {
            role: "assistant",
            content: `${received}\n\n_${navigator.onLine ? "The connection was lost before the reply finished." : "The internet connection dropped before the reply finished."}_`,
          },
        ]);
      } else {
        // Nothing arrived: take the question back out so it can be resent.
        update(target, (msgs) => msgs.slice(0, -2));
        setInput(content);
        if (!navigator.onLine) setUnreachable(true);
        setError(e instanceof Error && e.message ? e.message : "The tutor could not be reached.");
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setBusy(null);
    }
  }

  function stop() {
    abortRef.current?.abort();
  }

  function clear() {
    if (streaming) stop();
    update(mode, () => []);
    setError(null);
    inputRef.current?.focus();
  }

  const info = MODE_INFO[mode];
  const trimmed = messages.length > MAX_HISTORY;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? closePanel() : openPanel())}
        aria-expanded={open}
        aria-controls="tutor-panel"
        className="fixed bottom-5 right-5 z-40 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-medium shadow-lg hover:border-accent print:hidden"
      >
        <span className={online ? "text-accent" : "text-amber-500"} aria-hidden>
          ●{" "}
        </span>
        Ask the tutor
        {!online && <span className="ml-1 text-xs font-normal text-muted">(needs internet)</span>}
      </button>

      {open && (
        <div
          ref={panelRef}
          id="tutor-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="tutor-panel-title"
          tabIndex={-1}
          className="fixed inset-0 z-50 flex flex-col border-line bg-card shadow-2xl outline-none sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[28rem] sm:border-l"
        >
          <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
            <div className="min-w-0">
              <h2 id="tutor-panel-title" className="font-semibold">
                Tutor
              </h2>
              <p className="truncate text-xs text-muted">{lessonTitle}</p>
            </div>
            <button
              type="button"
              onClick={closePanel}
              className="rounded-md px-2 py-1 text-sm text-muted hover:bg-black/[0.04] hover:text-foreground dark:hover:bg-white/[0.06]"
            >
              Close<span className="sr-only"> tutor (Escape)</span>
            </button>
          </div>

          {status.state !== "ready" || !status.available ? (
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {!online && <OfflineNotice />}
              {status.state === "checking" || status.state === "unknown" ? (
                <p className="text-sm text-muted" role="status">
                  Checking whether the tutor is set up…
                </p>
              ) : status.state === "error" ? (
                <div className="space-y-3 text-sm">
                  <p>Could not reach the local server to check the tutor.</p>
                  <button type="button" onClick={checkStatus} className="rounded-md border border-line px-3 py-1.5 font-medium">
                    Try again
                  </button>
                </div>
              ) : (
                <SetupHelp onRetry={checkStatus} checking={false} />
              )}
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-2">
                <div role="group" aria-label="Tutor mode" className="flex rounded-lg border border-line p-0.5 text-sm">
                  {modes.map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={mode === m}
                      onClick={() => {
                        setMode(m);
                        setError(null);
                      }}
                      className={`rounded-md px-2.5 py-1 ${
                        mode === m ? "bg-foreground font-medium text-background" : "text-muted hover:text-foreground"
                      }`}
                    >
                      {MODE_INFO[m].label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={clear}
                  disabled={messages.length === 0}
                  className="text-xs text-muted underline-offset-2 hover:text-foreground hover:underline disabled:no-underline disabled:opacity-40"
                >
                  Clear conversation
                </button>
              </div>

              <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite" aria-busy={streaming}>
                {offline && !streaming && <OfflineNotice lost={online && unreachable} />}
                {messages.length === 0 && (
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed text-muted">{info.intro}</p>
                    <div className="flex flex-wrap gap-2">
                      {info.starters.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => send(s)}
                          disabled={Boolean(busy) || !online}
                          className="rounded-full border border-line px-3 py-1 text-left text-xs hover:border-accent disabled:opacity-40"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {trimmed && (
                  <p className="rounded-md border border-line px-3 py-2 text-xs text-muted">
                    This is a long conversation. Only the most recent {MAX_HISTORY} messages are sent to the tutor; clear it to start
                    fresh.
                  </p>
                )}
                {messages.map((m, i) =>
                  m.role === "user" ? (
                    <div key={i} className="ml-8 whitespace-pre-wrap rounded-lg bg-black/[0.04] px-3 py-2 text-sm dark:bg-white/[0.06]">
                      {m.content}
                    </div>
                  ) : (
                    <div key={i}>
                      {m.content ? (
                        <Reply text={m.content} />
                      ) : (
                        <p className="text-sm text-muted" role="status">
                          Thinking…
                        </p>
                      )}
                    </div>
                  ),
                )}
              </div>

              <form
                className="border-t border-line px-4 py-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  void send(input);
                }}
              >
                {error && !offline && (
                  <p className="mb-2 text-sm text-red-700 dark:text-red-400" role="alert">
                    {error}
                  </p>
                )}
                <label htmlFor="tutor-input" className="sr-only">
                  Message to the tutor
                </label>
                <textarea
                  id="tutor-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      void send(input);
                    }
                  }}
                  rows={3}
                  maxLength={MAX_USER_CHARS}
                  placeholder={info.placeholder}
                  className="w-full resize-none rounded-lg border border-line bg-background px-3 py-2 text-sm leading-relaxed"
                />
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-[11px] text-muted">
                    Enter to send, Shift+Enter for a new line{status.model ? ` · ${status.model}` : ""}
                  </p>
                  <div className="flex gap-2">
                    {mode === "debate" && messages.length >= 2 && !streaming && (
                      <button
                        type="button"
                        onClick={() => send(SUMMARISE)}
                        disabled={Boolean(busy)}
                        className="rounded-md border border-line px-3 py-1.5 text-sm font-medium disabled:opacity-40"
                      >
                        Summarise
                      </button>
                    )}
                    {streaming ? (
                      <button type="button" onClick={stop} className="rounded-md border border-line px-3 py-1.5 text-sm font-medium">
                        Stop
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={!input.trim() || Boolean(busy) || !online}
                        title={online ? undefined : "The tutor needs the internet"}
                        className="rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background disabled:opacity-40"
                      >
                        Send
                      </button>
                    )}
                  </div>
                </div>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
