"use client";

import { useMemo, useState } from "react";
import { C, Frame } from "../shared";

/** A scene in the story. A scene with `end` is an ending: where the learner's choices have taken them. */
export type StoryNode = {
  id: string;
  text: string;
  swatch?: string;
  choices?: { label: string; to: string }[];
  end?: { position: string; who?: string; view: string; reply?: string };
};

type Props = {
  title: string;
  caption?: string;
  start?: string;
  nodes: StoryNode[];
  replyLabel?: string;
};

const W = 640;

/**
 * Reusable branching thought experiment. The story is a set of scenes joined by choices.
 * Endings name the position the learner's choices commit them to, with its strongest objection.
 * A small map shows the whole story and the path taken.
 */
export function ThoughtExperiment({ title, caption, start, nodes, replyLabel = "The strongest objection" }: Props) {
  const byId = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const first = start ?? nodes[0]?.id;
  const [path, setPath] = useState<string[]>([first]);
  const [seen, setSeen] = useState<string[]>([]);
  const current = byId[path[path.length - 1]];
  const endings = nodes.filter((n) => n.end);

  // Lay the story out by depth from the start (breadth-first).
  const layout = useMemo(() => {
    const depth: Record<string, number> = { [first]: 0 };
    const queue = [first];
    while (queue.length) {
      const id = queue.shift()!;
      for (const c of byId[id]?.choices ?? []) {
        if (depth[c.to] === undefined && byId[c.to]) {
          depth[c.to] = depth[id] + 1;
          queue.push(c.to);
        }
      }
    }
    const levels: string[][] = [];
    for (const n of nodes) {
      if (depth[n.id] === undefined) continue;
      (levels[depth[n.id]] ??= []).push(n.id);
    }
    const pos: Record<string, [number, number]> = {};
    const rowH = 34;
    levels.forEach((ids, d) => {
      ids.forEach((id, j) => {
        pos[id] = [((j + 1) / (ids.length + 1)) * W, 18 + d * rowH];
      });
    });
    return { pos, height: 18 + (levels.length - 1) * rowH + 18 };
  }, [nodes, byId, first]);

  const onPath = new Set(path);
  const stepEdges = new Set(path.slice(1).map((id, i) => `${path[i]}>${id}`));

  function go(to: string) {
    if (!byId[to]) return;
    setPath((p) => [...p, to]);
    if (byId[to].end) setSeen((s) => (s.includes(to) ? s : [...s, to]));
  }

  const paragraphs = current.text.split(/\n\n+/);

  return (
    <Frame title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} ${layout.height}`} className="w-full" role="img" aria-label={`Story map. You are at step ${path.length}. You have reached ${seen.length} of ${endings.length} endings.`}>
        {nodes.flatMap((n) =>
          (n.choices ?? []).map((c) => {
            const a = layout.pos[n.id];
            const b = layout.pos[c.to];
            if (!a || !b) return null;
            const taken = stepEdges.has(`${n.id}>${c.to}`);
            return <line key={`${n.id}>${c.to}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={taken ? C.a : C.grid} strokeWidth={taken ? 3 : 1.5} />;
          }),
        )}
        {nodes.map((n) => {
          const p = layout.pos[n.id];
          if (!p) return null;
          const here = n.id === current.id;
          const visited = onPath.has(n.id);
          const colour = n.end ? (seen.includes(n.id) ? C.b : C.soft) : visited ? C.a : C.soft;
          return n.end ? (
            <rect key={n.id} x={p[0] - 7} y={p[1] - 7} width="14" height="14" rx="2" fill={visited || seen.includes(n.id) ? colour : "none"} stroke={colour} strokeWidth="2" />
          ) : (
            <g key={n.id}>
              <circle cx={p[0]} cy={p[1]} r="7" fill={visited ? colour : "none"} stroke={colour} strokeWidth="2" />
              {here && <circle cx={p[0]} cy={p[1]} r="12" fill="none" stroke={C.a} strokeWidth="2" />}
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-xs text-muted">Circles are scenes, squares are endings. Your path is highlighted. Endings reached: {seen.length} of {endings.length}.</p>

      <div className="mt-3 rounded-lg border border-line p-4" aria-live="polite">
        <div className="flex items-start gap-3">
          {current.swatch && <span aria-hidden className="mt-1 inline-block h-6 w-6 shrink-0 rounded-full border border-line" style={{ background: current.swatch }} />}
          <div className="space-y-2 text-sm leading-relaxed">
            {paragraphs.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>
        </div>

        {current.choices && current.choices.length > 0 && (
          <div className="mt-4 flex flex-col gap-2">
            {current.choices.map((c) => (
              <button
                key={c.to + c.label}
                type="button"
                onClick={() => go(c.to)}
                className="rounded-lg border border-line px-4 py-2 text-left text-sm hover:border-foreground/40"
              >
                {c.label}
              </button>
            ))}
          </div>
        )}

        {current.end && (
          <div className="mt-4 border-l-2 pl-3 text-sm" style={{ borderColor: C.b }}>
            <p>
              Where this leaves you: <strong>{current.end.position}</strong>
              {current.end.who && <span className="text-muted"> ({current.end.who})</span>}
            </p>
            <p className="mt-1">{current.end.view}</p>
            {current.end.reply && (
              <p className="mt-1">
                <span className="font-medium">{replyLabel}: </span>
                <span className="text-muted">{current.end.reply}</span>
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-3 flex gap-4 text-sm">
        <button type="button" disabled={path.length < 2} onClick={() => setPath((p) => p.slice(0, -1))} className="text-accent underline underline-offset-2 disabled:opacity-40">
          Back one step
        </button>
        <button type="button" disabled={path.length < 2} onClick={() => setPath([first])} className="text-accent underline underline-offset-2 disabled:opacity-40">
          Start again
        </button>
      </div>
    </Frame>
  );
}
