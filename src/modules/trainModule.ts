import { Modules, OmniModule } from "../moduleLoader";
import { trainingPipeline } from "../trainingPipeline";
import { metrics } from "../metricsEngine";
import { sessionContext } from "../sessionContext";

/**
 * Training Module v2
 * Executes training requests using the training pipeline.
 */

const trainModule: OmniModule = {
  name: "train",

  async execute(args) {
    const dataset = args?.dataset || "";

    if (!dataset || dataset.trim().length === 0) {
      return {
        status: "error",
        message: "No training dataset provided.",
        timestamp: new Date().toISOString()
      };
    }

    let result = null;

    try {
      result = await trainingPipeline.run(dataset);
      metrics.incrementTraining();
    } catch (err: any) {
      metrics.incrementError();
      sessionContext.update({
        lastRoute: "train",
        lastModule: "train",
        lastError: err.message
      });

      return {
        status: "error",
        message: err.message,
        timestamp: new Date().toISOString()
      };
    }

    // Metrics
    metrics.incrementModule("train");

    // Session context
    sessionContext.update({
      lastRoute: "train",
      lastModule: "train",
      lastError: null
    });

    return {
      status: "ok",
      type: "training",
      dataset,
      result,
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(trainModule);

export default trainModule;
