"use client";

import type { ComponentType } from "react";
import { NeuronPartsExplorer } from "./a-neuron-parts";
import { NeuronCountGrid } from "./a-neuron-count";
import { SpikeRefractoryLab } from "./a-spike-refractory";
import { MyelinSpeedLab } from "./a-myelin-speed";
import { RateCodingRaster } from "./a-rate-coding";
import { PspSummation } from "./a-psp-summation";

// Visuals registered by unit a of module 2. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "neuron-parts-explorer": NeuronPartsExplorer,
  "neuron-count-grid": NeuronCountGrid,
  "spike-refractory-lab": SpikeRefractoryLab,
  "myelin-speed-lab": MyelinSpeedLab,
  "rate-coding-raster": RateCodingRaster,
  "psp-summation-game": PspSummation,
};
