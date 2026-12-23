"use client";

import type { ComponentType } from "react";
import { NetworkSwitch } from "./b-network-switch";
import { CorrelationTrap } from "./b-correlation-trap";
import { LtpSynapse } from "./b-ltp-synapse";
import { TaxiDesigns } from "./b-taxi-designs";
import { CriticalPeriod } from "./b-critical-period";
import { CaveatSorter } from "./b-caveat-sorter";
import { DoubleDissociation } from "./b-double-dissociation";
import { MethodsMap } from "./b-methods-map";
import { ErpAveraging } from "./b-erp-averaging";
import { EegBands } from "./b-eeg-bands";
import { FalsePositiveMap } from "./b-false-positive-map";
import { BoldDelay } from "./b-bold-delay";

// Visuals registered by unit b of module 2. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "brain-networks-rest-task": NetworkSwitch,
  "brain-networks-correlation-trap": CorrelationTrap,
  "plasticity-ltp-synapse": LtpSynapse,
  "plasticity-taxi-designs": TaxiDesigns,
  "critical-period-window": CriticalPeriod,
  "neurogenesis-caveat-sorter": CaveatSorter,
  "lesion-double-dissociation": DoubleDissociation,
  "brain-methods-map": MethodsMap,
  "eeg-erp-averaging": ErpAveraging,
  "eeg-band-explorer": EegBands,
  "fmri-false-positive-map": FalsePositiveMap,
  "fmri-bold-delay": BoldDelay,
};
