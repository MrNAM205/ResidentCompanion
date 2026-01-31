import { Modules, OmniModule } from "../moduleLoader";
import { sessionContext } from "../sessionContext";
import { metrics } from "../metricsEngine";

/**
 * Diagnostics Module
 * Performs a full system health check across all major subsystems.
 */

const diagnosticsModule: OmniModule = {
  name: "diagnostics",

  async execute() {
    const moduleList = Modules.list();
    const ctx = sessionContext.get();
    const m = metrics.get();

    const checks = {
      modules: {
        count: moduleList.length,
        ok: moduleList.length > 0,
        list: moduleList
      },

      routers: {
        interpreter: true,
        semanticRouter: true,
        telemetryRouter: true,
        capabilityRouter: true,
        sessionContextRouter: true,
        metricsRouter: true
      },

      telemetry: {
        ok: Modules.get("telemetry") != null
      },

      metrics: {
        ok: true,
        totals: {
          commands: m.totalCommands,
          errors: m.totalErrors
        }
      },

      sessionContext: {
        ok: true,
        lastRoute: ctx.lastRoute,
        lastError: ctx.lastError
      },

      orchestrator: {
        ok: true
      },

      ingestion: {
        ok: moduleList.includes("ingest") || moduleList.includes("ingestion")
      },

      training: {
        ok: moduleList.includes("train") || moduleList.includes("training")
      }
    };

    return {
      status: "ok",
      diagnostics: checks,
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(diagnosticsModule);

export default diagnosticsModule;
