import { Modules } from "./moduleLoader";

/**
 * Apex Command Router
 * Handles high-level semantic commands that map to modules.
 * This is where custom commands like "scan downloads" are resolved.
 */

export interface RoutedApexCommand {
  route: string;
  args: any;
}

export function routeApexCommand(input: string): RoutedApexCommand | null {
  const text = input.toLowerCase();

  // --- Capability Map Commands ---
  if (
    text.includes("show capabilities") ||
    text.includes("capability map") ||
    text.includes("list your abilities") ||
    text.includes("full capabilities")
  ) {
    return { route: "capabilities", args: {} };
  }

  // --- Session Context Commands ---
  if (
    text.includes("session context") ||
    text.includes("show session context") ||
    text.includes("what just happened") ||
    text.includes("show last command") ||
    text.includes("last error") ||
    text.includes("last route")
  ) {
    return { route: "session-context", args: {} };
  }

  // --- Metrics Commands ---
  if (
    text.includes("show metrics") ||
    text.includes("system metrics") ||
    text.includes("usage stats") ||
    text.includes("module usage") ||
    text.includes("route usage") ||
    text.includes("how many commands") ||
    text.includes("command count") ||
    text.includes("error count")
  ) {
    return { route: "metrics", args: {} };
  }

  // --- Diagnostics Commands ---
  if (
    text.includes("diagnostics") ||
    text.includes("run diagnostics") ||
    text.includes("system check") ||
    text.includes("health check") ||
    text.includes("system health") ||
    text.includes("system status")
  ) {
    return { route: "diagnostics", args: {} };
  }

  // --- Help Commands ---
  if (
    text === "help" ||
    text.includes("show help") ||
    text.includes("help menu") ||
    text.includes("what can you do") ||
    text.includes("explain your commands") ||
    text.includes("list commands")
  ) {
    return { route: "help", args: {} };
  }

  // --- Memory Summary Commands ---
  if (
    text.includes("summarize memory") ||
    text.includes("memory summary") ||
    text.includes("what do you remember") ||
    text.includes("show memory summary") ||
    text.includes("memory report")
  ) {
    return { route: "memory-summary", args: {} };
  }

  // --- Memory Update Commands ---
  if (
    text.startsWith("remember ") ||
    text.startsWith("remember this") ||
    text.includes("store this") ||
    text.includes("add to memory") ||
    text.includes("save this fact") ||
    text.includes("save to memory")
  ) {
    const content = text
      .replace("remember this", "")
      .replace("remember", "")
      .replace("store this", "")
      .replace("add to memory", "")
      .replace("save this fact", "")
      .replace("save to memory", "")
      .trim();

    return {
      route: "memory-update",
      args: { text: content }
    };
  }

  // --- Ingestion Commands ---
  if (
    text.startsWith("ingest ") ||
    text.includes("ingest this") ||
    text.includes("process this") ||
    text.includes("process file") ||
    text.includes("analyze this file") ||
    text.includes("run ingestion") ||
    text.includes("ingest file")
  ) {
    // Extract target path or fallback to raw text
    const cleaned = text
      .replace("ingest this", "")
      .replace("ingest file", "")
      .replace("process this", "")
      .replace("process file", "")
      .replace("analyze this file", "")
      .replace("run ingestion", "")
      .replace("ingest", "")
      .trim();

    return {
      route: "ingest",
      args: { path: cleaned }
    };
  }

  // --- Training Commands ---
  if (
    text.startsWith("train ") ||
    text.includes("run training") ||
    text.includes("start training") ||
    text.includes("train this") ||
    text.includes("train on") ||
    text.includes("train using")
  ) {
    const cleaned = text
      .replace("run training", "")
      .replace("start training", "")
      .replace("train this", "")
      .replace("train on", "")
      .replace("train using", "")
      .replace("train", "")
      .trim();

    return {
      route: "train",
      args: { dataset: cleaned }
    };
  }

  // No semantic command recognized
  return null;
}
