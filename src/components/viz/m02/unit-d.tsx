"use client";

import type { ComponentType } from "react";
import { StressHpaCascade } from "./d-hpa-cascade";
import { StressRiskTranslator } from "./d-relative-risk";
import { EvopsychWasonTask } from "./d-wason-task";
import { EvopsychGroupOverlap } from "./d-group-overlap";
import { TwinHeritabilityCalculator } from "./d-twin-heritability";
import { PolygenicScoreSimulator } from "./d-polygenic-score";
import { GeneSeedsSoil } from "./d-seeds-soil";
import { GeneEnvironmentInteraction } from "./d-gxe-chart";

// Visuals registered by unit d of module 2. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "stress-hpa-cascade": StressHpaCascade,
  "stress-job-strain-risk": StressRiskTranslator,
  "evopsych-wason-task": EvopsychWasonTask,
  "evopsych-group-overlap": EvopsychGroupOverlap,
  "twin-heritability-calculator": TwinHeritabilityCalculator,
  "polygenic-score-simulator": PolygenicScoreSimulator,
  "genetics-seeds-and-soil": GeneSeedsSoil,
  "genetics-gxe-interaction": GeneEnvironmentInteraction,
};
