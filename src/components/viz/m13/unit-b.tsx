"use client";

import type { ComponentType } from "react";
import { BehaviourChangeEvidence } from "./b-behaviour-change-evidence";
import { BiopsychosocialDiagram } from "./b-biopsychosocial";
import { DisparityCausesDiagram } from "./b-disparity-causes";
import { HealthRiskRatios } from "./b-health-risk-ratios";
import { IntentionBehaviourGap } from "./b-intention-gap";
import { MinorityStressCorrelations } from "./b-minority-stress-correlations";
import { SexDifferenceOverlap } from "./b-sex-difference-overlap";
import { VariabilityTailsModel } from "./b-variability-tails";

// Visuals registered by unit b of module 13. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "sex-difference-overlap": SexDifferenceOverlap,
  "variability-tails-model": VariabilityTailsModel,
  "minority-stress-correlations": MinorityStressCorrelations,
  "orientation-disparity-causes": DisparityCausesDiagram,
  "biopsychosocial-diagram": BiopsychosocialDiagram,
  "social-health-risk-ratios": HealthRiskRatios,
  "intention-behaviour-gap": IntentionBehaviourGap,
  "behaviour-change-evidence": BehaviourChangeEvidence,
};
