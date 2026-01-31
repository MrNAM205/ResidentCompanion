import { ipcMain } from "electron";
import { orchestrate } from "./orchestrator";

/**
 * IPC Bridge
 * Connects the renderer to Omni's orchestrator.
 */

ipcMain.handle("omni:run", async (_event, input: string) => {
  try {
    const result = await orchestrate(input);
    return result;
  } catch (err: any) {
    return { error: err.message || "IPC orchestration failed" };
  }
});
