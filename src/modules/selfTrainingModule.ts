// src/modules/selfTrainingModule.ts
import { Modules, OmniModule } from "../moduleLoader";
import { apex } from "../apex";

const selfTrainingModule: OmniModule = {
  name: "self-train",

  async execute(args) {
    const datasetPath = args?.dataset || "./data/self-training-dataset.json";

    // 1) Ingest dataset
    const ingestResult = await apex(`/ingest ${datasetPath}`);

    // 2) Train on dataset
    const trainResult = await apex(`/train ${datasetPath}`);

    // 3) Summarize memory after training
    const memorySummary = await apex("summarize memory");

    return {
      status: "ok",
      type: "self-training",
      datasetPath,
      ingestResult,
      trainResult,
      memorySummary
    };
  }
};

Modules.register(selfTrainingModule);
export default selfTrainingModule;
