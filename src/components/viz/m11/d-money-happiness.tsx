"use client";

import { useMemo, useState, type ReactNode } from "react";
import { C, Frame, Pill, Slider, gauss, rng } from "../shared";

const W = 640;
const H = 280;
const PAD = { l: 50, r: 130, t: 16, b: 40 };
const X0 = PAD.l;
const X1 = W - PAD.r;
const Y0 = H - PAD.b;
const Y1 = PAD.t;
// u runs from 0 (lowest income shown) to 1 (highest), on a log scale. Wellbeing v runs 0 to 1.
const px = (u: number) => X0 + u * (X1 - X0);
const py = (v: number) => Y0 - v * (Y0 - Y1);
const line = (f: (u: number) => number) =>
  Array.from({ length: 41 }, (_, i) => i / 40)
    .map((u) => `${px(u)},${py(f(u))}`)
    .join(" ");

// Position of the reported $75,000 point on the schematic axis. Shape only, not fitted to data.
const U75 = 0.55;

function Axes({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={label}>
      <line x1={X0} x2={X1} y1={Y0} y2={Y0} stroke={C.soft} />
      <line x1={X0} x2={X0} y1={Y0} y2={Y1} stroke={C.soft} />
      {[0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => (
        <line key={u} x1={px(u)} x2={px(u)} y1={Y1} y2={Y0} stroke={C.grid} />
      ))}
      <text x={(X0 + X1) / 2} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
        Household income, log scale (each gridline is a doubling) →
      </text>
      <text x={14} y={(Y0 + Y1) / 2} textAnchor="middle" fontSize="11" fill={C.soft} transform={`rotate(-90 14 ${(Y0 + Y1) / 2})`}>
        Wellbeing (higher is better) →
      </text>
      {children}
    </svg>
  );
}

function View2010() {
  const evalF = (u: number) => 0.15 + 0.7 * u;
  const emoF = (u: number) => (u < U75 ? 0.25 + 0.6 * u : 0.25 + 0.6 * U75);
  return (
    <>
      <Axes label="Schematic of Kahneman and Deaton 2010: life evaluation keeps rising with log income; emotional wellbeing rises and then shows no further progress beyond about 75,000 dollars.">
        <polyline fill="none" stroke={C.a} strokeWidth="3" points={line(evalF)} />
        <polyline fill="none" stroke={C.b} strokeWidth="3" points={line(emoF)} />
        <line x1={px(U75)} x2={px(U75)} y1={Y1} y2={Y0} stroke="currentColor" strokeDasharray="4 4" />
        <text x={px(U75) + 4} y={Y0 - 6} fontSize="11" fill="currentColor">
          about $75,000
        </text>
        <text x={X1 + 8} y={py(evalF(1)) + 4} fontSize="12" fill={C.a}>
          Life evaluation
        </text>
        <text x={X1 + 8} y={py(emoF(1)) + 4} fontSize="12" fill={C.b}>
          Day-to-day emotions
        </text>
      </Axes>
      <p className="mt-1 text-sm">
        <strong>Kahneman and Deaton 2010</strong>, more than 450,000 survey responses. How people rated their lives overall kept rising with income. Their day-to-day emotional wellbeing showed no further progress beyond about $75,000 a year. This became the famous &quot;plateau&quot;.
      </p>
    </>
  );
}

function View2023() {
  const groups = [
    { name: "Happiest", f: (u: number) => 0.62 + 0.12 * u + 0.18 * u * u, c: C.good },
    { name: "Above middle", f: (u: number) => 0.5 + 0.28 * u, c: C.a },
    { name: "Middle", f: (u: number) => 0.38 + 0.28 * u, c: C.a },
    { name: "Below middle", f: (u: number) => 0.26 + 0.28 * u, c: C.a },
    { name: "Least happy", f: (u: number) => 0.08 + 0.48 * u - 0.24 * u * u, c: C.b },
  ];
  return (
    <>
      <Axes label="Schematic of Killingsworth, Kahneman and Mellers 2023: experienced happiness keeps rising with log income for most groups; it flattens only for the least happy, and rises faster for the happiest.">
        {groups.map((g) => (
          <g key={g.name}>
            <polyline fill="none" stroke={g.c} strokeWidth={g.name === "Middle" ? 3 : 2} strokeOpacity={g.c === C.a ? 0.7 : 1} points={line(g.f)} />
            <text x={X1 + 8} y={py(g.f(1)) + 4} fontSize="11.5" fill={g.c}>
              {g.name}
            </text>
          </g>
        ))}
      </Axes>
      <p className="mt-1 text-sm">
        <strong>Killingsworth, Kahneman and Mellers 2023</strong>, an adversarial collaboration that reanalysed experience-sampling data. For most people, happiness in the moment kept rising with income. It flattened only for the least happy group, and for the happiest it rose faster. The 2010 plateau was overstated, partly because of a ceiling in the 2010 measure. See the third tab for how a ceiling can do that.
      </p>
    </>
  );
}

// Illustrative model of a ceiling effect, not a reanalysis of either study.
function CeilingModel() {
  const [ceiling, setCeiling] = useState(0.75);
  const pts = useMemo(() => {
    const r = rng(3);
    return Array.from({ length: 21 }, (_, i) => {
      const u = i / 20;
      const mu = 0.25 + 0.55 * u;
      let trueSum = 0;
      let measSum = 0;
      for (let k = 0; k < 300; k++) {
        const v = mu + gauss(r) * 0.15;
        trueSum += v;
        measSum += Math.min(v, ceiling);
      }
      return { u, t: trueSum / 300, m: measSum / 300 };
    });
  }, [ceiling]);
  const last = pts[pts.length - 1];
  return (
    <>
      <div className="mt-3">
        <Slider label="Top of the measure" value={ceiling} min={0.5} max={1} step={0.05} onChange={setCeiling} format={(v) => (v >= 1 ? "none" : v.toFixed(2))} />
      </div>
      <Axes label={`Ceiling model. With the measure topping out at ${ceiling.toFixed(2)}, the average measured wellbeing at the highest income is ${last.m.toFixed(2)} while the true average is ${last.t.toFixed(2)}.`}>
        {ceiling < 1 && (
          <>
            <rect x={X0} y={Y1} width={X1 - X0} height={py(ceiling) - Y1} fill={C.grid} />
            <text x={X0 + 6} y={py(ceiling) - 6} fontSize="11" fill={C.soft}>
              above the top of the scale: cannot be recorded
            </text>
          </>
        )}
        <polyline fill="none" stroke={C.a} strokeWidth="3" points={pts.map((p) => `${px(p.u)},${py(p.t)}`).join(" ")} />
        <polyline fill="none" stroke={C.b} strokeWidth="3" strokeDasharray="6 4" points={pts.map((p) => `${px(p.u)},${py(p.m)}`).join(" ")} />
        <text x={X1 + 8} y={py(last.t) + 4} fontSize="12" fill={C.a}>
          True average
        </text>
        <text x={X1 + 8} y={py(last.m) + 16} fontSize="12" fill={C.b}>
          Measured average
        </text>
      </Axes>
      <p className="mt-1 text-sm">
        A model, not data. Everyone&apos;s true wellbeing rises steadily with income. But if the measure has a top, the people who are already very happy cannot score any higher, so the <em>measured</em> average bends and flattens at high incomes. Lower the top of the measure and watch a plateau appear where none exists.
      </p>
    </>
  );
}

export function MoneyHappiness() {
  const [tab, setTab] = useState(0);
  return (
    <Frame
      title="Does happiness stop rising with income?"
      caption="Schematic shapes, not plotted data: the lines show the direction of each finding as described in the papers' abstracts, not measured values. Only the $75,000 point is a reported figure. The third tab is an illustrative model."
    >
      <div className="flex flex-wrap gap-2">
        {["The 2010 plateau", "The 2023 reanalysis", "How a ceiling makes a plateau"].map((t, i) => (
          <Pill key={t} active={tab === i} onClick={() => setTab(i)}>
            {t}
          </Pill>
        ))}
      </div>
      {tab === 0 && <View2010 />}
      {tab === 1 && <View2023 />}
      {tab === 2 && <CeilingModel />}
    </Frame>
  );
}
