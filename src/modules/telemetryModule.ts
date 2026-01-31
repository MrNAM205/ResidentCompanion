import { Modules, OmniModule } from "../moduleLoader";
import { metrics } from "../metricsEngine";
import { sessionContext } from "../sessionContext";
import { capabilityMap } from "../capabilityMap";

/**
 * Telemetry Module v2
 * Executes system-introspection commands:
 * - metrics
 * - session context
 * - capability map
 * - system status
 */

const telemetryModule: OmniModule = {
  name: "telemetry",

  async execute(args) {
    const type = args?.type || "status";

    switch (type) {
      case "metrics":
        return {
          status: "ok",
          type: "metrics",
          data: metrics.get(),
          timestamp: new Date().toISOString()
        };

      case "session":
        return {
          status: "ok",
          type: "session-context",
          data: sessionContext.get(),
          timestamp: new Date().toISOString()
        };

      case "capabilities":
        return {
          status: "ok",
          type: "capability-map",
          data: capabilityMap,
          timestamp: new Date().toISOString()
        };

      case "status":
      default:
        return {
          status: "ok",
          type: "system-status",
          data: {
            metrics: metrics.get(),
            session: sessionContext.get(),
            capabilities: capabilityMap
          },
          timestamp: new Date().toISOString()
        };
    }
  }
};

Modules.register(telemetryModule);

export default telemetryModule;
