/**
 * Routing Engine
 * Decides which subsystem should handle a given request.
 * This is the foundation for Omni's multi-layer architecture.
 */

export type RouteDecision =
  | "ingest"
  | "train"
  | "analyze"
  | "llm"
  | "system"
  | "unknown";

export function routeRequest(input: string): RouteDecision {
  const text = input.toLowerCase();

  if (text.includes("ingest") || text.includes("scan")) return "ingest";
  if (text.includes("train") || text.includes("fine-tune")) return "train";
  if (text.includes("analyze") || text.includes("summarize")) return "analyze";
  if (text.includes("model") || text.includes("generate")) return "llm";
  if (text.includes("system") || text.includes("status")) return "system";

  return "unknown";
}
