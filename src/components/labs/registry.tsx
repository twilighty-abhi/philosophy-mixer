import type { ComponentType } from "react";
import { AnchoringLab } from "./anchoring";
import { ChangeBlindnessLab } from "./change-blindness";
import { DigitSpanLab } from "./digit-span";
import { FishLab } from "./fish";
import { MullerLyerLab } from "./muller-lyer";
import { PrisonersDilemmaLab } from "./prisoners-dilemma";
import { ReactionTimeLab } from "./reaction-time";
import { RetrievalLab } from "./retrieval";
import { StroopLab } from "./stroop";

/** Lab id (from src/lib/labs.ts) to the client component that runs it. */
export const LAB_COMPONENTS: Record<string, ComponentType> = {
  "retrieval-practice": RetrievalLab,
  "fish-for-significance": FishLab,
  "reaction-time": ReactionTimeLab,
  "digit-span": DigitSpanLab,
  "muller-lyer": MullerLyerLab,
  stroop: StroopLab,
  "change-blindness": ChangeBlindnessLab,
  anchoring: AnchoringLab,
  "prisoners-dilemma": PrisonersDilemmaLab,
};
