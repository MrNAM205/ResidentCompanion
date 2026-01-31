import { Modules, OmniModule } from "../moduleLoader";
import { missionTemplates } from "../autonomy/missionTemplates";

const missionTemplateModule: OmniModule = {
  name: "mission-template",

  async execute(args) {
    const template = args?.template;

    if (!template || !missionTemplates[template]) {
      return {
        status: "error",
        message: `Unknown mission template: ${template}`
      };
    }

    return missionTemplates[template](args?.param);
  }
};

Modules.register(missionTemplateModule);
export default missionTemplateModule;