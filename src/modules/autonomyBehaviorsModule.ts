import { Modules, OmniModule } from "../moduleLoader";
import { behaviorEngine } from "../autonomy/behaviorEngine";

const autonomyBehaviorsModule: OmniModule = {
  name: "autonomy-behaviors",

  async execute(args) {
    const { action, name } = args;

    if (action === "status") {
      return behaviorEngine.getEnabled();
    }

    if (action === "toggle") {
      return behaviorEngine.toggle(name);
    }

    return {
      status: "error",
      message: `Unknown action: ${action}`
    };
  }
};

Modules.register(autonomyBehaviorsModule);
export default autonomyBehaviorsModule;
