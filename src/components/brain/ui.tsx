"use client";

import type { ReactNode } from "react";

export function Btn({
  onClick,
  children,
  primary,
  disabled,
  label,
}: {
  onClick: () => void;
  children: ReactNode;
  primary?: boolean;
  disabled?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`rounded-lg border px-3 py-1.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
        primary ? "border-foreground bg-foreground font-medium text-background hover:opacity-90" : "border-line hover:border-foreground/40"
      }`}
    >
      {children}
    </button>
  );
}

export function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-2 text-sm">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 accent-[#2f7ed8]" />
      <span>{children}</span>
    </label>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2 text-sm">
      <span className="w-40 text-muted">{label}</span>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`rounded-full border px-3 py-1 ${
            value === o.value ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Text halo so labels stay readable on top of coloured shapes, in light and dark mode. */
export const halo = { stroke: "var(--card)", strokeWidth: 3.5, paintOrder: "stroke" as const, strokeLinejoin: "round" as const };
