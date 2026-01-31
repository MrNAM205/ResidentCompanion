import { apex } from "../apex";

export const behaviors = {
  metricsSnapshot: async () => {
    return await apex("show metrics");
  },

  memorySummary: async () => {
    return await apex("summarize memory");
  },

  systemStatusCheck: async () => {
    return await apex("system status");
  },

  // Optional: auto-ingest a directory
  autoIngest: async (path = "./incoming") => {
    return await apex(`/ingest ${path}`);
  },

  // Optional: auto-train on a dataset
  autoTrain: async (dataset = "./data/self-training-dataset.json") => {
    return await apex(`/train ${dataset}`);
  }
};
