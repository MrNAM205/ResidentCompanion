import { Modules, OmniModule } from "../moduleLoader";
import { memory } from "../memoryEngine";
import { metrics } from "../metricsEngine";
import { sessionContext } from "../sessionContext";

/**
 * Memory-Summary Module v2
 * Reads all memory entries and returns a structured summary.
 */

const memorySummaryModule: OmniModule = {
  name: "memory-summary",

  async execute() {
    const entries = memory.getAll();

    // Metrics
    metrics.incrementModule("memory-summary");

    // Session context
    sessionContext.update({
      lastRoute: "memory-summary",
      lastModule: "memory-summary",
      lastError: null
    });

    return {
      status: "ok",
      type: "memory-summary",
      count: entries.length,
      entries,
      lastUpdate: memory.getLastUpdate(),
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(memorySummaryModule);

export default memorySummaryModule;