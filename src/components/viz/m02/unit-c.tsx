"use client";

import type { ComponentType } from "react";
import { SignalDetectionCalculator, SignalDetectionCriterion } from "./c-signal-detection";
import { VisualPathwayExplorer } from "./c-visual-pathway";
import { OrientationCell } from "./c-orientation-cell";
import { MullerLyerMeasure } from "./c-muller-lyer";
import { CueCombination } from "./c-cue-combination";
import { EarDelayLab, SoundExplorer } from "./c-hearing";
import { RubberHandLab } from "./c-rubber-hand";
import { GateControl } from "./c-gate-control";
import { SleepHypnogram } from "./c-hypnogram";
import { SleepMortalityRisk, VigilanceTask } from "./c-sleep-deprivation";
import { TwoProcessModel } from "./c-two-process";

// Visuals registered by unit c of module 2. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "sensation-sdt-criterion": SignalDetectionCriterion,
  "sensation-dprime-calculator": SignalDetectionCalculator,
  "vision-pathway-explorer": VisualPathwayExplorer,
  "vision-orientation-cell": OrientationCell,
  "perception-muller-lyer-measure": MullerLyerMeasure,
  "perception-cue-combination": CueCombination,
  "hearing-sound-explorer": SoundExplorer,
  "hearing-ear-delay-lab": EarDelayLab,
  "body-rubber-hand-lab": RubberHandLab,
  "pain-gate-control": GateControl,
  "sleep-hypnogram-night": SleepHypnogram,
  "sleep-vigilance-task": VigilanceTask,
  "sleep-mortality-risk": SleepMortalityRisk,
  "sleep-two-process-model": TwoProcessModel,
};
