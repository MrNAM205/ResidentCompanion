/**
 * Autonomy Engine
 * Provides background task capability and presence modes.
 * This is a minimal safe version with a heartbeat loop.
 */

type PresenceMode = "idle" | "active" | "sentinel";

class AutonomyEngine {
  private mode: PresenceMode = "idle";
  private interval: NodeJS.Timeout | null = null;

  start() {
    if (this.interval) return;

    this.interval = setInterval(() => {
      this.heartbeat();
    }, 5000); // every 5 seconds
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  setMode(mode: PresenceMode) {
    this.mode = mode;
  }

  getMode() {
    return this.mode;
  }

  private heartbeat() {
    // Future expansion:
    // - auto-ingest watched folders
    // - auto-analyze new data
    // - auto-train on new datasets
    // - run scheduled tasks

    console.log(`[Autonomy] Heartbeat | Mode: ${this.mode}`);
  }
}

export const autonomy = new AutonomyEngine();
