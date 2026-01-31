/**
 * Telemetry Router v2
 * Routes system-introspection commands:
 * - show metrics
 * - show session context
 * - show capabilities
 * - system status
 */

export const telemetryRouter = {
  route(input: string) {
    const text = input.toLowerCase().trim();

    // --- METRICS ---
    if (
      text.includes("show metrics") ||
      text.includes("metrics report") ||
      text.includes("system metrics")
    ) {
      return { route: "telemetry", args: { type: "metrics" } };
    }

    // --- SESSION CONTEXT ---
    if (
      text.includes("show session") ||
      text.includes("session context") ||
      text.includes("current session")
    ) {
      return { route: "telemetry", args: { type: "session" } };
    }

    // --- CAPABILITY MAP ---
    if (
      text.includes("show capabilities") ||
      text.includes("capability map") ||
      text.includes("system capabilities") ||
      text.includes("what can you access")
    ) {
      return { route: "telemetry", args: { type: "capabilities" } };
    }

    // --- SYSTEM STATUS ---
    if (
      text.includes("system status") ||
      text.includes("status report") ||
      text.includes("system state")
    ) {
      return { route: "telemetry", args: { type: "status" } };
    }

    return null;
  }
};
