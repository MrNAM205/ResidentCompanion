import { app } from "electron";
import { startScheduler, stopScheduler } from "./autonomy/scheduler";

// Import modules for side-effects (self-registration)
import "./modules/telemetryModule";
import "./modules/helpModule";
import "./modules/memoryUpdateModule";
import "./modules/memorySummaryModule";
import "./modules/ingestModule";
import "./modules/trainModule";
import "./modules/fallbackModule";
import "./modules/autonomyModule";


/**
 * Startup Integrator
 * Imports all modules for registration and wires the scheduler into the Electron lifecycle.
 */

export function initializeStartup() {
  app.whenReady().then(() => {
    startScheduler();
    console.log("[Startup] Scheduler started");
  });

  app.on("before-quit", () => {
    stopScheduler();
    console.log("[Startup] Scheduler stopped");
  });
}
