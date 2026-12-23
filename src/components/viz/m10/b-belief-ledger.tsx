"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Replication ledger for Vohs and Schooler (2008). Sample sizes and outcomes as given in the w4-l3 brief.
// Second view: Many Labs 5 (Buttrick et al. 2020) effect sizes with 95% confidence intervals.

type Row = { study: string; year: string; n: number | null; nNote: string; found: boolean; detail: string };

const ROWS: Row[] = [
  { study: "Vohs and Schooler, Exp. 1", year: "2008", n: 30, nNote: "30", found: true, detail: "Reading excerpts from Francis Crick's book increased cheating when a computer glitch revealed answers. Belief in free will was weaker and accounted for the effect." },
  { study: "Vohs and Schooler, Exp. 2", year: "2008", n: 119, nNote: "119 usable of 122", found: true, detail: "People who read deterministic statements overpaid themselves on a task." },
  { study: "Embley et al.", year: "2015", n: null, nNote: "N not given in brief", found: false, detail: "Found no effect." },
  { study: "Nadelhoffer et al., study 1", year: "2020", n: 162, nNote: "162", found: false, detail: "Part of five studies, four preregistered. The efforts to replicate were \"largely unsuccessful\"." },
  { study: "Nadelhoffer et al., study 2", year: "2020", n: 283, nNote: "283", found: false, detail: "Part of five studies, four preregistered. The efforts to replicate were \"largely unsuccessful\"." },
  { study: "Nadelhoffer et al., study 3", year: "2020", n: 268, nNote: "268", found: false, detail: "Part of five studies, four preregistered. The efforts to replicate were \"largely unsuccessful\"." },
  { study: "Nadelhoffer et al., study 4", year: "2020", n: 804, nNote: "804", found: false, detail: "Part of five studies, four preregistered. The efforts to replicate were \"largely unsuccessful\"." },
  { study: "Nadelhoffer et al., study 5", year: "2020", n: 982, nNote: "982", found: false, detail: "Part of five studies, four preregistered. The efforts to replicate were \"largely unsuccessful\"." },
  { study: "Many Labs 5 (Buttrick et al.)", year: "2020", n: 621, nNote: "621", found: false, detail: "Registered replication of Experiment 1, in a close and a revised version. No change in free-will belief and no difference in cheating." },
];

const W = 640;
const ROW_H = 26;
const LEFT = 250;
const MAXN = 1000;

function Ledger() {
  const [open, setOpen] = useState<number | null>(null);
  const H = ROWS.length * ROW_H + 40;
  const bx = (n: number) => LEFT + (n / MAXN) * (W - LEFT - 60);
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Sample sizes of the original study and the replications. The two original experiments had 30 and 119 usable participants and found an effect. Later studies with 162 to 982 participants did not.">
        {[0, 250, 500, 750, 1000].map((g) => (
          <g key={g}>
            <line x1={bx(g)} x2={bx(g)} y1={4} y2={H - 30} stroke={C.grid} />
            <text x={bx(g)} y={H - 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <text x={W - 4} y={H - 2} textAnchor="end" fontSize="11" fill={C.soft}>
          participants
        </text>
        {ROWS.map((r, i) => {
          const y = 8 + i * ROW_H;
          const col = r.found ? C.b : C.a;
          return (
            <g key={r.study}>
              <text x={0} y={y + 14} fontSize="11" fill={open === i ? "currentColor" : C.soft} fontWeight={open === i ? 700 : 400}>
                {r.year} · {r.study}
              </text>
              {r.n !== null ? (
                <>
                  <rect x={LEFT} y={y + 2} width={bx(r.n) - LEFT} height={ROW_H - 8} fill={col} rx={2} />
                  <text x={bx(r.n) + 5} y={y + 14} fontSize="11" fill="currentColor">
                    {r.nNote}
                  </text>
                </>
              ) : (
                <text x={LEFT + 4} y={y + 14} fontSize="11" fill={C.soft} fontStyle="italic">
                  {r.nNote}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-xs">
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} /> reported an effect</span>
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} /> no effect, or largely unsuccessful</span>
      </div>
      <label className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Details for:</span>
        <select
          className="rounded border border-line bg-transparent px-2 py-1"
          value={open ?? ""}
          onChange={(e) => setOpen(e.target.value === "" ? null : Number(e.target.value))}
        >
          <option value="">Choose a study</option>
          {ROWS.map((r, i) => (
            <option key={r.study} value={i}>
              {r.year} · {r.study}
            </option>
          ))}
        </select>
      </label>
      {open !== null && (
        <p className="mt-2 text-sm" aria-live="polite">
          <strong>{ROWS[open].study} ({ROWS[open].year}), N = {ROWS[open].nNote}.</strong> {ROWS[open].detail}
        </p>
      )}
      <p className="mt-3 text-sm text-muted">
        Not shown as a bar: a 2023 meta-analysis by Genschow and colleagues pooled 145 belief-manipulation experiments, 95 of them unpublished. It found that
        belief in free will could be shifted, but no evidence that this changes moral behaviour (from its abstract and secondary coverage).
      </p>
    </>
  );
}

const EST = [
  { label: "Change in free-will belief", d: 0.064, lo: -0.087, hi: 0.22 },
  { label: "Difference in cheating", d: 0.076, lo: -0.082, hi: 0.22 },
];

function ManyLabs() {
  const H = 150;
  const L = 200;
  const R = W - 20;
  const D0 = -0.2;
  const D1 = 0.3;
  const x = (d: number) => L + ((d - D0) / (D1 - D0)) * (R - L);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Many Labs 5, 621 participants: belief effect d equals 0.064, 95% interval minus 0.087 to 0.22; cheating effect d equals 0.076, interval minus 0.082 to 0.22. Both intervals include zero.">
      {[-0.2, -0.1, 0, 0.1, 0.2, 0.3].map((g) => (
        <g key={g}>
          <line x1={x(g)} x2={x(g)} y1={10} y2={H - 34} stroke={g === 0 ? C.soft : C.grid} strokeWidth={g === 0 ? 1.5 : 1} />
          <text x={x(g)} y={H - 20} textAnchor="middle" fontSize="11" fill={C.soft}>
            {g.toFixed(1)}
          </text>
        </g>
      ))}
      <text x={x(0) + 4} y={H - 4} fontSize="11" fill={C.soft}>
        effect size d (0 = no effect)
      </text>
      {EST.map((e, i) => {
        const y = 34 + i * 44;
        return (
          <g key={e.label}>
            <text x={0} y={y + 4} fontSize="12" fill="currentColor">
              {e.label}
            </text>
            <line x1={x(e.lo)} x2={x(e.hi)} y1={y} y2={y} stroke={C.a} strokeWidth={2.5} />
            <line x1={x(e.lo)} x2={x(e.lo)} y1={y - 6} y2={y + 6} stroke={C.a} strokeWidth={2} />
            <line x1={x(e.hi)} x2={x(e.hi)} y1={y - 6} y2={y + 6} stroke={C.a} strokeWidth={2} />
            <circle cx={x(e.d)} cy={y} r={5} fill={C.a} />
            <text x={x(e.d)} y={y - 10} textAnchor="middle" fontSize="11" fill="currentColor">
              d = {e.d}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function BeliefLedger() {
  const [view, setView] = useState<"ledger" | "ml5">("ledger");
  return (
    <Frame
      title="The replication ledger: does doubting free will make people cheat?"
      caption="Real figures from the studies named. Many Labs 5 intervals are 95% confidence intervals for the two protocols combined. An interval that crosses zero means the data are consistent with no effect at all."
    >
      <div className="mb-3 flex flex-wrap gap-2">
        <Pill active={view === "ledger"} onClick={() => setView("ledger")}>
          Who found what, and with how many people
        </Pill>
        <Pill active={view === "ml5"} onClick={() => setView("ml5")}>
          Many Labs 5 effect sizes
        </Pill>
      </div>
      {view === "ledger" ? <Ledger /> : <ManyLabs />}
    </Frame>
  );
}
