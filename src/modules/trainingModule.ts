import { Modules, OmniModule } from "../moduleLoader";
import { metrics } from "../metricsEngine";
import { sessionContext } from "../sessionContext";
import { trainingPipeline } from "../pipelines/trainingPipeline"; 
// Assumes you already have a training orchestrator or stub.

/**
 * Training Module v2
 * Fully instrumented training with metrics, session context, and structured output.
 */

const trainingModule: OmniModule = {
  name: "train",

  async execute(args) {
    const target = args?.dataset || args?.path || args?.source;

    try {
      const result = await trainingPipeline.run(target);

      // Metrics
      metrics.incrementTraining();
      metrics.incrementModule("train");
      metrics.incrementRoute("train");

      // Session context
      sessionContext.update({
        lastRoute: "train",
        lastModule: "train",
        lastError: null
      });

      return {
        status: "ok",
        message: "Training completed.",
        dataset: target,
        output: result,
        timestamp: new Date().toISOString()
      };
    } catch (err) {
      metrics.incrementError();
      metrics.incrementRoute("train");
      metrics.incrementModule("train");

      sessionContext.update({
        lastRoute: "train",
        lastModule: "train",
        lastError: String(err)
      });

      return {
        status: "error",
        message: "Training failed.",
        error: String(err),
        dataset: target
      };
    }
  }
};

Modules.register(trainingModule);

export default trainingModule;
