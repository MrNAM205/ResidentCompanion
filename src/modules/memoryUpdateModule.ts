import { Modules, OmniModule } from "../moduleLoader";
import { memory } from "../memoryEngine";
import { metrics } from "../metricsEngine";
import { sessionContext } from "../sessionContext";

/**
 * Memory-Update Module v2
 * Adds new entries to the memory engine.
 */

const memoryUpdateModule: OmniModule = {
  name: "memory-update",

  async execute(args) {
    const text = args?.text || "";

    if (!text || text.trim().length === 0) {
      return {
        status: "error",
        message: "No memory text provided.",
        timestamp: new Date().toISOString()
      };
    }

    // Write to memory
    memory.add(text);

    // Metrics
    metrics.incrementModule("memory-update");

    // Session context
    sessionContext.update({
      lastRoute: "memory-update",
      lastModule: "memory-update",
      lastError: null
    });

    return {
      status: "ok",
      type: "memory-update",
      message: "Memory updated.",
      stored: text.trim(),
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(memoryUpdateModule);

export default memoryUpdateModule;