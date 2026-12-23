"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, pct, rng } from "../shared";

// Illustrative model, not data. 1,000 imaginary people answer "How many hours a day do you
// spend on your phone?" on one of two response scales. Nobody knows their exact figure, so
// each person's answer drifts towards the middle of whatever scale they are shown, by an
// amount the learner controls.
const SCALES = [
  { name: "Scale A (low options)", cuts: [0.5, 1, 1.5, 2, 2.5], labels: ["up to ½ h", "½ to 1 h", "1 to 1½ h", "1½ to 2 h", "2 to 2½ h", "more than 2½ h"], mid: 1.5 },
  { name: "Scale B (high options)", cuts: [2.5, 3, 3.5, 4, 4.5], labels: ["up to 2½ h", "2½ to 3 h", "3 to 3½ h", "3½ to 4 h", "4 to 4½ h", "more than 4½ h"], mid: 3.5 },
];

const N = 1000;
const TRUE_HOURS = (() => {
  const r = rng(21);
  return Array.from({ length: N }, () => Math.exp(Math.log(2) + 0.5 * gauss(r)));
})();

const BW = 300;
const ROW = 26;

export function ScaleShift() {
  const [k, setK] = useState(0.3);
  const results = useMemo(
    () =>
      SCALES.map((s) => {
        const counts = new Array(6).fill(0);
        let over = 0;
        for (const t of TRUE_HOURS) {
          const rep = Math.exp((1 - k) * Math.log(t) + k * Math.log(s.mid));
          let b = 0;
          while (b < s.cuts.length && rep > s.cuts[b]) b++;
          counts[b]++;
          if (rep > 2.5) over++;
        }
        return { counts, over: over / N };
      }),
    [k],
  );
  const trueOver = TRUE_HOURS.filter((t) => t > 2.5).length / N;

  return (
    <Frame
      title="Try it: the answer options change the answers"
      caption="An illustrative model, not data. The same 1,000 imaginary people have the same true phone use in both panels. Only the answer options differ. When people use the scale as a clue to what is normal, the scale with higher options produces more people reporting over 2½ hours a day."
    >
      <Slider label="How much people use the scale as a clue" value={k} min={0} max={0.6} step={0.05} onChange={setK} format={(v) => (v === 0 ? "not at all" : v.toFixed(2))} />
      <div className="mt-4 grid gap-6 sm:grid-cols-2">
        {SCALES.map((s, si) => {
          const max = Math.max(...results[si].counts, 1);
          return (
            <div key={s.name}>
              <p className="text-sm font-semibold">{s.name}</p>
              <svg
                viewBox={`0 0 ${BW} ${ROW * 6 + 4}`}
                className="mt-2 w-full"
                role="img"
                aria-label={`${s.name}: ${s.labels.map((l, i) => `${l} ${pct(results[si].counts[i] / N)}`).join(", ")}.`}
              >
                {s.labels.map((l, i) => {
                  const w = (results[si].counts[i] / max) * (BW - 150);
                  const highlight = si === 0 ? i === 5 : i >= 1;
                  return (
                    <g key={l} transform={`translate(0 ${i * ROW})`}>
                      <text x={0} y={17} fontSize="12" fill="currentColor">
                        {l}
                      </text>
                      <rect x={100} y={5} width={w} height={16} rx={3} fill={highlight ? C.b : C.a} />
                      <text x={104 + w} y={17} fontSize="11" fill={C.soft}>
                        {pct(results[si].counts[i] / N)}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="mt-1 text-sm">
                Reporting more than 2½ hours: <strong className="tabular-nums" style={{ color: C.b }}>{pct(results[si].over)}</strong>
              </p>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-muted">True share using their phone more than 2½ hours a day in this made-up group: {pct(trueOver)}.</p>
    </Frame>
  );
}
