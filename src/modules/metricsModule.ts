import { Modules, OmniModule } from "../moduleLoader";
import { metrics } from "../metricsEngine";

/**
 * Metrics Module
 * Exposes system-wide quantitative metrics.
 */

const metricsModule: OmniModule = {
  name: "metrics",

  async execute() {
    const data = metrics.get();

    return {
      status: "ok",
      metrics: data,
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(metricsModule);

export default metricsModule;
