/**
 * Apex Entry Point v2
 * The unified operator interface for the entire cockpit.
 * All input flows through here.
 */

import { orchestrator } from "./orchestrator";

export async function apex(input: string) {
  if (!input || input.trim().length === 0) {
    return {
      status: "error",
      message: "No input provided.",
      timestamp: new Date().toISOString()
    };
  }

  try {
    const result = await orchestrator(input);
    return result;
  } catch (err: any) {
    return {
      status: "error",
      message: err.message || "Unknown error in apex.",
      timestamp: new Date().toISOString()
    };
  }
}
