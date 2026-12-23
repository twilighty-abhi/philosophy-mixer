// Shared, browser-safe constants for the handbook (no Node imports here).

export const KINDS = [
  "effect",
  "bias",
  "heuristic",
  "fallacy",
  "model",
  "theory",
  "law",
  "paradox",
  "thought-experiment",
  "technique",
  "principle",
] as const;

export type Kind = (typeof KINDS)[number];

export const KIND_LABEL: Record<Kind, string> = {
  effect: "Effect",
  bias: "Bias",
  heuristic: "Heuristic",
  fallacy: "Fallacy",
  model: "Model",
  theory: "Theory",
  law: "Law",
  paradox: "Paradox",
  "thought-experiment": "Thought experiment",
  technique: "Technique",
  principle: "Principle",
};

export const STATUSES = ["replicated", "mixed", "disputed", "failed", "not-tested"] as const;
export type EvidenceStatus = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<EvidenceStatus, string> = {
  replicated: "Replicated",
  mixed: "Mixed",
  disputed: "Disputed",
  failed: "Failed",
  "not-tested": "Not tested",
};

/** Colours match StatusBadge in components/findings.tsx. */
export const STATUS_BAR: Record<EvidenceStatus, string> = {
  replicated: "bg-emerald-600",
  mixed: "bg-amber-500",
  disputed: "bg-orange-600",
  failed: "bg-red-700",
  "not-tested": "bg-neutral-400 dark:bg-neutral-600",
};

export type HandbookCategory = { id: string; name: string; description: string; hue: number };

/** The small row the client explorer needs for every entry. */
export type HandbookRow = {
  id: string;
  name: string;
  aka: string[];
  kind: Kind;
  category: string;
  oneLine: string;
  status: EvidenceStatus;
};

export function letterOf(name: string): string {
  const c = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/^["'(]+/, "")
    .charAt(0)
    .toUpperCase();
  return c >= "A" && c <= "Z" ? c : "#";
}

export function categoryColour(hue: number, strength: "solid" | "soft" | "text" = "solid") {
  if (strength === "soft") return `oklch(0.62 0.12 ${hue} / 0.14)`;
  if (strength === "text") return `oklch(0.55 0.13 ${hue})`;
  return `oklch(0.62 0.13 ${hue})`;
}
