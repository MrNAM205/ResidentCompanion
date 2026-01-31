import { missionEngine } from "./missionEngine";

export const missionTemplates = {
  systemAudit() {
    return missionEngine.start("System Audit", [
      "summarize memory",
      "show metrics",
      "system status"
    ]);
  },

  selfTraining(datasetPath = "./data/self-training-dataset.json") {
    return missionEngine.start("Self-Training Loop", [
      `ingest ${datasetPath}`,
      `train ${datasetPath}`,
      "summarize memory",
      "show metrics"
    ]);
  },

  knowledgeSweep() {
    return missionEngine.start("Knowledge Sweep", [
      "summarize memory",
      "show metrics",
      "system status",
      "summarize memory"
    ]);
  },

  ingestionSweep(path = "./data") {
    return missionEngine.start("Ingestion Sweep", [
      `ingest ${path}`,
      "summarize memory",
      "show metrics"
    ]);
  }
};