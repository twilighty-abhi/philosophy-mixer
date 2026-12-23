"use client";

import type { ComponentType } from "react";
import { BrainExplorer } from "../../brain/brain-explorer";
import { NeuronActionPotential } from "../../brain/neuron-action-potential";
import { SynapseTransmission } from "../../brain/synapse-transmission";

// Visuals registered by unit brain of module 2. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "neuron-action-potential": NeuronActionPotential,
  "synapse-transmission": SynapseTransmission,
  "brain-explorer": BrainExplorer,
};
