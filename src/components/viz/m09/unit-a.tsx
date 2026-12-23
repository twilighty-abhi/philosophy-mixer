"use client";

import type { ComponentType } from "react";
import { DisorderThreshold } from "./a-disorder-threshold";
import { KappaAgreement } from "./a-kappa-agreement";
import { CategoriesDimensions } from "./a-categories-dimensions";
import { DiathesisStress } from "./a-diathesis-stress";
import { AnxietyCycle } from "./a-anxiety-cycle";
import { ExposureMemories } from "./a-exposure-memories";
import { OcdPrevalence } from "./a-ocd-prevalence";
import { OcdAppraisalLoop } from "./a-ocd-appraisal-loop";
import { DepressionSymptoms } from "./a-depression-symptoms";

// Visuals registered by unit a of module 9. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "mental-disorder-threshold": DisorderThreshold,
  "diagnosis-kappa-agreement": KappaAgreement,
  "psychopathology-categories-dimensions": CategoriesDimensions,
  "diathesis-stress-zone": DiathesisStress,
  "anxiety-avoidance-cycle": AnxietyCycle,
  "exposure-two-memories": ExposureMemories,
  "ocd-intrusions-prevalence": OcdPrevalence,
  "ocd-appraisal-loop": OcdAppraisalLoop,
  "depression-nine-symptoms": DepressionSymptoms,
};
