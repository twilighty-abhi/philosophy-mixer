"use client";

import type { ComponentType } from "react";
import { PsychosisSymptomSort } from "./c-symptom-sort";
import { PsychosisRiskOdds } from "./c-psychosis-risk-odds";
import { PersonalityCriteriaOverlap } from "./c-criteria-overlap";
import { BpdOutcomeRanges } from "./c-bpd-outcomes";
import { DarkTriadOverlap } from "./c-dark-triad-overlap";
import { TreatmentEffectCurves } from "./c-treatment-effect-curves";
import { CbtMedicationCombined } from "./c-cbt-medication-combined";
import { ThoughtStances } from "./c-thought-stances";
import { PlaceboTrialDesigns } from "./c-placebo-trial-designs";
import { RegressionToMean } from "./c-regression-to-mean";
import { IncomeWellbeingCurves } from "./c-income-wellbeing";

// Visuals registered by unit c of module 9. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "psychosis-symptom-sort": PsychosisSymptomSort,
  "psychosis-risk-odds": PsychosisRiskOdds,
  "personality-criteria-overlap": PersonalityCriteriaOverlap,
  "bpd-outcome-ranges": BpdOutcomeRanges,
  "dark-triad-overlap": DarkTriadOverlap,
  "treatment-effect-curves": TreatmentEffectCurves,
  "cbt-medication-combined": CbtMedicationCombined,
  "third-wave-thought-stances": ThoughtStances,
  "placebo-trial-designs": PlaceboTrialDesigns,
  "placebo-regression-to-mean": RegressionToMean,
  "income-wellbeing-curves": IncomeWellbeingCurves,
};
