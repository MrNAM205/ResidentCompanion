// src/modules/autonomyModule.ts
import { Modules, OmniModule } from "../moduleLoader";
import { autonomy, AutonomyMode } from "../autonomy/autonomyEngine";
import { missionEngine } from "../autonomy/missionEngine";

const autonomyModule: OmniModule = {
  name: "autonomy",

  async execute(args) {
    if (args?.action === "status") {
      return { status: "ok", mode: autonomy.getMode() };
    }
    
    const mode = args?.mode as AutonomyMode;
    if (mode) {
      return autonomy.setMode(mode);
    }
    
    const goal = args?.goal as string;
    const steps = args?.steps as string[];
    if (goal && steps) {
      return missionEngine.start(goal, steps);
    }
    
    if(args?.stop) {
        return missionEngine.stop();
    }

    return { 
        status: "error",
        message: "Invalid command. Use '/mode <mode>' or provide 'goal' and 'steps' to start a mission."
    };
  }
};

Modules.register(autonomyModule);

export default autonomyModule;
