// src/autonomy/missionEngine.ts
import { apex } from "../apex";
import { persistence } from "../persistence/persistenceEngine";

type Mission = {
  goal: string;
  steps: string[];
  current: number;
  startedAt: string;
  status: "running" | "complete" | "failed";
  results: any[];
};

let mission: Mission | null = persistence.read("mission_current", null);

export const missionEngine = {
  start(goal: string, steps: string[]) {
    if (!goal || !steps || steps.length === 0) {
      return { status: "error", message: "Invalid mission: goal and steps are required." };
    }
    mission = {
      goal,
      steps,
      current: 0,
      startedAt: new Date().toISOString(),
      status: "running",
      results: []
    };
    persistence.write("mission_current", mission);
    return { status: "ok", mission };
  },

  get() {
    return mission;
  },

  stop() {
    if (mission) {
      mission.status = "failed"; // Or "stopped"
      persistence.write("mission_current", mission);
      mission = null;
    }
    return { status: "ok" };
  },

  async tick() {
    if (!mission || mission.status !== "running") return null;

    const step = mission.steps[mission.current];
    const result = await apex(step);
    mission.results.push({ step, result });

    mission.current++;

    if (mission.current >= mission.steps.length) {
      mission.status = "complete";
      const finished = mission;
      mission = null;
      persistence.write("mission_history", [...persistence.read("mission_history", []), finished]);
      persistence.write("mission_current", null);
      return { status: "complete", finished };
    }

    persistence.write("mission_current", mission);
    return { status: "progress", result, mission };
  }
};
