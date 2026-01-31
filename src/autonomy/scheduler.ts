import { autonomy } from "./autonomyEngine";
import { missionEngine } from "./missionEngine";
import { behaviorEngine } from "./behaviorEngine";

let schedulerInterval: NodeJS.Timeout | null = null;

export function startScheduler() {
  if (schedulerInterval) {
    return; // Already running
  }
  schedulerInterval = setInterval(async () => {
    if (autonomy.isMission()) {
      await missionEngine.tick();
    }

    if (autonomy.isAutonomous()) {
      await behaviorEngine.runAll();
    }
  }, 5000); // Run every 5 seconds
  console.log("Scheduler started.");
}

export function stopScheduler() {
  if (schedulerInterval) {
    clearInterval(schedulerInterval);
    schedulerInterval = null;
    console.log("Scheduler stopped.");
  }
}
