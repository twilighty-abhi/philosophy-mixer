"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, gauss, pct, rng } from "../shared";

// Model, not data: the classic seeds-in-two-soils thought experiment. Each plant's height is
// a genetic value (SD 8 cm, the same seed bag for both fields) plus its field's soil effect
// plus a within-field environmental nudge whose spread the learner sets.

const N = 70;
const SD_G = 8;
const W = 640;
const H = 280;
const PAD = { l: 48, r: 16, t: 16, b: 34 };

export function GeneSeedsSoil() {
  const [gap, setGap] = useState(25);
  const [sdE, setSdE] = useState(4);

  const draws = useMemo(() => {
    const rand = rng(2024);
    return Array.from({ length: 2 * N }, () => ({ g: gauss(rand), e: gauss(rand), j: rand() }));
  }, []);

  const plants = draws.map((d, i) => {
    const field = i < N ? 0 : 1;
    return { field, h: 40 + SD_G * d.g + sdE * d.e + (field === 1 ? gap : 0), j: d.j };
  });
  const mean = (f: number) => plants.filter((p) => p.field === f).reduce((s, p) => s + p.h, 0) / N;
  const mA = mean(0);
  const mB = mean(1);
  const h2 = (SD_G * SD_G) / (SD_G * SD_G + sdE * sdE);

  const YMIN = 0;
  const YMAX = 110;
  const y = (v: number) => PAD.t + (1 - (Math.max(YMIN, Math.min(YMAX, v)) - YMIN) / (YMAX - YMIN)) * (H - PAD.t - PAD.b);
  const colX = [PAD.l + (W - PAD.l - PAD.r) * 0.27, PAD.l + (W - PAD.l - PAD.r) * 0.73];
  const spread = 120;

  return (
    <Frame
      title="Seeds and soil: heritability within groups, causes between them"
      caption="A thought experiment, simulated. Both fields are sown from the same bag of genetically varied seeds. By construction, the gap between the fields is caused entirely by the soil, yet within each field most of the variation can be genetic. High heritability within groups says nothing about why the groups differ."
    >
      <div className="space-y-2">
        <Slider label="Richer soil in field B adds (cm)" value={gap} min={0} max={40} step={1} onChange={setGap} />
        <Slider label="Patchiness of soil within each field (SD, cm)" value={sdE} min={0} max={16} step={0.5} onChange={setSdE} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Plant heights in two fields. Field A averages ${mA.toFixed(0)} cm and field B ${mB.toFixed(0)} cm. Within each field heritability is ${pct(h2)}; the gap between fields is caused entirely by soil.`}
      >
        {[0, 20, 40, 60, 80, 100].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g} cm
            </text>
          </g>
        ))}
        {plants.map((p, i) => (
          <circle key={i} cx={colX[p.field] + (p.j - 0.5) * spread} cy={y(p.h)} r={3.2} fill={p.field === 0 ? C.b : C.good} opacity={0.75} />
        ))}
        {[mA, mB].map((m, f) => (
          <g key={f}>
            <line x1={colX[f] - spread / 2 - 10} x2={colX[f] + spread / 2 + 10} y1={y(m)} y2={y(m)} stroke="currentColor" strokeWidth={2} />
            <text x={colX[f]} y={H - 12} textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="600">
              {f === 0 ? "Field A: poor soil" : "Field B: rich soil"}
            </text>
          </g>
        ))}
        <line x1={(colX[0] + colX[1]) / 2} x2={(colX[0] + colX[1]) / 2} y1={y(mA)} y2={y(mB)} stroke={C.soft} strokeWidth={1.5} strokeDasharray="4 3" />
      </svg>
      <div className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
        <p>
          Heritability <em>within</em> each field: <strong className="tabular-nums">{pct(h2)}</strong>
          <span className="text-muted"> (genetic variation as a share of all variation in that field)</span>
        </p>
        <p>
          Gap <em>between</em> the fields&apos; averages: <strong className="tabular-nums">{(mB - mA).toFixed(1)} cm</strong>
          <span className="text-muted">, caused 100% by soil</span>
        </p>
      </div>
      <p className="mt-2 text-sm text-muted">Now make the soil within each field more even (slide patchiness towards 0). Soil still matters as much as ever: look at the gap between the fields. Yet heritability within each field rises, because less of the variation left inside a field is environmental.</p>
    </Frame>
  );
}
