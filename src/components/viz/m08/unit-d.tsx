"use client";

import type { ComponentType } from "react";
import { ConfessionExonerationDots } from "./d-confession-exonerations";
import { ConfessionPressureSteps } from "./d-confession-steps";
import { InfluenceEthicsChecklist } from "./d-ethics-checklist";
import { ForewarningFlow } from "./d-forewarning-flow";
import { InoculationDecay } from "./d-inoculation-decay";
import { InoculationDiscernment } from "./d-inoculation-discernment";
import { LateralReadingExercise } from "./d-lateral-reading";
import { LieJudgeGame } from "./d-lie-judge";
import { PolygraphBaseRate } from "./d-polygraph-base-rate";
import { ResistanceStrategySorter } from "./d-resistance-sorter";

// Visuals registered by unit d of module 8. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "confession-pressure-steps": ConfessionPressureSteps,
  "confession-dna-exonerations": ConfessionExonerationDots,
  "lie-detection-judge-game": LieJudgeGame,
  "polygraph-base-rate": PolygraphBaseRate,
  "resistance-strategy-sorter": ResistanceStrategySorter,
  "resistance-forewarning-flow": ForewarningFlow,
  "inoculation-decay-testing": InoculationDecay,
  "inoculation-discernment-vs-bias": InoculationDiscernment,
  "media-lateral-reading-exercise": LateralReadingExercise,
  "influence-ethics-checklist": InfluenceEthicsChecklist,
};
