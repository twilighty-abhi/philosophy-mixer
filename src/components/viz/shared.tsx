"use client";

import type { ReactNode } from "react";

export const C = {
  a: "#2f7ed8", // primary series
  b: "#e07b39", // comparison series
  good: "#059669",
  bad: "#c2410c",
  grid: "color-mix(in oklab, currentColor 14%, transparent)",
  soft: "color-mix(in oklab, currentColor 55%, transparent)",
};

export function Frame({ title, caption, children }: { title: string; caption?: ReactNode; children: ReactNode }) {
  return (
    <figure className="rounded-xl border border-line bg-card p-5">
      <figcaption className="font-semibold">{title}</figcaption>
      <div className="mt-3">{children}</div>
      {caption && <p className="mt-3 text-sm text-muted">{caption}</p>}
    </figure>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  return (
    <label className="flex flex-wrap items-center gap-3 text-sm">
      <span className="w-40 text-muted">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="min-w-40 flex-1 accent-[#2f7ed8]"
      />
      <span className="w-16 text-right font-mono tabular-nums">{format ? format(value) : value}</span>
    </label>
  );
}

export function Pill({ active, onClick, children }: { active?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1 text-sm ${active ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
    >
      {children}
    </button>
  );
}

/** Small seeded generator so simulations are repeatable for a given seed. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Standard normal draw (Box-Muller). */
export function gauss(rand: () => number) {
  let u = 0;
  while (u === 0) u = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
}

/** Standard normal cumulative distribution (Abramowitz and Stegun 7.1.26, error under 1.5e-7). */
export function phi(x: number) {
  const t = 1 / (1 + 0.3275911 * Math.abs(x) / Math.SQRT2);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(x * x) / 2);
  return x >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
}

export const pct = (v: number, digits = 0) => `${(v * 100).toFixed(digits)}%`;
