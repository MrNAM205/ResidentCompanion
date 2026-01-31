import { ipcMain } from "electron";
import { apex } from "./apexLoop";

/**
 * IPC Apex Bridge
 * Connects the renderer to the Apex Loop.
 */

ipcMain.handle("omni:apex", async (_event, input: string) => {
  try {
    const result = await apex(input);
    return result;
  } catch (err: any) {
    return { error: err.message || "IPC Apex execution failed" };
  }
});
