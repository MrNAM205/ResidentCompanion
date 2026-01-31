import { Modules, OmniModule } from "../moduleLoader";
import { autonomy } from "../autonomyEngine";
import { memory } from "../memoryEngine";
import { PersonaKernel } from "../personaKernel";

/**
 * Apex Status Module
 * Provides a structured system-level status report.
 */

const apexStatusModule: OmniModule = {
  name: "apex-status",

  async execute() {
    return {
      system: "Resident Companion — Apex Layer",
      persona: PersonaKernel.name,
      mode: autonomy.getMode(),
      modules: Modules.list(),
      memoryEntries: memory.getAll().length,
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(apexStatusModule);

export default apexStatusModule;
