import { Modules, OmniModule } from "../moduleLoader";

/**
 * Apex Error Module
 * Provides a unified error reporting structure for all subsystems.
 * Any module or pipeline can return or throw an error, and this module
 * wraps it into a consistent cockpit-friendly format.
 */

const errorModule: OmniModule = {
  name: "error",

  async execute(args: any) {
    const { source, message, details } = args;

    return {
      status: "error",
      source: source || "unknown",
      message: message || "An unknown error occurred",
      details: details || null,
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(errorModule);

export default errorModule;