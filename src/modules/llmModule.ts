import { Modules, OmniModule } from "../moduleLoader";
import { runLocalModel } from "../llm";

/**
 * LLM Module
 * Wraps the local model interface so Omni can call it through the module system.
 */

const llmModule: OmniModule = {
  name: "llm",

  async execute(input: any) {
    if (!input || !input.prompt) {
      return { error: "Missing prompt for LLM module" };
    }

    try {
      const result = await runLocalModel(input.prompt);
      return { output: result };
    } catch (err: any) {
      return { error: err.message || "LLM execution failed" };
    }
  }
};

// Register module at load time
Modules.register(llmModule);

export default llmModule;
