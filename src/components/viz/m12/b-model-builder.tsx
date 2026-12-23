"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";
import { LessonLinks } from "./b-lesson-links";

// A personal model-of-the-mind builder. The learner picks components, draws arrows between them,
// writes each relation in words, sets a confidence and records the evidence badge they found after
// rereading. The lessons listed for each component come from library/modules/12-capstone/connections.md.
// Nothing here is a finding: the tool only records the learner's own model.

type Comp = { id: string; label: string; short: string; lessons: string[] };

const COMPS: Comp[] = [
  { id: "body", label: "Body and brain (sleep, stress)", short: "Body", lessons: ["M2 w4-l1", "M2 w8-l2", "M2 w9-l1", "M2 w9-l2", "M2 w5-l3"] },
  { id: "attn", label: "Attention and memory", short: "Attention", lessons: ["M3 w1-l1", "M3 w1-l2", "M3 w3-l3", "M3 w4-l2"] },
  { id: "think", label: "Thinking and judging", short: "Thinking", lessons: ["M4 w1-l1", "M4 w2-l1", "M3 w7-l2", "M4 w4-l2"] },
  { id: "emo", label: "Emotion", short: "Emotion", lessons: ["M5 w1-l2", "M5 w1-l3", "M5 w2-l1", "M5 w3-l1"] },
  { id: "motiv", label: "Motivation and habits", short: "Motivation", lessons: ["M5 w4-l2", "M5 w5-l1", "M5 w5-l2", "M3 w5-l2", "M12 w2-l2"] },
  { id: "social", label: "The social self", short: "Social", lessons: ["M7 w1-l1", "M7 w2-l1", "M7 w3-l3", "M6 w5-l2", "M12 w1-l1"] },
  { id: "values", label: "Values and meaning", short: "Values", lessons: ["M6 w3-l2", "M11 w4-l3", "M11 w8-l1", "M11 w8-l3", "M10 w5-l3"] },
];

const BADGES = ["not checked yet", "replicated", "mixed", "failed", "disputed", "not-tested"] as const;
type Badge = (typeof BADGES)[number];
type Arrow = { from: string; to: string; text: string; conf: number; badge: Badge };

const W = 560;
const H = 360;
const CX = W / 2;
const CY = H / 2;
const R = 140;

function badgeColour(b: Badge) {
  if (b === "replicated") return C.good;
  if (b === "failed") return C.bad;
  if (b === "mixed" || b === "disputed") return C.b;
  if (b === "not-tested") return C.a;
  return C.soft;
}

export function ModelBuilder() {
  const [on, setOn] = useState<string[]>(["body", "attn", "think", "emo", "motiv", "social", "values"]);
  const [arrows, setArrows] = useState<Arrow[]>([
    { from: "body", to: "attn", text: "Poor sleep lowers my attention the next day", conf: 60, badge: "not checked yet" },
  ]);
  const [from, setFrom] = useState("body");
  const [to, setTo] = useState("emo");
  const [text, setText] = useState("");
  const [sel, setSel] = useState(0);
  const [preds, setPreds] = useState<string[]>(["", "", ""]);
  const [copied, setCopied] = useState(false);

  const shown = COMPS.filter((c) => on.includes(c.id));
  const pos = (id: string) => {
    const i = shown.findIndex((c) => c.id === id);
    const a = -Math.PI / 2 + (i / Math.max(shown.length, 1)) * Math.PI * 2;
    return { x: CX + R * Math.cos(a), y: CY + R * 0.82 * Math.sin(a) };
  };
  const live = arrows.filter((a) => on.includes(a.from) && on.includes(a.to));
  const current = arrows[sel];
  const label = (id: string) => COMPS.find((c) => c.id === id)?.label ?? id;

  function toggle(id: string) {
    setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  }
  function add() {
    if (from === to || !text.trim() || arrows.length >= 12) return;
    setArrows((a) => [...a, { from, to, text: text.trim(), conf: 50, badge: "not checked yet" }]);
    setOn((o) => [...new Set([...o, from, to])]);
    setSel(arrows.length);
    setText("");
  }
  function update(patch: Partial<Arrow>) {
    setArrows((a) => a.map((x, i) => (i === sel ? { ...x, ...patch } : x)));
  }
  function remove() {
    setArrows((a) => a.filter((_, i) => i !== sel));
    setSel(0);
  }
  function asText() {
    const lines = ["My model of the mind (draft)", "", "Components: " + shown.map((c) => c.label).join(", "), "", "Arrows:"];
    arrows.forEach((a) => lines.push(`- ${label(a.from)} -> ${label(a.to)}: ${a.text} (confidence ${a.conf}/100; evidence: ${a.badge})`));
    lines.push("", "Predictions:");
    preds.filter((p) => p.trim()).forEach((p, i) => lines.push(`${i + 1}. ${p.trim()}`));
    return lines.join("\n");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(asText());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const unchecked = arrows.filter((a) => a.badge === "not checked yet").length;

  return (
    <Frame
      title="Build it: a first draft of your model of the mind"
      caption="This is your own model, not a summary of findings. Arrow thickness shows your confidence; a dashed arrow means you have not yet checked the evidence badge in the lessons listed. Nothing is saved when you leave the page, so copy the draft into your journal."
    >
      <p className="text-sm text-muted">1. Choose the components your model needs.</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {COMPS.map((c) => (
          <Pill key={c.id} active={on.includes(c.id)} onClick={() => toggle(c.id)}>
            {c.label}
          </Pill>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Your model has ${shown.length} components and ${live.length} arrows. ${live
          .map((a) => `${label(a.from)} to ${label(a.to)}, confidence ${a.conf}`)
          .join("; ")}.`}
      >
        <defs>
          <marker id="b-mm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
          </marker>
        </defs>
        {live.map((a, i) => {
          const p = pos(a.from);
          const q = pos(a.to);
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          // offset slightly so two opposite arrows do not overlap
          const ox = -uy * 6;
          const oy = ux * 6;
          const idx = arrows.indexOf(a);
          return (
            <g key={i} style={{ color: badgeColour(a.badge) }} opacity={idx === sel ? 1 : 0.75}>
              <line
                x1={p.x + ux * 38 + ox}
                y1={p.y + uy * 24 + oy}
                x2={q.x - ux * 40 + ox}
                y2={q.y - uy * 26 + oy}
                stroke="currentColor"
                strokeWidth={1 + (a.conf / 100) * 5}
                strokeDasharray={a.badge === "not checked yet" ? "6 5" : undefined}
                markerEnd="url(#b-mm-arrow)"
              />
            </g>
          );
        })}
        {shown.map((c) => {
          const p = pos(c.id);
          return (
            <g key={c.id}>
              <rect x={p.x - 46} y={p.y - 18} width="92" height="36" rx="10" fill="var(--card)" stroke="currentColor" strokeOpacity="0.5" />
              <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fill="currentColor">
                {c.short}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-3 rounded-lg border border-line p-3 text-sm">
        <p className="text-muted">2. Add an arrow: a relation you believe holds in you.</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <select aria-label="Arrow starts at" value={from} onChange={(e) => setFrom(e.target.value)} className="rounded-md border border-line bg-transparent px-2 py-1">
            {COMPS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <span aria-hidden>to</span>
          <select aria-label="Arrow ends at" value={to} onChange={(e) => setTo(e.target.value)} className="rounded-md border border-line bg-transparent px-2 py-1">
            {COMPS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="In words, for example: when I am stressed I snap at people"
            aria-label="The relation in words"
            className="min-w-60 flex-1 rounded-md border border-line bg-transparent px-2 py-1"
          />
          <button type="button" onClick={add} disabled={from === to || !text.trim()} className="rounded-md border border-line px-3 py-1 disabled:opacity-50">
            Add arrow
          </button>
        </div>
        {from === to && <p className="mt-1 text-muted">Pick two different components.</p>}
      </div>

      {arrows.length > 0 && current && (
        <div className="mt-3 rounded-lg border border-line p-3 text-sm">
          <p className="text-muted">3. Rate each arrow and check the lessons it rests on.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {arrows.map((a, i) => (
              <Pill key={i} active={i === sel} onClick={() => setSel(i)}>
                {COMPS.find((c) => c.id === a.from)?.short} to {COMPS.find((c) => c.id === a.to)?.short}
              </Pill>
            ))}
          </div>
          <p className="mt-3 font-medium">
            {label(current.from)} to {label(current.to)}: {current.text}
          </p>
          <div className="mt-2 space-y-2">
            <Slider label="Your confidence" value={current.conf} min={0} max={100} step={5} onChange={(v) => update({ conf: v })} format={(v) => `${v}/100`} />
            <label className="flex flex-wrap items-center gap-3">
              <span className="w-40 text-muted">Evidence badge found</span>
              <select value={current.badge} onChange={(e) => update({ badge: e.target.value as Badge })} className="rounded-md border border-line bg-transparent px-2 py-1">
                {BADGES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="mt-3 text-muted">Lessons to reread before you set the badge:</p>
          <LessonLinks className="mt-1" codes={[...(COMPS.find((c) => c.id === current.from)?.lessons ?? []), ...(COMPS.find((c) => c.id === current.to)?.lessons ?? [])]} />
          <button type="button" onClick={remove} className="mt-3 text-accent underline underline-offset-2">
            Delete this arrow
          </button>
        </div>
      )}

      <div className="mt-3 rounded-lg border border-line p-3 text-sm">
        <p className="text-muted">4. Write three predictions your model makes about you, each with a way to check it.</p>
        {preds.map((p, i) => (
          <input
            key={i}
            type="text"
            value={p}
            onChange={(e) => setPreds((ps) => ps.map((x, j) => (j === i ? e.target.value : x)))}
            placeholder={i === 0 ? "For example: after under 6 hours' sleep I will rate neutral emails as more hostile (check: rate 5 emails each morning)" : `Prediction ${i + 1}`}
            aria-label={`Prediction ${i + 1}`}
            className="mt-2 w-full rounded-md border border-line bg-transparent px-2 py-1"
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>
          {arrows.length} arrow{arrows.length === 1 ? "" : "s"}, {unchecked} not yet checked against the evidence · {preds.filter((p) => p.trim()).length} of 3 predictions written
        </p>
        <button type="button" onClick={copy} className="text-accent underline underline-offset-2">
          {copied ? "Copied" : "Copy draft as text"}
        </button>
      </div>
    </Frame>
  );
}
