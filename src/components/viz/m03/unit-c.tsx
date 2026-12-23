"use client";

import type { ComponentType } from "react";
import { CohortRecognition } from "./c-cohort";
import { CorrelationScatter } from "./c-correlation";
import { CriticalPeriodShapes } from "./c-critical-period";
import { FlynnCurve } from "./c-flynn";
import { GardenPathReader } from "./c-garden-path";
import { HeritabilitySim } from "./c-heritability";
import { IqCurve } from "./c-iq-curve";
import { NumberMemory } from "./c-number-memory";
import { PracticeVariance } from "./c-practice-variance";
import { PrototypeExemplar } from "./c-prototype-exemplar";
import { StatisticalSegmentation } from "./c-segmentation";
import { WarmthRatings } from "./c-warmth";
import { WasonSelection } from "./c-wason";

// Visuals registered by unit c of module 3. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "language-garden-path-reader": GardenPathReader,
  "language-cohort-recognition": CohortRecognition,
  "language-statistical-segmentation": StatisticalSegmentation,
  "language-critical-period-shapes": CriticalPeriodShapes,
  "language-number-memory": NumberMemory,
  "concepts-prototype-exemplar": PrototypeExemplar,
  "reasoning-wason-selection": WasonSelection,
  "insight-warmth-ratings": WarmthRatings,
  "expertise-practice-variance": PracticeVariance,
  "intelligence-iq-curve": IqCurve,
  "intelligence-correlation-scatter": CorrelationScatter,
  "intelligence-flynn-curve": FlynnCurve,
  "intelligence-heritability-sim": HeritabilitySim,
};
