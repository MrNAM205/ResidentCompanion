import { Modules, OmniModule } from "../moduleLoader";
import { getCapabilityMap } from "../capabilityMap";

/**
 * Capability Module
 * Exposes the full Apex Capability Map through a module interface.
 */

const capabilityModule: OmniModule = {
  name: "capabilities",

  async execute() {
    const map = getCapabilityMap();

    return {
      status: "ok",
      capabilities: map,
      moduleCount: Modules.list().length,
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(capabilityModule);

export default capabilityModule;
