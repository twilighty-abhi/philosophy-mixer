"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

type Cell = "raised" | "typical";

// Pattern for the group with more than six months in an institution, compared with UK adoptees,
// as summarised from the Sonuga-Barke et al. (2017) abstract in the research brief.
const OUTCOMES: { name: string; child: Cell; adult: Cell; note: string }[] = [
  { name: "Autism-like patterns", child: "raised", adult: "raised", note: "Persisted into young adulthood." },
  { name: "Inattention and overactivity", child: "raised", adult: "raised", note: "Persisted into young adulthood." },
  { name: "Disinhibited social engagement", child: "raised", adult: "raised", note: "Indiscriminate friendliness. Persisted into young adulthood." },
  { name: "Cognitive impairment", child: "raised", adult: "typical", note: "Strikingly, this faded: by young adulthood the group no longer differed." },
  { name: "Emotional problems", child: "typical", adult: "raised", note: "Appeared late, mainly in young adulthood." },
];

const GROUPS = {
  under: { label: "Under 6 months in institution", n6: 67, nYA: 50 },
  over: { label: "Over 6 months in institution", n6: 98, nYA: 72 },
  uk: { label: "UK adoptees (no deprivation)", n6: 52, nYA: 39 },
};

export function EraOutcomes() {
  const [g, setG] = useState<keyof typeof GROUPS>("over");
  const [sel, setSel] = useState(3);
  const grp = GROUPS[g];
  const showPattern = g === "over";
  const colour = (c: Cell) => (c === "raised" ? C.bad : C.good);

  return (
    <Frame
      title="The English and Romanian Adoptees study: what lasted and what faded"
      caption="Sample sizes and the pattern of outcomes are from the 2017 young-adult follow-up (Sonuga-Barke and colleagues). The grid shows direction only: whether the long-deprivation group was raised compared with UK adoptees. Exact sizes are not shown."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a group">
        {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((k) => (
          <Pill key={k} active={g === k} onClick={() => setG(k)}>
            {GROUPS[k].label}
          </Pill>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">
        Assessed at ages 6, 11, 15 and 22 to 25. Group size: {grp.n6} at age 6, {grp.nYA} in young adulthood.
      </p>
      {showPattern ? (
        <>
          <svg viewBox="0 0 640 210" className="mt-2 w-full" role="img" aria-label={`Over six months group compared with UK adoptees. ${OUTCOMES.map((o) => `${o.name}: childhood ${o.child}, young adulthood ${o.adult}`).join("; ")}.`}>
            <text x={360} y={16} textAnchor="middle" fontSize="12" fill={C.soft}>
              Childhood
            </text>
            <text x={540} y={16} textAnchor="middle" fontSize="12" fill={C.soft}>
              Young adulthood
            </text>
            {OUTCOMES.map((o, i) => {
              const y = 28 + i * 36;
              const on = i === sel;
              return (
                <g key={o.name} onClick={() => setSel(i)} style={{ cursor: "pointer" }}>
                  <text x={270} y={y + 20} textAnchor="end" fontSize="13" fontWeight={on ? 600 : 400} fill="currentColor">
                    {o.name}
                  </text>
                  {[o.child, o.adult].map((c, j) => (
                    <g key={j}>
                      <rect x={290 + j * 180} y={y} width={140} height={30} rx="6" fill={colour(c)} opacity={on ? 0.9 : 0.55} />
                      <text x={360 + j * 180} y={y + 20} textAnchor="middle" fontSize="12" fill="white">
                        {c === "raised" ? "raised" : "like UK adoptees"}
                      </text>
                    </g>
                  ))}
                  {o.child !== o.adult && <path d={`M ${432} ${y + 15} l 26 0`} stroke="currentColor" strokeWidth="1.5" />}
                </g>
              );
            })}
          </svg>
          <div className="mt-1 flex flex-wrap gap-1.5" role="group" aria-label="Choose an outcome">
            {OUTCOMES.map((o, i) => (
              <button key={o.name} type="button" aria-pressed={i === sel} onClick={() => setSel(i)} className={`rounded-full border px-2.5 py-0.5 text-xs ${i === sel ? "border-foreground bg-foreground text-background" : "border-line"}`}>
                {o.name}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm" aria-live="polite">
            <strong>{OUTCOMES[sel].name}.</strong> {OUTCOMES[sel].note}
          </p>
          <div className="mt-4">
            <p className="text-sm font-medium">The 72 young adults in this group. Highlighted: problem-free at every assessment.</p>
            <svg viewBox="0 0 640 80" className="mt-1 w-full" role="img" aria-label="72 dots, 15 of them highlighted: about one in five of the long-deprivation group had no problems at any assessment.">
              {Array.from({ length: 72 }, (_, k) => (
                <circle key={k} cx={14 + (k % 24) * 26} cy={14 + Math.floor(k / 24) * 26} r={9} fill={k < 15 ? C.good : C.soft} opacity={k < 15 ? 0.95 : 0.35} />
              ))}
            </svg>
            <p className="text-sm text-muted">15 of 72, about one in five. The averages above hide this spread.</p>
          </div>
        </>
      ) : (
        <p className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
          {g === "under"
            ? "Children adopted before about six months did about as well as UK-born adoptees on most outcomes."
            : "The comparison group: children adopted within the UK who had not experienced institutional deprivation. Every other group is measured against them."}
        </p>
      )}
    </Frame>
  );
}

const MW = 640;
const MH = 230;
const MP = { l: 44, r: 16, t: 16, b: 36 };

// Illustrative models only. A critical period is a door that shuts; a sensitive period is a
// door that gets heavier. Neither curve is fitted to data.
export function SensitiveVsCritical() {
  const [age, setAge] = useState(18);
  const maxAge = 48;
  const critical = (a: number) => (a <= 6 ? 1 : 0.15);
  const sensitive = (a: number) => 0.3 + 0.7 * Math.exp(-a / 16);
  const x = (a: number) => MP.l + (a / maxAge) * (MW - MP.l - MP.r);
  const y = (v: number) => MP.t + (1 - v) * (MH - MP.t - MP.b);
  const line = (f: (a: number) => number) =>
    Array.from({ length: 97 }, (_, i) => {
      const a = (i / 96) * maxAge;
      return `${x(a)},${y(f(a))}`;
    }).join(" ");

  return (
    <Frame
      title="A door that shuts, or a door that gets heavier?"
      caption="An illustrative model, not data. The shapes show the idea: a critical period is a strict deadline; a sensitive period means earlier is better on average, but later recovery is still possible. Human evidence, such as the Bucharest trial, mostly fits the second shape."
    >
      <Slider label="Age when care improves" value={age} min={0} max={maxAge} step={1} onChange={setAge} format={(v) => `${v} months`} />
      <svg viewBox={`0 0 ${MW} ${MH}`} className="mt-2 w-full" role="img" aria-label={`At ${age} months, the critical-period model predicts ${Math.round(critical(age) * 100)}% recovery and the sensitive-period model ${Math.round(sensitive(age) * 100)}% recovery, on an invented scale.`}>
        {[0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={MP.l} x2={MW - MP.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={MP.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g === 1 ? "full" : g === 0 ? "none" : ""}
            </text>
          </g>
        ))}
        {[0, 12, 24, 36, 48].map((a) => (
          <text key={a} x={x(a)} y={MH - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
            {a} mo
          </text>
        ))}
        <polyline points={line(critical)} fill="none" stroke={C.b} strokeWidth="2.5" />
        <polyline points={line(sensitive)} fill="none" stroke={C.a} strokeWidth="2.5" />
        <line x1={x(age)} x2={x(age)} y1={MP.t} y2={MH - MP.b} stroke={C.soft} strokeDasharray="4 4" />
        <circle cx={x(age)} cy={y(critical(age))} r={5} fill={C.b} />
        <circle cx={x(age)} cy={y(sensitive(age))} r={5} fill={C.a} />
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-0.5 w-4" style={{ background: C.b }} /> critical period (strict window)
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-0.5 w-4" style={{ background: C.a }} /> sensitive period (graded)
        </span>
      </div>
    </Frame>
  );
}
