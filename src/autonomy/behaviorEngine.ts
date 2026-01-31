import { behaviors } from "./behaviors";

let enabled = {
  metricsSnapshot: true,
  memorySummary: true,
  systemStatusCheck: true,
  autoIngest: false,
  autoTrain: false
};

export const behaviorEngine = {
  getEnabled() {
    return enabled;
  },

  toggle(name: string) {
    if (enabled[name] === undefined) return null;
    enabled[name] = !enabled[name];
    return enabled;
  },

  async runAll() {
    const results = {};

    for (const key of Object.keys(enabled)) {
      if (enabled[key]) {
        try {
          results[key] = await behaviors[key]();
        } catch (err) {
          results[key] = { error: err.message };
        }
      }
    }

    return results;
  }
};
