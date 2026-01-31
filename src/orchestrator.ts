/**
 * Orchestrator v2
 * The central router that:
 * - receives raw input
 * - runs interpreter, semantic router, telemetry router
 * - selects the correct module
 * - executes it
 * - updates metrics + session context
 * - falls back when needed
 */

import { interpreter } from "./interpreter";
import { semanticRouter } from "./semanticRouter";
import { telemetryRouter } from "./telemetryRouter";
import { Modules } from "./moduleLoader";
import { metrics } from "./metricsEngine";
import { sessionContext } from "./sessionContext";

export async function orchestrator(input: string) {
  const raw = input.trim();

  // Track command
  metrics.incrementCommand();

  // 1. Interpreter (explicit commands)
  const interpreted = interpreter.parse(raw);
  if (interpreted) {
    metrics.incrementRoute(interpreted.module);
    return executeModule(interpreted.module, interpreted.args);
  }

  // 2. Telemetry Router (system introspection)
  const telemetry = telemetryRouter.route(raw);
  if (telemetry) {
    metrics.incrementRoute("telemetry");
    return executeModule("telemetry", telemetry.args);
  }

  // 3. Semantic Router (natural language)
  const semantic = semanticRouter.route(raw);
  if (semantic) {
    metrics.incrementRoute(semantic.route);
    return executeModule(semantic.route, semantic.args);
  }

  // 4. Fallback
  metrics.incrementRoute("fallback");
  return executeModule("fallback", { input: raw });
}

async function executeModule(name: string, args: any) {
  const mod = Modules.get(name);

  if (!mod) {
    metrics.incrementError();
    sessionContext.update({
      lastRoute: name,
      lastModule: name,
      lastError: `Module not found: ${name}`
    });

    return {
      status: "error",
      message: `Module not found: ${name}`,
      timestamp: new Date().toISOString()
    };
  }

  try {
    const result = await mod.execute(args);

    sessionContext.update({
      lastRoute: name,
      lastModule: name,
      lastError: null
    });

    return result;
  } catch (err: any) {
    metrics.incrementError();

    sessionContext.update({
      lastRoute: name,
      lastModule: name,
      lastError: err.message
    });

    return {
      status: "error",
      message: err.message,
      timestamp: new Date().toISOString()
    };
  }
}