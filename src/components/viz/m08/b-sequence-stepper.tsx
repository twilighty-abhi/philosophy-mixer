"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Step = { who: "asker" | "you" | "aside"; text: string };
type Row = { label: string; technique: number; control: number };
type Technique = {
  label: string;
  steps: Step[];
  rows: Row[];
  source: string;
  how: string;
  evidence: string;
  spot: string;
  resist: string;
};

// Figures are those given in the module's research brief. All of them come from
// secondary sources (review slides, summaries, a meta-analysis table), not from the
// original papers, and the component says so.
const TECHS: Record<string, Technique> = {
  fitd: {
    label: "Foot-in-the-door",
    steps: [
      { who: "asker", text: "Would you display this small sign, or sign this petition?" },
      { who: "you", text: "Sure, that's easy." },
      { who: "aside", text: "Later, a second request arrives." },
      { who: "asker", text: "Would you put a large “Drive Carefully” sign in your front garden?" },
    ],
    rows: [
      { label: "Exp. 2: big sign", technique: 55.7, control: 16.7 },
      { label: "Exp. 1: home inventory", technique: 52.8, control: 22.2 },
    ],
    source:
      "Freedman and Fraser (1966). Exp. 2: 49 of 88 (pooled small-request groups) against 4 of 24 controls. Exp. 1: 19 of 36 against 8 of 36. Numbers from a later review's slides, not checked against the original paper.",
    how: "A small yes may change how you see yourself (“I am someone who helps”), though several processes probably operate together.",
    evidence: "Real but small on average: r = .17 across studies (Dillard and colleagues 1984), and it needs a prosocial request.",
    spot: "A tiny, easy ask, then a bigger ask on the same theme, often from the same person.",
    resist: "Ask: would I say yes if this were the first and only request?",
  },
  ditf: {
    label: "Door-in-the-face",
    steps: [
      { who: "asker", text: "Would you be an unpaid counsellor at a juvenile detention centre, about two hours a week, for at least two years?" },
      { who: "you", text: "No, sorry, I can't." },
      { who: "asker", text: "I understand. Would you chaperone a single two-hour trip to the zoo instead?" },
    ],
    rows: [{ label: "Zoo trip", technique: 50, control: 17 }],
    source:
      "Cialdini and colleagues (1975). About 50% after refusing the big request, against about 17% of people asked only about the zoo trip. Two secondary sources agree; the original was not read.",
    how: "The retreat feels like a concession that you should return, and the second ask looks small next to the first.",
    evidence: "Small: r = .15 (Dillard and colleagues 1984). For actual behaviour, not significant: r = .052 (Feeley and colleagues 2012).",
    spot: "An extreme first ask that is quickly withdrawn and replaced with a “reasonable” one.",
    resist: "Compare the second request with nothing at all, not with the first. “I'll decide on this request on its own terms.”",
  },
  low: {
    label: "Low-ball",
    steps: [
      { who: "asker", text: "Would you take part in a psychology study?" },
      { who: "you", text: "Yes, I can do that." },
      { who: "asker", text: "Great. One thing: it starts at 7 a.m." },
      { who: "aside", text: "Do you back out, or keep your word?" },
    ],
    rows: [
      { label: "Exp. 1", technique: 52.9, control: 24.1 },
      { label: "Exp. 2", technique: 60.0, control: 20.0 },
      { label: "Exp. 3", technique: 60.4, control: 31.3 },
    ],
    source:
      "Cialdini and colleagues (1978), as listed in Burger and Caputo's (2015) meta-analysis table, read second-hand. Other summaries give different figures, so treat these as approximate.",
    how: "Once you have decided, the commitment to that decision tends to survive when the cost goes up.",
    evidence: "The best supported of the four: a 2015 meta-analysis judged it a reliable way to raise compliance.",
    spot: "The terms get worse after you have said yes: a fee appears, a time is revealed, a price changes.",
    resist: "Treat the changed offer as a new decision. The deal you agreed to no longer exists.",
  },
  tna: {
    label: "That's-not-all",
    steps: [
      { who: "asker", text: "This one costs this much." },
      { who: "aside", text: "Before you can answer..." },
      { who: "asker", text: "Actually, I'll lower the price, or add something extra for the same money." },
    ],
    rows: [],
    source:
      "Burger (1986), bake-sale experiments. Sales rose in the improved-offer condition. The only figures found came from one secondary source and could not be confirmed, so none are shown here.",
    how: "The improvement feels like a concession (reciprocity) and shifts what the price is compared against.",
    evidence: "Thin: very few replications have been reported and no large review was found.",
    spot: "The offer improves before you have said anything: “but wait, there's more”.",
    resist: "Pause, then judge only the final offer. Did you want this item before the extras appeared?",
  },
};

const W = 520;
const BAR_H = 16;

export function ComplianceSequenceStepper() {
  const [key, setKey] = useState("fitd");
  const [shown, setShown] = useState(1);
  const t = TECHS[key];
  const done = shown >= t.steps.length;
  const rowH = BAR_H * 2 + 18;
  const H = t.rows.length * rowH + 8;
  const x = (v: number) => 150 + (v / 100) * (W - 190);

  const label = done
    ? t.rows.length
      ? `${t.label} result: ${t.rows.map((r) => `${r.label}, ${r.technique}% with the technique against ${r.control}% without`).join("; ")}.`
      : `${t.label}: no confirmed figures to show.`
    : `${t.label}, step ${shown} of ${t.steps.length}.`;

  return (
    <Frame
      title="Step through it: four sequential requests"
      caption="Each sequence is a simplified retelling of the classic study. The percentages are from secondary sources described in the research brief and were not checked against the original papers."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(TECHS).map(([k, v]) => (
          <Pill
            key={k}
            active={key === k}
            onClick={() => {
              setKey(k);
              setShown(1);
            }}
          >
            {v.label}
          </Pill>
        ))}
      </div>

      <ol className="mt-4 space-y-2" aria-live="polite">
        {t.steps.slice(0, shown).map((s, i) => (
          <li
            key={i}
            className={
              s.who === "aside"
                ? "text-sm italic text-muted"
                : `max-w-[85%] rounded-lg border border-line px-3 py-2 text-sm ${s.who === "you" ? "ml-auto text-right" : ""}`
            }
          >
            {s.who !== "aside" && (
              <span className="mr-2 text-xs font-semibold uppercase tracking-wide text-muted">{s.who === "asker" ? "Request" : "You"}</span>
            )}
            {s.text}
          </li>
        ))}
      </ol>

      <div className="mt-3 flex gap-3 text-sm">
        <button
          type="button"
          className="rounded-md border border-line px-3 py-1 disabled:opacity-40"
          disabled={shown <= 1}
          onClick={() => setShown((n) => Math.max(1, n - 1))}
        >
          Back
        </button>
        <button
          type="button"
          className="rounded-md border border-line px-3 py-1 disabled:opacity-40"
          disabled={done}
          onClick={() => setShown((n) => Math.min(t.steps.length, n + 1))}
        >
          {shown === t.steps.length - 1 ? "Show the result" : "Next step"}
        </button>
      </div>

      {done && (
        <div className="mt-4">
          {t.rows.length > 0 ? (
            <>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-2">
                  <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
                  With the technique
                </span>
                <span className="flex items-center gap-2">
                  <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
                  Asked only the target request
                </span>
              </div>
              <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={label}>
                {[0, 25, 50, 75, 100].map((g) => (
                  <line key={g} x1={x(g)} x2={x(g)} y1={0} y2={H - 4} stroke={C.grid} />
                ))}
                {t.rows.map((r, i) => {
                  const y0 = 4 + i * rowH;
                  return (
                    <g key={r.label}>
                      <text x={140} y={y0 + BAR_H + 4} textAnchor="end" fontSize="12" fill="currentColor">
                        {r.label}
                      </text>
                      <rect x={x(0)} y={y0} width={x(r.technique) - x(0)} height={BAR_H} fill={C.b} rx="3" />
                      <text x={x(r.technique) + 6} y={y0 + 12} fontSize="12" fill="currentColor">
                        {r.technique}%
                      </text>
                      <rect x={x(0)} y={y0 + BAR_H + 2} width={x(r.control) - x(0)} height={BAR_H} fill={C.a} rx="3" />
                      <text x={x(r.control) + 6} y={y0 + BAR_H + 14} fontSize="12" fill="currentColor">
                        {r.control}%
                      </text>
                    </g>
                  );
                })}
              </svg>
            </>
          ) : (
            <p className="rounded-md border border-dashed border-line p-3 text-sm" role="img" aria-label={label}>
              No confirmed figures for this study.
            </p>
          )}
          <p className="mt-2 text-xs text-muted">{t.source}</p>
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {(
              [
                ["How it works", t.how],
                ["How strong the evidence is", t.evidence],
                ["How to spot it", t.spot],
                ["How to resist it", t.resist],
              ] as const
            ).map(([h, v]) => (
              <div key={h} className="rounded-md border border-line p-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{h}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </Frame>
  );
}
