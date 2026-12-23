import type { ComponentType, CSSProperties, ReactNode } from "react";

/** Every illustration is a plain component that returns one <svg>. No hooks, no state. */
export type Art = ComponentType<{ className?: string }>;

/**
 * Colour variables for illustrations, derived from one hue so each module has its
 * own palette and the art follows the light or dark theme automatically.
 *
 *   --art-a      main accent (the hue)  --art-wash   pale background tint
 *   --art-b      warm second accent     --art-soft   mid tint for large shapes
 *   --art-c      cool third accent      --art-paper  card surface
 *   --art-ink    outlines and details   --art-line   faint rules and grids
 */
export function artVars(hue: number): CSSProperties {
  const h = ((hue % 360) + 360) % 360;
  // The second accent is always warm and the third always cool, chosen so neither
  // sits too close to the module's own hue (which would turn muddy).
  const warm = h < 60 || h > 330 ? 92 : h <= 120 ? 30 : 78;
  const cool = h >= 190 && h <= 290 ? 168 : 238;
  return {
    "--art-a": `oklch(0.64 0.15 ${h})`,
    "--art-b": `oklch(0.8 0.14 ${warm})`,
    "--art-c": `oklch(0.58 0.11 ${cool})`,
    "--art-wash": "color-mix(in oklab, var(--art-a) 11%, var(--card))",
    "--art-soft": "color-mix(in oklab, var(--art-a) 30%, var(--card))",
    "--art-paper": "var(--card)",
    "--art-ink": "var(--foreground)",
    "--art-line": "color-mix(in oklab, var(--foreground) 20%, transparent)",
  } as CSSProperties;
}

/** Wraps illustrations so the colour variables are defined for everything inside. */
export function ArtScope({ hue, className, children }: { hue: number; className?: string; children: ReactNode }) {
  return (
    <div style={artVars(hue)} className={className}>
      {children}
    </div>
  );
}

/** Shared attributes for the three illustration sizes. Spread onto the <svg>. */
export const BANNER = { viewBox: "0 0 800 280", role: "presentation", "aria-hidden": true, focusable: false } as const;
export const COVER = { viewBox: "0 0 400 240", role: "presentation", "aria-hidden": true, focusable: false } as const;
export const SPOT = { viewBox: "0 0 96 96", role: "presentation", "aria-hidden": true, focusable: false } as const;

/** Standard outline style. Spread onto shapes that should have the ink outline. */
export const INK = {
  stroke: "var(--art-ink)",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
