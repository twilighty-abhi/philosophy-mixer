"use client";

import { useRef, useState } from "react";

type Preview = { tables: Record<string, { current: number; incoming: number }>; exportedAt?: string };

type Status =
  | { kind: "idle" }
  | { kind: "busy"; message: string }
  | { kind: "confirm"; file: string; payload: Record<string, unknown>; preview: Preview }
  | { kind: "done"; message: string }
  | { kind: "error"; message: string };

export function DataBackup() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const input = useRef<HTMLInputElement>(null);

  async function send(payload: Record<string, unknown>, confirm: boolean) {
    const res = await fetch("/api/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, confirm }),
    });
    const body = (await res.json().catch(() => null)) as
      | { error?: string; preview?: Preview; restored?: Record<string, number> }
      | null;
    if (!res.ok) throw new Error(body?.error ?? `Import failed (${res.status})`);
    return body ?? {};
  }

  async function onFile(file: File) {
    setStatus({ kind: "busy", message: `Checking ${file.name}…` });
    try {
      const text = await file.text();
      let payload: unknown;
      try {
        payload = JSON.parse(text);
      } catch {
        throw new Error("That file is not valid JSON.");
      }
      if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
        throw new Error("That file is not a Mindworks backup.");
      }
      const body = await send(payload as Record<string, unknown>, false);
      if (!body.preview) throw new Error("The server did not return a preview.");
      setStatus({ kind: "confirm", file: file.name, payload: payload as Record<string, unknown>, preview: body.preview });
    } catch (e) {
      setStatus({ kind: "error", message: (e as Error).message });
    } finally {
      if (input.current) input.current.value = "";
    }
  }

  async function confirmImport(payload: Record<string, unknown>) {
    setStatus({ kind: "busy", message: "Restoring…" });
    try {
      const body = await send(payload, true);
      const n = Object.values(body.restored ?? {}).reduce((a, b) => a + b, 0);
      setStatus({ kind: "done", message: `Restored ${n} rows. Reload any open pages to see the restored data.` });
    } catch (e) {
      setStatus({ kind: "error", message: (e as Error).message });
    }
  }

  return (
    <section className="rounded-xl border border-line bg-card p-5" aria-labelledby="your-data">
      <h2 id="your-data" className="text-lg font-semibold tracking-tight">
        Your data
      </h2>
      <p className="mt-1 text-sm text-muted">
        Everything you have done here lives in one local database: progress, flashcards and their schedule, reviews,
        journal entries, quiz answers, lab results and study time. Download a copy now and then, and restore it here if
        you move machines.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href="/api/export"
          download
          className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
        >
          Download backup
        </a>
        <label className="cursor-pointer rounded-md border border-line px-4 py-2 text-sm hover:border-foreground/40">
          Restore from a backup…
          <input
            ref={input}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void onFile(f);
            }}
          />
        </label>
      </div>

      {status.kind === "busy" && <p className="mt-3 text-sm text-muted">{status.message}</p>}
      {status.kind === "error" && (
        <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-400">
          {status.message}
        </p>
      )}
      {status.kind === "done" && <p className="mt-3 text-sm text-emerald-700 dark:text-emerald-400">{status.message}</p>}
      {status.kind === "confirm" && (
        <div role="alertdialog" aria-labelledby="confirm-title" className="mt-4 rounded-lg border border-amber-500/60 p-4">
          <p id="confirm-title" className="font-medium">
            Replace your current data with {status.file}?
          </p>
          {status.preview.exportedAt && (
            <p className="mt-1 text-sm text-muted">Backup made {new Date(status.preview.exportedAt).toLocaleString()}.</p>
          )}
          <table className="mt-3 text-sm">
            <thead>
              <tr className="text-left text-muted">
                <th className="pr-6 font-normal">Table</th>
                <th className="pr-6 font-normal">Now</th>
                <th className="font-normal">After restore</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(status.preview.tables).map(([t, c]) => (
                <tr key={t}>
                  <td className="pr-6">{t.replace(/_/g, " ")}</td>
                  <td className="pr-6 tabular-nums">{c.current}</td>
                  <td className="tabular-nums">{c.incoming}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm text-muted">
            The rows now in these tables will be deleted. This cannot be undone, so download a backup first if unsure.
          </p>
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              onClick={() => void confirmImport(status.payload)}
              className="rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
            >
              Replace my data
            </button>
            <button
              type="button"
              onClick={() => setStatus({ kind: "idle" })}
              className="rounded-md border border-line px-4 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
