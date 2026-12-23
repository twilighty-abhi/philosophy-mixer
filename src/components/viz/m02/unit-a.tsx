"use client";

import type { ComponentType } from "react";
import { NeuronPartsExplorer } from "./a-neuron-parts";
import { NeuronCountGrid } from "./a-neuron-count";
import { SpikeRefractoryLab } from "./a-spike-refractory";
import { MyelinSpeedLab } from "./a-myelin-speed";
import { RateCodingRaster } from "./a-rate-coding";
import { PspSummation } from "./a-psp-summation";
import { TransmitterExplorer } from "./a-transmitter-explorer";
import { ReceptorTypes } from "./a-receptor-types";
import { RewardPredictionError } from "./a-reward-prediction";
import { CortexFolding } from "./a-cortex-folding";
import { BrainDivisionSorter } from "./a-brain-divisions";
import { LesionDetective } from "./a-lesion-detective";
import { HomunculusMorph } from "./a-homunculus";
import { SplitBrainDemo } from "./a-split-brain";

// Visuals registered by unit a of module 2. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "neuron-parts-explorer": NeuronPartsExplorer,
  "neuron-count-grid": NeuronCountGrid,
  "spike-refractory-lab": SpikeRefractoryLab,
  "myelin-speed-lab": MyelinSpeedLab,
  "rate-coding-raster": RateCodingRaster,
  "psp-summation-game": PspSummation,
  "neurotransmitter-explorer": TransmitterExplorer,
  "receptor-types-demo": ReceptorTypes,
  "reward-prediction-error": RewardPredictionError,
  "cortex-folding": CortexFolding,
  "brain-division-sorter": BrainDivisionSorter,
  "lesion-detective": LesionDetective,
  "homunculus-morph": HomunculusMorph,
  "split-brain-demo": SplitBrainDemo,
};
