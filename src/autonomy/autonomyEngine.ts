// src/autonomy/autonomyEngine.ts
import { persistence } from "../persistence/persistenceEngine";

export type AutonomyMode = "manual" | "assisted" | "autonomous" | "mission";

let mode: AutonomyMode = persistence.read("autonomy_mode", "manual");

export const autonomy = {
  getMode() {
    return mode;
  },

  setMode(newMode: AutonomyMode) {
    if (["manual", "assisted", "autonomous", "mission"].includes(newMode)) {
      mode = newMode;
      persistence.write("autonomy_mode", mode);
      return { status: "ok", mode };
    }
    return { status: "error", message: `Invalid autonomy mode: ${newMode}` };
  },

  isManual() {
    return mode === "manual";
  },

  isAssisted() {
    return mode === "assisted";
  },

  isAutonomous() {
    return mode === "autonomous";
  },

  isMission() {
    return mode === "mission";
  }
};
