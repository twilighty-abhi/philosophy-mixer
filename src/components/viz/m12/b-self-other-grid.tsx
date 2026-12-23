"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// A self/other grid in the spirit of Vazire's (2010) self-other knowledge asymmetry (SOKA) model.
// The learner enters their own rating and the average rating from people who know them well.
// Trait positions on the two axes are a rough conceptual placement, not measured values.
// Who-knows-better labels follow the lesson brief: self for neuroticism-related (internal) traits,
// friends for intellect-related and creativity (visible, evaluative), about equal for extraversion.

type Who = "self" | "others" | "equal";
type Trait = { id: string; label: string; obs: number; evalv: number; who: Who; note: string };

const TRAITS: Trait[] = [
  { id: "anx", label: "Anxious, tense", obs: 0.2, evalv: 0.45, who: "self", note: "An inner state others cannot see well. Vazire found the self was the best judge of neuroticism-related traits." },
  { id: "ext", label: "Outgoing, talkative", obs: 0.85, evalv: 0.25, who: "equal", note: "Easy to see and not strongly good or bad. Self and friends were about equally accurate on extraversion-related traits." },
  { id: "int", label: "Intelligent", obs: 0.65, evalv: 0.9, who: "others", note: "Visible and strongly evaluative: being clever feels good. Friends were the best judges of intellect-related traits." },
  { id: "cre", label: "Creative", obs: 0.6, evalv: 0.8, who: "others", note: "Also visible and evaluative. The model predicts that others who know you well may see it more clearly than you do." },
];

const W = 520;
const H = 300;
const PAD = { l: 44, r: 16, t: 16, b: 40 };

const WHO_LABEL: Record<Who, string> = { self: "You likely know better", others: "Others likely know better", equal: "About equal" };
const WHO_COLOUR: Record<Who, string> = { self: C.a, others: C.b, equal: C.good };

export function SelfOtherGrid() {
  const [self, setSelf] = useState<Record<string, number>>({ anx: 4, ext: 4, int: 4, cre: 4 });
  const [other, setOther] = useState<Record<string, number>>({ anx: 4, ext: 4, int: 4, cre: 4 });
  const [sel, setSel] = useState("int");

  const x = (v: number) => PAD.l + v * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const gaps = TRAITS.map((t) => ({ t, gap: other[t.id] - self[t.id] }));
  const biggest = [...gaps].sort((a, b) => Math.abs(b.gap) - Math.abs(a.gap))[0];
  const cur = TRAITS.find((t) => t.id === sel) ?? TRAITS[0];

  return (
    <Frame
      title="Map it: where do you and others disagree about you?"
      caption="Rate yourself, then enter the average rating from two or more people who know you well (ask them; do not guess their answers). Trait positions are a rough sketch of the model's two dimensions, not measurements. A gap is data to investigate, not a verdict on who is right."
    >
      <div className="flex flex-wrap gap-2 text-sm" role="group" aria-label="Choose a trait to rate">
        {TRAITS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={sel === t.id}
            onClick={() => setSel(t.id)}
            className={`rounded-full border px-3 py-1 ${sel === t.id ? "border-foreground bg-foreground text-background" : "border-line"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label={`You: ${cur.label.toLowerCase()}`} value={self[cur.id]} min={1} max={7} step={0.5} onChange={(v) => setSelf((s) => ({ ...s, [cur.id]: v }))} format={(v) => `${v} / 7`} />
        <Slider label="People who know you" value={other[cur.id]} min={1} max={7} step={0.5} onChange={(v) => setOther((s) => ({ ...s, [cur.id]: v }))} format={(v) => `${v} / 7`} />
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Grid of four traits by how visible and how evaluative they are. ${gaps
          .map(({ t }) => `${t.label}: you ${self[t.id]}, others ${other[t.id]}, ${WHO_LABEL[t.who].toLowerCase()}`)
          .join("; ")}.`}
      >
        <rect x={PAD.l} y={PAD.t} width={W - PAD.l - PAD.r} height={H - PAD.t - PAD.b} fill="none" stroke={C.grid} />
        <line x1={x(0.5)} x2={x(0.5)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} strokeDasharray="4 4" />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0.5)} y2={y(0.5)} stroke={C.grid} strokeDasharray="4 4" />
        <text x={x(0.5)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
          hidden inside ← how visible to others → easy to see
        </text>
        <text x={14} y={y(0.5)} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 14 ${y(0.5)})`}>
          neutral ← how good or bad it feels → loaded
        </text>
        {gaps.map(({ t, gap }) => {
          const cx = x(t.obs);
          const cy = y(t.evalv);
          const r = 8 + Math.abs(gap) * 4;
          return (
            <g key={t.id} onClick={() => setSel(t.id)} style={{ cursor: "pointer" }}>
              <circle cx={cx} cy={cy} r={r} fill={WHO_COLOUR[t.who]} fillOpacity={0.25} stroke={WHO_COLOUR[t.who]} strokeWidth={sel === t.id ? 3 : 1.5} />
              <text x={cx} y={cy - r - 6} textAnchor="middle" fontSize="12" fill="currentColor">
                {t.label}
              </text>
              <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fill="currentColor">
                {gap === 0 ? "=" : gap > 0 ? `+${gap}` : `${gap}`}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted">
        {(Object.keys(WHO_LABEL) as Who[]).map((w) => (
          <span key={w} className="flex items-center gap-1">
            <span className="inline-block h-3 w-3 rounded-full" style={{ background: WHO_COLOUR[w] }} /> {WHO_LABEL[w]}
          </span>
        ))}
        <span>Bubble size and number: how far others&apos; rating sits from yours.</span>
      </div>

      <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p>
          <strong>{cur.label}:</strong> {cur.note}
        </p>
        {Math.abs(biggest.gap) >= 1 && (
          <p className="mt-2">
            Your largest gap is on <strong>{biggest.t.label.toLowerCase()}</strong> ({biggest.gap > 0 ? "others rate you higher" : "others rate you lower"}). For this kind of trait the model says: {WHO_LABEL[biggest.t.who].toLowerCase()}. Ask for an example of what they have seen.
          </p>
        )}
      </div>
    </Frame>
  );
}
