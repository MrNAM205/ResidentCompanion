import { Modules, OmniModule } from "../moduleLoader";
import { sessionContext } from "../sessionContext";

/**
 * Session Context Module
 * Exposes the short-term operational session context.
 */

const sessionContextModule: OmniModule = {
  name: "session-context",

  async execute() {
    const ctx = sessionContext.get();

    return {
      status: "ok",
      session: ctx,
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(sessionContextModule);

export default sessionContextModule;
