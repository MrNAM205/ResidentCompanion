// metricsEngine.ts
import { persistence } from "./persistence/persistenceEngine";

let state = persistence.read("metrics", {
  commands: 0,
  errors: 0,
  ingestion: 0,
  training: 0,
  modules: {},
  routes: {}
});

export const metrics = {
  incrementCommand() {
    state.commands++;
    persistence.write("metrics", state);
  },

  incrementError() {
    state.errors++;
    persistence.write("metrics", state);
  },

  incrementIngestion() {
    state.ingestion++;
    persistence.write("metrics", state);
  },

  incrementTraining() {
    state.training++;
    persistence.write("metrics", state);
  },

  incrementModule(name: string) {
    state.modules[name] = (state.modules[name] || 0) + 1;
    persistence.write("metrics", state);
  },

  incrementRoute(name: string) {
    state.routes[name] = (state.routes[name] || 0) + 1;
    persistence.write("metrics", state);
  },

  get() {
    return state;
  }
};
