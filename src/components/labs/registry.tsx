import type { ComponentType } from "react";
import { AnchoringLab } from "./anchoring";
import { ChangeBlindnessLab } from "./change-blindness";
import { DigitSpanLab } from "./digit-span";
import { FishLab } from "./fish";
import { LearningStylesLab } from "./learning-styles";
import { MullerLyerLab } from "./muller-lyer";
import { PreregistrationLab } from "./preregistration";
import { PrisonersDilemmaLab } from "./prisoners-dilemma";
import { ReactionTimeLab } from "./reaction-time";
import { RetrievalLab } from "./retrieval";
import { ReviewScheduleLab } from "./review-schedule";
import { StroopLab } from "./stroop";

/** Lab id (from src/lib/labs.ts) to the client component that runs it. */
export const LAB_COMPONENTS: Record<string, ComponentType> = {
  "retrieval-practice": RetrievalLab,
  "learning-styles-check": LearningStylesLab,
  "review-schedule-builder": ReviewScheduleLab,
  "fish-for-significance": FishLab,
  "preregistration-writer": PreregistrationLab,
  "reaction-time": ReactionTimeLab,
  "digit-span": DigitSpanLab,
  "muller-lyer": MullerLyerLab,
  stroop: StroopLab,
  "change-blindness": ChangeBlindnessLab,
  anchoring: AnchoringLab,
  "prisoners-dilemma": PrisonersDilemmaLab,
};
