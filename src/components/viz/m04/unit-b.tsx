"use client";

import type { ComponentType } from "react";
import { BayesIconArray } from "./b-bayes-icon-array";
import { CueCombination } from "./b-cue-combination";
import { PredictionErrorUpdater } from "./b-prediction-error";
import { BayesJustSoFitter } from "./b-just-so-fitter";
import { FrequencyFormatQuiz } from "./b-frequency-format";
import { RiskFormats } from "./b-risk-formats";
import { RiskBenefitRater } from "./b-risk-benefit-rater";
import { CoinStreakGenerator } from "./b-coin-streaks";
import { StreakSelectionBias } from "./b-streak-bias";
import { NudgeEffectEstimates } from "./b-nudge-estimates";
import { PublicationFunnel } from "./b-publication-funnel";
import { IndependentJudgments } from "./b-independent-judgments";
import { BrierExplorer, CalibrationGame } from "./b-forecast-calibration";

// Visuals registered by unit b of module 4. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "bayes-icon-array": BayesIconArray,
  "bayes-cue-combination": CueCombination,
  "predictive-error-updater": PredictionErrorUpdater,
  "bayes-just-so-fitter": BayesJustSoFitter,
  "natfreq-mammography-formats": FrequencyFormatQuiz,
  "risk-relative-vs-absolute": RiskFormats,
  "risk-benefit-rater": RiskBenefitRater,
  "coin-streak-generator": CoinStreakGenerator,
  "hot-hand-streak-bias": StreakSelectionBias,
  "nudge-effect-estimates": NudgeEffectEstimates,
  "publication-bias-funnel": PublicationFunnel,
  "hygiene-independent-judgments": IndependentJudgments,
  "forecast-brier-explorer": BrierExplorer,
  "forecast-calibration-game": CalibrationGame,
};
