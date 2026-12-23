"use client";

import { useState } from "react";
import { C, Frame, Slider, pct } from "../shared";

// A prediction ledger for the personal model. The learner writes dated predictions with a probability,
// later marks what happened, and sees a Brier score and a hit rate by confidence band.
// The top panel shows how a single Brier penalty is worked out. Nothing is stored after leaving the page.

type Outcome = "pending" | "yes" | "no";
type Pred = { text: string; date: string; p: number; out: Outcome; example?: boolean };

const BANDS = [
  { lo: 0, hi: 0.35, label: "under 35%" },
  { lo: 0.35, hi: 0.65, label: "35-64%" },
  { lo: 0.65, hi: 1.01, label: "65% and up" },
];

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function PredictionLedger() {
  const [demoP, setDemoP] = useState(0.8);
  const [rows, setRows] = useState<Pred[]>([
    { text: "Example: after a night under 6 hours' sleep, I will snap at someone before noon", date: "2027-01-31", p: 0.6, out: "pending", example: true },
  ]);
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const [p, setP] = useState(0.7);
  const [copied, setCopied] = useState(false);

  const resolved = rows.filter((r) => r.out !== "pending" && !r.example);
  const brier = resolved.length ? resolved.reduce((s, r) => s + (r.p - (r.out === "yes" ? 1 : 0)) ** 2, 0) / resolved.length : null;
  const bands = BANDS.map((b) => {
    const inB = resolved.filter((r) => r.p >= b.lo && r.p < b.hi);
    return { ...b, n: inB.length, hit: inB.length ? inB.filter((r) => r.out === "yes").length / inB.length : null, mean: inB.length ? inB.reduce((s, r) => s + r.p, 0) / inB.length : null };
  });

  function add() {
    if (!text.trim()) return;
    setRows((r) => [...r.filter((x) => !x.example), { text: text.trim(), date: date || today(), p, out: "pending" }]);
    setText("");
    setDate("");
  }
  function setOut(i: number, out: Outcome) {
    setRows((r) => r.map((x, j) => (j === i ? { ...x, out } : x)));
  }
  async function copy() {
    const lines = rows.filter((r) => !r.example).map((r) => `${r.date} | ${pct(r.p)} | ${r.out} | ${r.text}`);
    try {
      await navigator.clipboard.writeText(["Check by | Probability | Outcome | Prediction", ...lines].join("\n"));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const penYes = (demoP - 1) ** 2;
  const penNo = demoP ** 2;

  return (
    <Frame
      title="Keep it: a ledger for your model's predictions"
      caption="A tool for structured self-observation, not science. With ten or twenty predictions, the score moves a lot by chance; look for a pattern over months, not a verdict after a week. Nothing is saved when you leave the page, so copy the ledger into your journal."
    >
      <div className="rounded-lg border border-line p-3 text-sm">
        <p className="font-medium">How one Brier penalty works</p>
        <Slider label="Your forecast" value={demoP} min={0} max={1} step={0.05} onChange={setDemoP} format={(v) => pct(v)} />
        <svg viewBox="0 0 420 70" className="mt-2 w-full max-w-lg" role="img" aria-label={`Forecast ${pct(demoP)}. Penalty if it happens: ${penYes.toFixed(2)}. Penalty if it does not: ${penNo.toFixed(2)}.`}>
          {[
            { label: "If it happens", v: penYes, col: C.good },
            { label: "If it does not", v: penNo, col: C.bad },
          ].map((b, k) => (
            <g key={b.label}>
              <text x={0} y={22 + k * 30} fontSize="12" fill="currentColor">
                {b.label}
              </text>
              <rect x={110} y={10 + k * 30} width={260} height={16} fill={C.grid} rx={3} />
              <rect x={110} y={10 + k * 30} width={260 * b.v} height={16} fill={b.col} rx={3} />
              <text x={376} y={22 + k * 30} fontSize="12" fill="currentColor">
                {b.v.toFixed(2)}
              </text>
            </g>
          ))}
        </svg>
        <p className="text-muted">
          The penalty is the squared gap between your forecast and what happened (1 or 0). Saying 100% and being wrong costs the maximum, 1. Saying 50% always costs 0.25, whatever happens. Your score is the average penalty, so lower is better.
        </p>
      </div>

      <div className="mt-3 rounded-lg border border-line p-3 text-sm">
        <p className="font-medium">Add a prediction</p>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Specific and checkable: what will happen, and how you will know"
          aria-label="Prediction"
          className="mt-2 w-full rounded-md border border-line bg-transparent px-2 py-1"
        />
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2">
            <span className="text-muted">Check by</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-md border border-line bg-transparent px-2 py-1" />
          </label>
        </div>
        <div className="mt-2">
          <Slider label="Probability it happens" value={p} min={0} max={1} step={0.05} onChange={setP} format={(v) => pct(v)} />
        </div>
        <button type="button" onClick={add} disabled={!text.trim()} className="mt-2 rounded-md border border-line px-3 py-1 disabled:opacity-50">
          Add to ledger
        </button>
      </div>

      <ul className="mt-3 space-y-2 text-sm">
        {rows.map((r, i) => (
          <li key={i} className="rounded-lg border border-line p-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className={r.example ? "italic text-muted" : ""}>{r.text}</span>
              <span className="font-mono text-xs text-muted">
                {pct(r.p)} · check by {r.date}
              </span>
            </div>
            <div className="mt-1 flex gap-2" role="group" aria-label={`Outcome for: ${r.text}`}>
              {(["pending", "yes", "no"] as Outcome[]).map((o) => (
                <button
                  key={o}
                  type="button"
                  aria-pressed={r.out === o}
                  onClick={() => setOut(i, o)}
                  className={`rounded-full border px-2 py-0.5 text-xs ${r.out === o ? "border-foreground bg-foreground text-background" : "border-line"}`}
                >
                  {o === "pending" ? "Not yet" : o === "yes" ? "Happened" : "Did not happen"}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-3 text-sm" aria-live="polite">
        {brier === null ? (
          <p className="text-muted">Mark outcomes on your own predictions to see a score. The example row is not counted.</p>
        ) : (
          <>
            <p>
              Brier score over {resolved.length} resolved prediction{resolved.length === 1 ? "" : "s"}: <strong className="tabular-nums">{brier.toFixed(3)}</strong>
              {resolved.length < 10 && <span className="text-muted"> · too few to read much into yet</span>}
            </p>
            <table className="mt-2 w-full text-left text-xs">
              <thead className="text-muted">
                <tr>
                  <th className="py-1 font-normal">Your probability</th>
                  <th className="py-1 font-normal">Predictions</th>
                  <th className="py-1 font-normal">Average forecast</th>
                  <th className="py-1 font-normal">Share that happened</th>
                </tr>
              </thead>
              <tbody>
                {bands.map((b) => (
                  <tr key={b.label} className="border-t border-line">
                    <td className="py-1">{b.label}</td>
                    <td className="py-1 tabular-nums">{b.n}</td>
                    <td className="py-1 tabular-nums">{b.mean === null ? "-" : pct(b.mean)}</td>
                    <td className="py-1 tabular-nums">{b.hit === null ? "-" : pct(b.hit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-1 text-muted">If you are well calibrated, the last two columns will be close in each row once you have enough predictions.</p>
          </>
        )}
        <button type="button" onClick={copy} className="mt-2 text-accent underline underline-offset-2">
          {copied ? "Copied" : "Copy ledger as text"}
        </button>
      </div>
    </Frame>
  );
}
