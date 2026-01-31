/**
 * Apex Telemetry Query Router
 * Maps natural-language telemetry queries into structured telemetry actions.
 */

export interface RoutedTelemetryQuery {
  action: "recent" | "record" | "clear";
  args: any;
}

export function routeTelemetryQuery(input: string): RoutedTelemetryQuery | null {
  const text = input.toLowerCase();

  // --- Show recent telemetry ---
  if (
    text.includes("recent telemetry") ||
    text.includes("show telemetry") ||
    text.includes("show logs") ||
    text.includes("system logs") ||
    text.includes("activity log")
  ) {
    return {
      action: "recent",
      args: { limit: 20 }
    };
  }

  // --- Show last X events ---
  const match = text.match(/last (\d+) (events|entries|logs)/);
  if (match) {
    const limit = parseInt(match[1], 10);
    return {
      action: "recent",
      args: { limit }
    };
  }

  // --- Clear telemetry (admin-level) ---
  if (
    text.includes("clear telemetry") ||
    text.includes("reset telemetry") ||
    text.includes("wipe logs")
  ) {
    return {
      action: "clear",
      args: {}
    };
  }

  return null;
}
