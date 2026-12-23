"use client";

import type { ComponentType } from "react";
import { PsychosisSymptomSort } from "./c-symptom-sort";

// Visuals registered by unit c of module 9. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "psychosis-symptom-sort": PsychosisSymptomSort,
};
