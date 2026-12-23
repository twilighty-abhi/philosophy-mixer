"use client";

import { useState } from "react";
import { C, Frame, Pill, phi } from "../shared";

// Teaching scenarios in the style of the harmless-but-taboo stories used in moral dumbfounding
// research. Written for this course; not the exact wording of any study.
const SCENARIOS: { story: string; reasons: { r: string; reply: string }[] }[] = [
  {
    story:
      "A family's pet dog is killed by a car outside their house. They have heard dog meat is eaten in some places, so they cook the body and eat it for dinner. Nobody sees them, nobody is told, and nobody gets ill.",
    reasons: [
      { r: "They might get sick.", reply: "The story says they cooked it and nobody got ill." },
      { r: "It is disrespectful to the dog.", reply: "The dog was already dead and could not experience anything. Who is harmed by the disrespect?" },
      { r: "Other people would be upset.", reply: "Nobody saw it and nobody was ever told." },
      { r: "It could lead them to harm animals.", reply: "The story gives no sign of that. The dog died in an accident they did not cause." },
    ],
  },
  {
    story:
      "A man promises his dying mother that he will visit her grave every week. After she dies, he never goes, because he is busy. Nobody else knew about the promise, and he does not feel bad about it.",
    reasons: [
      { r: "Breaking a promise is wrong.", reply: "Usually because it lets someone down. His mother has died and can never know. Who is let down?" },
      { r: "He should feel guilty.", reply: "Perhaps, but he does not. Is it wrong because of a feeling he does not have?" },
      { r: "People would think badly of him.", reply: "Nobody knew about the promise, so nobody will ever think anything." },
      { r: "It shows he is untrustworthy.", reply: "Suppose he keeps every promise he makes to living people. What harm remains?" },
    ],
  },
];

export function MoralDumbfounding() {
  const [s, setS] = useState(0);
  const [verdict, setVerdict] = useState<"wrong" | "ok" | null>(null);
  const [tried, setTried] = useState<number[]>([]);
  const [final, setFinal] = useState<"still" | "changed" | null>(null);
  const sc = SCENARIOS[s];

  function reset(next: number) {
    setS(next);
    setVerdict(null);
    setTried([]);
    setFinal(null);
  }

  return (
    <Frame
      title="Try it: can you say why it is wrong?"
      caption="Teaching scenarios in the style of the stories used in moral dumbfounding research, written for this course. Some readers will find them unpleasant; that reaction is the point."
    >
      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((_, i) => (
          <Pill key={i} active={s === i} onClick={() => reset(i)}>
            Story {i + 1}
          </Pill>
        ))}
      </div>
      <p className="mt-3 rounded-lg border border-line p-3 text-sm">{sc.story}</p>
      <p className="mt-3 text-sm font-medium">Your gut verdict, quickly:</p>
      <div className="mt-1 flex gap-2">
        <Pill active={verdict === "wrong"} onClick={() => setVerdict("wrong")}>
          That is wrong
        </Pill>
        <Pill active={verdict === "ok"} onClick={() => setVerdict("ok")}>
          It is not wrong
        </Pill>
      </div>
      {verdict === "ok" && (
        <p className="mt-2 text-sm text-muted" aria-live="polite">
          Fine: you reasoned from harm, and found none. Many people in these studies do not get there so easily. Try the other story, or switch to &ldquo;That is wrong&rdquo; to see the argument most people go through.
        </p>
      )}
      {verdict === "wrong" && (
        <div className="mt-3 text-sm">
          <p className="font-medium">Why is it wrong? Pick a reason. Then try another.</p>
          <ul className="mt-2 space-y-1.5">
            {sc.reasons.map((x, i) => (
              <li key={x.r}>
                <button
                  type="button"
                  aria-pressed={tried.includes(i)}
                  onClick={() => setTried((t) => (t.includes(i) ? t : [...t, i]))}
                  className={`w-full rounded-lg border px-3 py-2 text-left ${tried.includes(i) ? "border-foreground/50" : "border-line hover:border-foreground/40"}`}
                >
                  {x.r}
                  {tried.includes(i) && <span className="mt-1 block text-muted">Devil&apos;s advocate: {x.reply}</span>}
                </button>
              </li>
            ))}
          </ul>
          {tried.length >= 2 && (
            <div className="mt-3">
              <p className="font-medium">Now: do you still think it is wrong?</p>
              <div className="mt-1 flex gap-2">
                <Pill active={final === "still"} onClick={() => setFinal("still")}>
                  Yes, it is still wrong
                </Pill>
                <Pill active={final === "changed"} onClick={() => setFinal("changed")}>
                  No, I have changed my mind
                </Pill>
              </div>
              {final && (
                <p className="mt-2 rounded-lg border border-line p-3" aria-live="polite" style={{ borderColor: final === "still" ? C.b : C.a }}>
                  {final === "still"
                    ? "This is moral dumbfounding: keeping a verdict after your reasons have been knocked down. Haidt read it as a sign that the verdict came first, from intuition, and the reasons were found afterwards."
                    : "Reasoning shifted your view. Haidt's model allows for this, but says it usually happens in conversation, when someone else's argument works on your intuitions, as the devil's advocate just did."}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </Frame>
  );
}

const W = 640;
const H = 170;

const ORIENT = {
  care: { label: "Care orientation", d: -0.28, hi: "Females slightly higher", note: "d = -0.28" },
  justice: { label: "Justice orientation", d: 0.19, hi: "Males slightly higher", note: "d = 0.19" },
};

export function MoralOrientationOverlap() {
  const [k, setK] = useState<keyof typeof ORIENT>("care");
  const o = ORIENT[k];
  const d = Math.abs(o.d);
  const s = 70;
  const mid = W / 2;
  const curve = (mu: number) => {
    const pts: string[] = [];
    for (let px = 0; px <= W; px += 4) {
      const z = (px - (mid + mu * s)) / s;
      pts.push(`${px},${H - 20 - Math.exp(-(z * z) / 2) * (H - 36)}`);
    }
    return pts.join(" ");
  };
  // females are the higher group for care, males for justice
  const fem = o.d < 0 ? d / 2 : -d / 2;
  const male = -fem;
  const overlap = 2 * phi(-d / 2);
  const sup = phi(d / Math.SQRT2);
  return (
    <Frame
      title="How different are men and women in moral orientation?"
      caption="Effect sizes from Jaffee and Hyde's (2000) meta-analysis. The curves are an illustration that assumes normal distributions; they show what a difference of that size looks like, not the real score distributions."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(ORIENT) as (keyof typeof ORIENT)[]).map((key) => (
          <Pill key={key} active={k === key} onClick={() => setK(key)}>
            {ORIENT[key].label} ({ORIENT[key].note})
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={`${o.label}: two nearly overlapping curves for females and males, d = ${o.d}. Overlap about ${Math.round(overlap * 100)}%.`}>
        <polygon points={`0,${H - 20} ${curve(fem)} ${W},${H - 20}`} fill={C.b} opacity={0.25} />
        <polyline points={curve(fem)} fill="none" stroke={C.b} strokeWidth="2" />
        <polygon points={`0,${H - 20} ${curve(male)} ${W},${H - 20}`} fill={C.a} opacity={0.25} />
        <polyline points={curve(male)} fill="none" stroke={C.a} strokeWidth="2" />
        <line x1={0} x2={W} y1={H - 20} y2={H - 20} stroke={C.soft} />
        <text x={W - 8} y={H - 6} textAnchor="end" fontSize="11" fill={C.soft}>
          more {k === "care" ? "care" : "justice"} reasoning →
        </text>
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} /> females
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} /> males
        </span>
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        {o.hi}, but the two groups overlap by about <strong className="tabular-nums">{Math.round(overlap * 100)}%</strong>. Pick one woman and one man at random: the person from the slightly higher group uses more {k} reasoning only about{" "}
        <strong className="tabular-nums">{Math.round(sup * 100)}%</strong> of the time, against 50% for no difference at all.
      </p>
    </Frame>
  );
}
