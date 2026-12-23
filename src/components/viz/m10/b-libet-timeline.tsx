"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Timeline of Libet et al. (1983), drawn with the reported urge (W) at zero.
// Figures as given in the w4-l2 brief: the abstract gives only the lead of RP onset over W,
// about 350 ms in "type II" series and about 800 ms in "type I" series. The often-quoted
// RP about -550 ms and W about -200 ms (relative to movement) are secondary and not in the abstract.
// The second control switches between Libet's reading and Schurger's 2012 reinterpretation.

type Series = "typeII" | "typeI" | "quoted";
type Reading = "libet" | "schurger";

const SERIES: Record<Series, { label: string; rpLead: number; note: string }> = {
  typeII: {
    label: "Abstract: type II series",
    rpLead: 350,
    note: "Series with no sense of pre-planning. The paper's abstract says RP onset came about 350 ms before the reported urge. The abstract does not give the time from W to the movement, so the movement marker is drawn dashed.",
  },
  typeI: {
    label: "Abstract: type I series",
    rpLead: 800,
    note: "The paper's other kind of series. The abstract says RP onset came about 800 ms before the reported urge. Again the W-to-movement gap is not in the abstract.",
  },
  quoted: {
    label: "Often-quoted figures (secondary)",
    rpLead: 350,
    note: "The figures usually repeated: RP about 550 ms and W about 200 ms before the movement. They fit the type II case, but they are not stated in the abstract, so treat them as secondary accounts.",
  },
};

const W = 680;
const H = 240;
const PAD = { l: 30, r: 30 };
const T0 = -950;
const T1 = 300;
const MOVE = 200; // movement drawn 200 ms after W: the secondary figure
const BASE = 150;
const TOP = 60;

export function LibetTimeline() {
  const [series, setSeries] = useState<Series>("typeII");
  const [reading, setReading] = useState<Reading>("libet");
  const s = SERIES[series];
  const x = (t: number) => PAD.l + ((t - T0) / (T1 - T0)) * (W - PAD.l - PAD.r);
  const rp = -s.rpLead;
  const quoted = series === "quoted";

  // A smooth ramp from RP onset to the movement (negativity drawn upwards, as is common in these plots).
  const ramp: string[] = [];
  for (let t = T0; t <= MOVE; t += 10) {
    const frac = t < rp ? 0 : Math.pow((t - rp) / (MOVE - rp), 1.6);
    ramp.push(`${x(t)},${BASE - frac * (BASE - TOP)}`);
  }

  const ticks = [-900, -800, -600, -400, -200, 0, 200];
  const aria = `Timeline with the reported urge W at zero. Readiness potential onset ${s.rpLead} ms before W. ${reading === "libet" ? "Labelled with Libet's reading: the brain begins preparing before the urge is felt." : "Labelled with Schurger's reading: the ramp is an average of noise drifting towards a threshold."}`;

  return (
    <Frame
      title="Libet's timeline: what came first?"
      caption="Times are from the brief's figures: the abstract of Libet and colleagues (1983) and, where marked, secondary accounts. The ramp's shape is drawn for illustration, not traced from the paper."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Which figures to show">
        {(Object.keys(SERIES) as Series[]).map((k) => (
          <Pill key={k} active={series === k} onClick={() => setSeries(k)}>
            {SERIES[k].label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Which interpretation to show">
        <Pill active={reading === "libet"} onClick={() => setReading("libet")}>
          Libet&apos;s reading (1983)
        </Pill>
        <Pill active={reading === "schurger"} onClick={() => setReading("schurger")}>
          Schurger&apos;s reinterpretation (2012)
        </Pill>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={aria}>
        {/* axis */}
        <line x1={x(T0)} x2={x(T1)} y1={BASE} y2={BASE} stroke={C.soft} />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={BASE} y2={BASE + 5} stroke={C.soft} />
            <text x={x(t)} y={BASE + 18} textAnchor="middle" fontSize="11" fill={C.soft}>
              {t === 0 ? "W" : `${t > 0 ? "+" : ""}${t}`}
            </text>
          </g>
        ))}
        <text x={x(T0)} y={BASE + 36} fontSize="11" fill={C.soft}>
          milliseconds relative to the reported urge (W)
        </text>

        {/* Libet's veto window: between W and the movement */}
        {reading === "libet" && (
          <g>
            <rect x={x(0)} y={TOP} width={x(MOVE) - x(0)} height={BASE - TOP} fill={C.good} fillOpacity={0.12} />
            <text x={(x(0) + x(MOVE)) / 2} y={TOP + 34} textAnchor="middle" fontSize="11" fill={C.good}>
              veto
            </text>
            <text x={(x(0) + x(MOVE)) / 2} y={TOP + 48} textAnchor="middle" fontSize="11" fill={C.good}>
              window?
            </text>
          </g>
        )}

        {/* RP ramp */}
        <polyline points={ramp.join(" ")} fill="none" stroke={C.a} strokeWidth={2.5} />
        <line x1={x(rp)} x2={x(rp)} y1={TOP - 10} y2={BASE} stroke={C.a} strokeDasharray="3 3" />
        <text x={x(rp) + 4} y={TOP - 28} fontSize="12" fill={C.a}>
          RP onset: {s.rpLead} ms before W
        </text>
        {quoted && (
          <text x={x(rp) + 4} y={TOP - 14} fontSize="11" fill={C.a}>
            (about 550 ms before movement, secondary)
          </text>
        )}

        {/* W */}
        <line x1={x(0)} x2={x(0)} y1={TOP} y2={BASE} stroke={C.b} strokeWidth={2.5} />
        <text x={x(0) + 4} y={TOP + 12} fontSize="12" fill={C.b}>
          W: reported urge
        </text>
        {quoted && (
          <text x={x(0) - 4} y={TOP + 12} textAnchor="end" fontSize="11" fill={C.b}>
            (about 200 ms before movement, secondary)
          </text>
        )}

        {/* movement */}
        <line
          x1={x(MOVE)}
          x2={x(MOVE)}
          y1={TOP}
          y2={BASE}
          stroke="currentColor"
          strokeWidth={2}
          strokeDasharray={quoted ? undefined : "5 4"}
        />
        <text x={x(MOVE) + 4} y={BASE - 8} fontSize="12" fill="currentColor">
          movement
        </text>

        {/* lead bracket */}
        <line x1={x(rp)} x2={x(0)} y1={BASE + 48} y2={BASE + 48} stroke={C.a} strokeWidth={2} />
        <line x1={x(rp)} x2={x(rp)} y1={BASE + 43} y2={BASE + 53} stroke={C.a} />
        <line x1={x(0)} x2={x(0)} y1={BASE + 43} y2={BASE + 53} stroke={C.a} />
        <text x={(x(rp) + x(0)) / 2} y={BASE + 66} textAnchor="middle" fontSize="12" fill={C.a}>
          brain activity leads the reported urge by about {s.rpLead} ms
        </text>

        {/* reading label on the ramp */}
        <text x={x(rp) + 6} y={TOP + 32} fontSize="11" fill={C.soft}>
          {reading === "libet" ? "preparing the act" : "averaged noise"}
        </text>
      </svg>

      <p className="mt-2 text-sm">{s.note}</p>
      <p className="mt-2 text-sm text-muted" aria-live="polite">
        {reading === "libet"
          ? "Libet's reading: the conscious urge does not start the process, because the brain is already under way. But we might still veto the act in the last 100 to 200 ms before it happens."
          : "Schurger's reading: the ramp appears because trials are lined up on the movement and averaged. Neural activity drifts at random; a movement happens when the drift crosses a threshold. Looked at backwards from those crossings, the average rises, but no decision was made at RP onset."}
      </p>
    </Frame>
  );
}
