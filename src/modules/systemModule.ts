import { Modules, OmniModule } from "../moduleLoader";
import { memory } from "../memoryEngine";

/**
 * System Module
 * Handles high-level system commands such as:
 * - summarize memory
 * - list capabilities
 * - list modules
 */

const systemModule: OmniModule = {
  name: "system",

  async execute(args: any) {
    // Summarize memory entries
    if (args.command === "memory") {
      const entries = memory.getAll();

      return {
        status: "ok",
        summary: {
          totalEntries: entries.length,
          preview: entries.slice(-10) // last 10 entries
        },
        timestamp: new Date().toISOString()
      };
    }

    // List modules / capabilities
    if (args.command === "modules") {
      return {
        status: "ok",
        modules: Modules.list(),
        timestamp: new Date().toISOString()
      };
    }

    return {
      status: "error",
      message: "Unknown system command",
      args
    };
  }
};

Modules.register(systemModule);

export default systemModule;
