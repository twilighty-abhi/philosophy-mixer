"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const HOURS = 48;
const STEP = 0.1;

const CHRONO: Record<string, { label: string; shift: number }> = {
  lark: { label: "Lark", shift: -1.5 },
  mid: { label: "In between", shift: 0 },
  owl: { label: "Owl", shift: 1.5 },
};
const LIGHT: Record<string, { label: string; shift: number }> = {
  normal: { label: "Ordinary indoor evenings", shift: 0 },
  screens: { label: "Bright screens every evening", shift: 1.5 },
  camping: { label: "A week camping, natural light only", shift: -2 },
};
const CAFF: Record<string, { label: string; at: number | null }> = {
  none: { label: "No caffeine", at: null },
  morning: { label: "Coffee at 8:00", at: 8 },
  late: { label: "Coffee at 17:00", at: 17 },
};

const clock = (h: number) => {
  const x = ((h % 24) + 24) % 24;
  const hh = Math.floor(x);
  const mm = Math.round((x - hh) * 60);
  return `${String(hh).padStart(2, "0")}:${String(mm === 60 ? 0 : mm).padStart(2, "0")}`;
};

/**
 * Illustrative two-process model. Process S (sleep pressure) rises towards 1 while awake and
 * falls towards 0 while asleep. Process C (the body clock's wake signal) is a 24-hour wave whose
 * timing shifts with chronotype and light. Alertness here is simply C minus S. Parameters are
 * chosen to give a familiar-looking picture, not fitted to data.
 */
function simulate(bed: number, wake: number, phase: number, caff: number | null) {
  const asleep = (t: number) => {
    const h = t % 24;
    return bed > wake ? h >= bed || h < wake : h >= bed && h < wake;
  };
  let s = 0.35;
  const out: { t: number; s: number; c: number; a: number; sleep: boolean }[] = [];
  for (let t = 0; t <= HOURS + 1e-9; t += STEP) {
    const sl = asleep(t);
    s = sl ? s * Math.exp(-STEP / 4.2) : 1 - (1 - s) * Math.exp(-STEP / 18);
    const c = 0.5 + 0.3 * Math.cos((2 * Math.PI * (t - (17 + phase))) / 24);
    let felt = s;
    if (caff !== null) {
      for (const day of [0, 24]) {
        const dt = t - (caff + day);
        if (dt >= 0 && !sl) felt -= 0.18 * Math.min(1, dt / 0.75) * Math.pow(0.5, dt / 5);
      }
    }
    out.push({ t, s: felt, c, a: c - felt, sleep: sl });
  }
  return out;
}

function sleepBlocks(pts: { t: number; sleep: boolean }[]) {
  const blocks: [number, number][] = [];
  let start: number | null = null;
  for (const p of pts) {
    if (p.sleep && start === null) start = p.t;
    if (!p.sleep && start !== null) {
      blocks.push([start, p.t]);
      start = null;
    }
  }
  if (start !== null) blocks.push([start, HOURS]);
  return blocks;
}

export function TwoProcessModel() {
  const [bed, setBed] = useState(23);
  const [wake, setWake] = useState(7);
  const [chrono, setChrono] = useState("mid");
  const [light, setLight] = useState("normal");
  const [caff, setCaff] = useState("none");

  const phase = CHRONO[chrono].shift + LIGHT[light].shift;
  const pts = useMemo(() => simulate(bed % 24, wake, phase, CAFF[caff].at), [bed, wake, phase, caff]);

  const W = 640;
  const H = 260;
  const PAD = { l: 40, r: 12, t: 14, b: 30 };
  const x = (t: number) => PAD.l + (t / HOURS) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (v + 0.4) / 1.6) * (H - PAD.t - PAD.b);
  const line = (k: "s" | "c" | "a") => pts.map((p) => `${x(p.t).toFixed(1)},${y(p[k]).toFixed(1)}`).join(" ");

  const blocks = sleepBlocks(pts);
  const at = (h: number) => pts[Math.min(pts.length - 1, Math.round(h / STEP))];
  const morning = at(24 + wake + 0.25);
  const evening = at(bed + 23 <= HOURS ? bed + 23 : bed - 1);
  const fmtA = (v: number) => (v > 0.12 ? "alert" : v > -0.06 ? "so-so" : "groggy");

  return (
    <Frame
      title="Try it: sleep pressure and the body clock"
      caption="An illustrative model, not fitted to data. Orange is sleep pressure: it builds while you are awake and drains while you sleep. Blue is the body clock's wake-promoting signal, a roughly 24-hour wave set by light. Green, alertness, is drawn as the clock signal minus the pressure. The shifts used for screens (later by 1.5 hours) and camping (earlier by 2 hours) echo the studies in this lesson; the caffeine effect is a rough illustration of blocking the pressure signal."
    >
      <div className="flex flex-col gap-2">
        <Slider label="Bedtime" value={bed} min={20} max={27} step={0.25} onChange={setBed} format={(v) => clock(v)} />
        <Slider label="Wake time" value={wake} min={5} max={11} step={0.25} onChange={setWake} format={(v) => clock(v)} />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="w-24 text-muted">Chronotype</span>
        {Object.entries(CHRONO).map(([k, v]) => (
          <Pill key={k} active={chrono === k} onClick={() => setChrono(k)}>
            {v.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="w-24 text-muted">Light</span>
        {Object.entries(LIGHT).map(([k, v]) => (
          <Pill key={k} active={light === k} onClick={() => setLight(k)}>
            {v.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="w-24 text-muted">Caffeine</span>
        {Object.entries(CAFF).map(([k, v]) => (
          <Pill key={k} active={caff === k} onClick={() => setCaff(k)}>
            {v.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Two days of sleep pressure and body-clock signal. Sleeping from ${clock(bed)} to ${clock(wake)}. Shortly after waking on day 2 the model is ${fmtA(morning.a)}; an hour before bed it is ${fmtA(evening.a)}.`}
      >
        {blocks.map(([a, b], i) => (
          <rect key={i} x={x(a)} y={PAD.t} width={x(b) - x(a)} height={H - PAD.t - PAD.b} fill={C.grid} />
        ))}
        {[0, 6, 12, 18, 24, 30, 36, 42, 48].map((h) => (
          <text key={h} x={x(h)} y={H - 10} fontSize="11" fill={C.soft} textAnchor="middle">
            {h === 24 ? "day 2" : h === 48 ? "" : clock(h)}
          </text>
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} strokeDasharray="3 3" />
        <polyline points={line("c")} fill="none" stroke={C.a} strokeWidth="2.5" />
        <polyline points={line("s")} fill="none" stroke={C.b} strokeWidth="2.5" />
        <polyline points={line("a")} fill="none" stroke={C.good} strokeWidth="2" strokeDasharray="6 3" />
        <text x={PAD.l + 4} y={PAD.t + 12} fontSize="11" fill={C.soft}>
          shaded = asleep
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.b }} /> sleep pressure
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.a }} /> body clock signal
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.good }} /> alertness (model)
        </span>
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        Just after waking on day 2: <strong>{fmtA(morning.a)}</strong>. An hour before bed: <strong>{fmtA(evening.a)}</strong>
        <span className="text-muted"> (an evening that is still &quot;alert&quot; means falling asleep will be hard).</span>
      </p>
    </Frame>
  );
}
