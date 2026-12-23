"use client";

import { useMemo, useState } from "react";
import { C, Frame } from "../shared";

/** One way of responding to an argument: the position it commits you to, and the standard reply to it. */
export type ArgMove = { position: string; who?: string; view: string; reply: string };

/** A numbered step. Steps with `from` follow from earlier steps (1-based numbers). */
export type ArgStep = { text: string; from?: number[]; reject?: ArgMove[]; keep?: string };

type Props = {
  title: string;
  caption?: string;
  intro?: string;
  premises: ArgStep[];
  conclusion: { text: string; from?: number[] } | string;
  accept?: ArgMove[];
  replyLabel?: string;
};

type Choice = { kind: "reject"; step: number } | { kind: "accept" } | null;

const W = 640;
const NODE_R = 17;

/**
 * Reusable argument map. Lays out an argument as numbered steps feeding a conclusion.
 * The learner rejects one step (or accepts them all) and sees which named positions
 * that choice commits them to, plus the standard reply to each.
 */
export function ArgumentMap({ title, caption, intro, premises, conclusion, accept, replyLabel = "The standard reply" }: Props) {
  const [choice, setChoice] = useState<Choice>(null);
  const concl = typeof conclusion === "string" ? { text: conclusion } : conclusion;
  const n = premises.length;
  const cIndex = n + 1; // conclusion is node n+1

  // Which earlier steps feed each node (1-based). The conclusion defaults to every step nothing else uses.
  const feeds = useMemo(() => {
    const used = new Set<number>();
    premises.forEach((p) => p.from?.forEach((f) => used.add(f)));
    const map: Record<number, number[]> = {};
    premises.forEach((p, i) => (map[i + 1] = p.from ?? []));
    map[cIndex] = concl.from ?? premises.map((_, i) => i + 1).filter((k) => !used.has(k));
    return map;
  }, [premises, concl.from, cIndex]);

  // Layer each node by how many inference steps sit above it.
  const layout = useMemo(() => {
    const layer: Record<number, number> = {};
    const get = (k: number): number => {
      if (layer[k] !== undefined) return layer[k];
      const f = feeds[k] ?? [];
      layer[k] = f.length ? Math.max(...f.map(get)) + 1 : 0;
      return layer[k];
    };
    for (let k = 1; k <= cIndex; k++) get(k);
    const depth = Math.max(...Object.values(layer));
    const rows: number[][] = Array.from({ length: depth + 1 }, () => []);
    for (let k = 1; k <= cIndex; k++) rows[layer[k]].push(k);
    const pos: Record<number, [number, number]> = {};
    rows.forEach((row, r) => {
      row.forEach((k, j) => {
        pos[k] = [((j + 1) / (row.length + 1)) * W, 30 + r * 62];
      });
    });
    return { pos, height: 30 + depth * 62 + 30 };
  }, [feeds, cIndex]);

  // Steps that lose their support when one step is rejected.
  const unsupported = useMemo(() => {
    const out = new Set<number>();
    if (choice?.kind !== "reject") return out;
    out.add(choice.step);
    let changed = true;
    while (changed) {
      changed = false;
      for (let k = 1; k <= cIndex; k++) {
        if (!out.has(k) && (feeds[k] ?? []).some((f) => out.has(f))) {
          out.add(k);
          changed = true;
        }
      }
    }
    return out;
  }, [choice, feeds, cIndex]);

  const label = (k: number) => (k === cIndex ? "C" : String(k));
  const fill = (k: number) => {
    if (choice?.kind === "accept") return C.good;
    if (choice?.kind === "reject" && choice.step === k) return C.bad;
    if (unsupported.has(k)) return "transparent";
    return k === cIndex ? C.b : C.a;
  };

  const ariaSummary =
    choice === null
      ? `Argument with ${n} steps and a conclusion. Nothing rejected yet.`
      : choice.kind === "accept"
        ? "Every step accepted, so the conclusion is accepted."
        : `Step ${choice.step} rejected. Steps that lose support: ${[...unsupported].map(label).join(", ")}.`;

  const rejected = choice?.kind === "reject" ? premises[choice.step - 1] : null;
  const moves = choice?.kind === "accept" ? accept ?? [] : rejected?.reject ?? [];

  return (
    <Frame title={title} caption={caption}>
      {intro && <p className="mb-3 text-sm text-muted">{intro}</p>}
      <svg viewBox={`0 0 ${W} ${layout.height}`} className="w-full" role="img" aria-label={ariaSummary}>
        {Object.entries(feeds).flatMap(([to, froms]) =>
          froms.map((f) => {
            const [x1, y1] = layout.pos[f];
            const [x2, y2] = layout.pos[Number(to)];
            const broken = unsupported.has(f);
            return (
              <line
                key={`${f}-${to}`}
                x1={x1}
                y1={y1 + NODE_R}
                x2={x2}
                y2={y2 - NODE_R}
                stroke={broken ? C.bad : C.soft}
                strokeWidth="2"
                strokeDasharray={broken ? "5 5" : undefined}
              />
            );
          }),
        )}
        {Array.from({ length: cIndex }, (_, i) => i + 1).map((k) => {
          const [x, y] = layout.pos[k];
          const off = unsupported.has(k) && !(choice?.kind === "reject" && choice.step === k);
          return (
            <g key={k}>
              <circle cx={x} cy={y} r={NODE_R} fill={fill(k)} stroke={off ? C.soft : "none"} strokeDasharray={off ? "3 3" : undefined} strokeWidth="2" />
              <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill={off ? C.soft : "#fff"}>
                {label(k)}
              </text>
              {choice?.kind === "reject" && choice.step === k && (
                <path d={`M${x + 12} ${y - 22} l10 10 m0 -10 l-10 10`} stroke={C.bad} strokeWidth="2.5" />
              )}
            </g>
          );
        })}
      </svg>

      <ol className="mt-3 space-y-2 text-sm">
        {premises.map((p, i) => {
          const k = i + 1;
          const isRejected = choice?.kind === "reject" && choice.step === k;
          const lost = unsupported.has(k) && !isRejected;
          const canReject = Boolean(p.reject?.length || p.keep);
          return (
            <li
              key={k}
              className="flex flex-wrap items-start gap-3 rounded-lg border p-3"
              style={{ borderColor: isRejected ? C.bad : undefined, opacity: lost ? 0.55 : 1 }}
            >
              <span className="font-mono font-semibold tabular-nums">{k}.</span>
              <p className="min-w-0 flex-1" style={{ textDecoration: isRejected ? "line-through" : undefined }}>
                {p.text}
                {p.from && <span className="text-muted"> (from {p.from.join(" and ")})</span>}
                {lost && <span className="text-muted"> No longer supported.</span>}
              </p>
              {canReject && (
                <button
                  type="button"
                  aria-pressed={isRejected}
                  onClick={() => setChoice(isRejected ? null : { kind: "reject", step: k })}
                  className={`rounded-full border px-3 py-1 text-xs ${isRejected ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
                >
                  {isRejected ? "Rejected" : `Reject ${k}`}
                </button>
              )}
            </li>
          );
        })}
        <li
          className="flex flex-wrap items-start gap-3 rounded-lg border-2 p-3"
          style={{ borderColor: choice?.kind === "accept" ? C.good : C.b, opacity: unsupported.has(cIndex) ? 0.55 : 1 }}
        >
          <span className="font-mono font-semibold">C.</span>
          <p className="min-w-0 flex-1 font-medium">
            {concl.text}
            {unsupported.has(cIndex) && <span className="font-normal text-muted"> This no longer follows.</span>}
          </p>
          {accept && accept.length > 0 && (
            <button
              type="button"
              aria-pressed={choice?.kind === "accept"}
              onClick={() => setChoice(choice?.kind === "accept" ? null : { kind: "accept" })}
              className={`rounded-full border px-3 py-1 text-xs ${choice?.kind === "accept" ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
            >
              {choice?.kind === "accept" ? "Accepted" : "Accept every step"}
            </button>
          )}
        </li>
      </ol>

      <div className="mt-3 rounded-lg bg-foreground/5 p-4 text-sm" aria-live="polite">
        {choice === null && <p className="text-muted">Pick the step you find weakest and press Reject, or accept the whole argument. You can change your mind.</p>}
        {choice?.kind === "reject" && rejected && (
          <>
            <p className="font-semibold">If you reject step {choice.step}</p>
            <p className="mt-1 text-muted">
              The conclusion no longer follows from these steps. Steps that lose support: {[...unsupported].sort((a, b) => a - b).map(label).join(", ")}.
            </p>
            {moves.length === 0 && rejected.keep && <p className="mt-2">{rejected.keep}</p>}
          </>
        )}
        {choice?.kind === "accept" && <p className="font-semibold">If you accept every step</p>}
        {moves.map((m, i) => (
          <div key={i} className="mt-3 border-l-2 pl-3" style={{ borderColor: choice?.kind === "accept" ? C.good : C.bad }}>
            <p>
              You are taking the line of <strong>{m.position}</strong>
              {m.who && <span className="text-muted"> ({m.who})</span>}.
            </p>
            <p className="mt-1">{m.view}</p>
            <p className="mt-1">
              <span className="font-medium">{replyLabel}: </span>
              <span className="text-muted">{m.reply}</span>
            </p>
          </div>
        ))}
        {choice?.kind === "reject" && rejected?.keep && moves.length > 0 && <p className="mt-3 text-muted">{rejected.keep}</p>}
      </div>
    </Frame>
  );
}
