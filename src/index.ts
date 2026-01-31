/**
 * OmniVeroBrix Sovereign Cockpit — Public Export Surface
 * This file exposes the apex() entry point and any other public APIs.
 */

export { apex } from "./apex";
export { orchestrator } from "./orchestrator";

// Optional: expose modules for debugging or UI panels
export * as Modules from "./moduleLoader";

// Optional: expose telemetry for cockpit dashboards
export { metrics } from "./metricsEngine";
export { sessionContext } from "./sessionContext";
export { capabilityMap } from "./capabilityMap";
