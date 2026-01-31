import { Modules, OmniModule } from "../moduleLoader";
import { capabilityMap } from "../capabilityMap";

/**
 * Help Module v2
 * Provides a structured overview of available commands and system capabilities.
 */

const helpModule: OmniModule = {
  name: "help",

  async execute() {
    return {
      status: "ok",
      type: "help",
      message: "OmniVeroBrix Sovereign Cockpit — Command Reference",
      commands: {
        explicit: [
          "/help",
          "/ingest <path>",
          "/train <dataset>",
          "/memory add <text>",
          "/memory summary"
        ],
        naturalLanguage: [
          "help",
          "summarize memory",
          "remember this...",
          "ingest this file",
          "train on this dataset",
          "show metrics",
          "show session context",
          "show capabilities",
          "system status"
        ]
      },
      modules: Object.keys(capabilityMap.modules),
      capabilities: capabilityMap,
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(helpModule);

export default helpModule;