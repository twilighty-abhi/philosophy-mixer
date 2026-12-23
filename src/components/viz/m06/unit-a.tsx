"use client";

import type { ComponentType } from "react";
import { InfantHabituation } from "./a-habituation";
import { VoeRotatingScreen } from "./a-voe-screen";
import { PiagetStagesRevisited } from "./a-piaget-stages";
import { FalseBeliefMaxi } from "./a-false-belief";
import { InfantTomRecord } from "./a-tom-record";
import { StrangeSituationClassifier } from "./a-strange-situation";
import { AttachmentWithinBetween } from "./a-attachment-variation";
import { AttachmentEffectSizes, AttachmentStabilityScatter } from "./a-attachment-effects";
import { EraOutcomes, SensitiveVsCritical } from "./a-era-outcomes";
import { KohlbergDilemma } from "./a-kohlberg";
import { MoralDumbfounding, MoralOrientationOverlap } from "./a-moral-intuition";
import { HelperHindererRecord, InfantStudySimulator } from "./a-helper-hinderer";

// Visuals registered by unit a of module 6. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "infant-habituation-sim": InfantHabituation,
  "voe-rotating-screen": VoeRotatingScreen,
  "piaget-stages-revisited": PiagetStagesRevisited,
  "false-belief-maxi-task": FalseBeliefMaxi,
  "infant-false-belief-record": InfantTomRecord,
  "strange-situation-classifier": StrangeSituationClassifier,
  "attachment-within-between-countries": AttachmentWithinBetween,
  "attachment-effect-sizes": AttachmentEffectSizes,
  "attachment-stability-scatter": AttachmentStabilityScatter,
  "era-adoptees-outcomes": EraOutcomes,
  "sensitive-vs-critical-period": SensitiveVsCritical,
  "kohlberg-heinz-dilemma": KohlbergDilemma,
  "moral-dumbfounding-probe": MoralDumbfounding,
  "moral-orientation-overlap": MoralOrientationOverlap,
  "helper-hinderer-record": HelperHindererRecord,
  "infant-study-file-drawer": InfantStudySimulator,
};
