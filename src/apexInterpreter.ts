import { autonomy } from "./autonomyEngine";
import { Modules } from "./moduleLoader";

/**
 * Apex Command Interpreter
 * Converts natural language into system-level actions.
 */

export function interpretApexCommand(input: string) {
  const text = input.toLowerCase();

  // --- Presence Mode Commands ---
  if (text.includes("set mode to") || text.includes("switch to")) {
    if (text.includes("idle")) {
      autonomy.setMode("idle");
      return { action: "set_mode", mode: "idle" };
    }
    if (text.includes("active")) {
      autonomy.setMode("active");
      return { action: "set_mode", mode: "active" };
    }
    if (text.includes("sentinel")) {
      autonomy.setMode("sentinel");
      return { action: "set_mode", mode: "sentinel" };
    }
  }

  // --- Status / Diagnostics Commands ---
  if (
    text.includes("status") ||
    text.includes("system status") ||
    text.includes("diagnostics") ||
    text.includes("how are you running")
  ) {
    return { action: "status_request", module: "apex-status" };
  }

  // --- Module Listing ---
  if (text.includes("list modules")) {
    return { action: "list_modules", modules: Modules.list() };
  }

  // No command recognized
  return null;
}
