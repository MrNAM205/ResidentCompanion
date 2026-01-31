import { orchestrate } from "./orchestrator";
import { PersonaKernel } from "./personaKernel";
import { autonomy } from "./autonomyEngine";
import { memory } from "./memoryEngine";
import { interpretApexCommand } from "./apexInterpreter";
import { routeApexCommand } from "./apexCommandRouter";
import { Modules } from "./moduleLoader";
import { routeTelemetryQuery } from "./apexTelemetryRouter";
import { sessionContext } from "./sessionContext";
import { metrics } from "./metricsEngine";

// Telemetry helper
async function logTelemetry(entry: {
  type: "event" | "error";
  source: string;
  message: string;
  details?: any;
}) {
  const telemetry = Modules.get("telemetry");
  if (!telemetry) return;

  await telemetry.execute({
    action: "record",
    entryType: entry.type,
    source: entry.source,
    message: entry.message,
    details: entry.details || null
  });
}

/**
 * Apex Loop
 * Highest-level intelligence wrapper around the orchestrator.
 * Now hardened with unified error handling via the error module.
 */

export interface ApexResult {
  persona: string;
  mode: string;
  route: string;
  output: any;
  context: any;
}

export async function apex(input: string): Promise<ApexResult> {
  const context = {
    persona: PersonaKernel.name,
    mode: autonomy.getMode(),
    memoryCount: memory.getAll().length
  };

  metrics.incrementCommand();

  sessionContext.update({
    lastInput: input
  });

  try {
    // 1. System-level commands (mode, status, diagnostics)
    const command = interpretApexCommand(input);

    if (command) {
      await logTelemetry({
        type: "event",
        source: "apex-interpreter",
        message: `Interpreter command: ${JSON.stringify(command)}`
      });
      if (command.module) {
        const mod = Modules.get(command.module);

        if (!mod) {
          return await formatError("apex-interpreter", `Module '${command.module}' not found`, context);
        }

        try {
          const output = await mod.execute({});
          sessionContext.update({
            lastRoute: command.module || "apex-command",
            lastModule: command.module || null,
            lastError: null
          });
          metrics.incrementRoute("apex-command");
          if (command.module) metrics.incrementModule(command.module);
          return {
            persona: PersonaKernel.name,
            mode: autonomy.getMode(),
            route: command.module,
            output,
            context
          };
        } catch (err: any) {
          await logTelemetry({
            type: "error",
            source: command.module,
            message: err.message,
            details: err
          });
          metrics.incrementError();
          metrics.incrementRoute("apex-command");
          if (command.module) metrics.incrementModule(command.module);
          sessionContext.update({
            lastRoute: command.module || "apex-command",
            lastModule: command.module || null,
            lastError: err.message
          });
          return await formatError(command.module, err.message, context, err);
        }
      }

      return {
        persona: PersonaKernel.name,
        mode: autonomy.getMode(),
        route: "apex-command",
        output: command,
        context
      };
    }

    // 2. Semantic commands (ingest, train, help, memory, etc.)
    const routed = routeApexCommand(input);

    if (routed) {
      await logTelemetry({
        type: "event",
        source: "apex-router",
        message: `Semantic route: ${routed.route}`,
        details: routed.args
      });
      const mod = Modules.get(routed.route);

      if (!mod) {
        return await formatError("apex-router", `Module '${routed.route}' not found`, context);
      }

      try {
        const output = await mod.execute(routed.args);
        sessionContext.update({
          lastRoute: routed.route,
          lastModule: routed.route,
          lastError: null
        });
        if (routed.route === "memory-summary") {
          metrics.incrementRoute("memory-summary");
          metrics.incrementModule("memory-summary");
        }
        metrics.incrementRoute(routed.route);
        metrics.incrementModule(routed.route);
        return {
          persona: PersonaKernel.name,
          mode: autonomy.getMode(),
          route: routed.route,
          output,
          context
        };
      } catch (err: any) {
        await logTelemetry({
          type: "error",
          source: routed.route,
          message: err.message,
          details: err
        });
        if (routed.route === "memory-summary") {
          metrics.incrementError();
          metrics.incrementRoute("memory-summary");
          metrics.incrementModule("memory-summary");
        }
        metrics.incrementError();
        metrics.incrementRoute(routed.route);
        metrics.incrementModule(routed.route);
        sessionContext.update({
          lastRoute: routed.route,
          lastModule: routed.route,
          lastError: err.message
        });
        return await formatError(routed.route, err.message, context, err);
      }
    }

    // 2.5 Telemetry Query Routing
    const telemetryQuery = routeTelemetryQuery(input);

    if (telemetryQuery) {
      const telemetryModule = Modules.get("telemetry");

      if (!telemetryModule) {
        return await formatError(
          "telemetry-router",
          "Telemetry module not found",
          context
        );
      }

      try {
        const output = await telemetryModule.execute({
          action: telemetryQuery.action,
          ...telemetryQuery.args
        });

        sessionContext.update({
          lastRoute: "telemetry",
          lastModule: "telemetry",
          lastError: null
        });

        metrics.incrementRoute("telemetry");
        metrics.incrementModule("telemetry");

        return {
          persona: PersonaKernel.name,
          mode: autonomy.getMode(),
          route: "telemetry",
          output,
          context
        };
      } catch (err: any) {
        await logTelemetry({
          type: "error",
          source: "telemetry",
          message: err.message,
          details: err
        });

        metrics.incrementError();
        metrics.incrementRoute("telemetry");
        metrics.incrementModule("telemetry");

        sessionContext.update({
          lastRoute: "telemetry",
          lastModule: "telemetry",
          lastError: err.message
        });

        return await formatError("telemetry", err.message, context, err);
      }
    }

    // 3. Orchestrator fallback
    try {
      const result = await orchestrate(input);
      await logTelemetry({
        type: "event",
        source: "orchestrator",
        message: `Orchestrator route: ${result.route}`
      });
      sessionContext.update({
        lastRoute: result.route,
        lastModule: result.route,
        lastError: null
      });
      metrics.incrementRoute(result.route);
      metrics.incrementModule(result.route);
      return {
        persona: PersonaKernel.name,
        mode: autonomy.getMode(),
        route: result.route,
        output: result.output,
        context
      };
    } catch (err: any) {
      await logTelemetry({
        type: "error",
        source: "orchestrator",
        message: err.message,
        details: err
      });
      metrics.incrementError();
      metrics.incrementRoute("orchestrator");
      metrics.incrementModule("orchestrator");
      sessionContext.update({
        lastRoute: "orchestrator",
        lastModule: "orchestrator",
        lastError: err.message
      });
      return await formatError("orchestrator", err.message, context, err);
    }
  } catch (err: any) {
    // 4. Apex Loop catastrophic failure
    await logTelemetry({
      type: "error",
      source: "apex-loop",
      message: err.message,
      details: err
    });
    return await formatError("apex-loop", err.message, context, err);
  }
}

/**
 * Wraps any error into the unified error module format.
 */
async function formatError(source: string, message: string, context: any, details: any = null) {
  const errorModule = Modules.get("error");

  if (!errorModule) {
    return {
      persona: context.persona,
      mode: context.mode,
      route: "error",
      output: {
        status: "error",
        source,
        message,
        details,
        timestamp: new Date().toISOString()
      },
      context
    };
  }

  const output = await errorModule.execute({ source, message, details });

  return {
    persona: context.persona,
    mode: context.mode,
    route: "error",
    output,
    context
  };
}
