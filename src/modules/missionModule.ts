// src/modules/missionModule.ts
import { Modules, OmniModule } from "../moduleLoader";
import { missionEngine } from "../autonomy/missionEngine";

const missionModule: OmniModule = {
  name: "mission",

  async execute(args) {
    if (args?.action === "start") {
      // This is a simplified start, the Mission Designer panel will use a dedicated IPC channel
      return missionEngine.start(args.goal, args.steps || []);
    }
    if (args?.action === "status") {
      return missionEngine.get();
    }
    return { status: "error", message: "Unknown mission action." };
  }
};

Modules.register(missionModule);
export default missionModule;
