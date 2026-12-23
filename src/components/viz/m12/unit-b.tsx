"use client";

import type { ComponentType } from "react";
import { CalibrationQuiz } from "./b-calibration-quiz";
import { ModelBuilder } from "./b-model-builder";
import { PredictionLedger } from "./b-prediction-ledger";
import { ReasonTrap } from "./b-reason-trap";
import { SelfOtherGrid } from "./b-self-other-grid";
import { TinbergenSorter } from "./b-tinbergen-sorter";

// Visuals registered by unit b of module 12. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "capstone-model-builder": ModelBuilder,
  "capstone-tinbergen-sorter": TinbergenSorter,
  "capstone-reason-trap": ReasonTrap,
  "capstone-self-other-grid": SelfOtherGrid,
  "capstone-calibration-quiz": CalibrationQuiz,
  "capstone-prediction-ledger": PredictionLedger,
};
