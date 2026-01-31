import { Modules, OmniModule } from "../moduleLoader";
import { metrics } from "../metricsEngine";
import { sessionContext } from "../sessionContext";
import { ingestionPipeline } from "../pipelines/ingestionPipeline"; 
// Assumes you already have a pipeline with extractors, OCR, audio/video, etc.

/**
 * Ingestion Module v2
 * Fully instrumented ingestion with metrics, session context, and structured output.
 */

const ingestionModule: OmniModule = {
  name: "ingest",

  async execute(args) {
    const target = args?.path || args?.file || args?.target;

    if (!target) {
      return {
        status: "error",
        message: "No ingestion target provided."
      };
    }

    // Run ingestion
    let result;
    try {
      result = await ingestionPipeline.process(target);

      // Metrics
      metrics.incrementIngestion();
      metrics.incrementModule("ingest");
      metrics.incrementRoute("ingest");

      // Session context
      sessionContext.update({
        lastRoute: "ingest",
        lastModule: "ingest",
        lastError: null
      });

      return {
        status: "ok",
        message: "Ingestion completed.",
        target,
        output: result,
        timestamp: new Date().toISOString()
      };
    } catch (err) {
      metrics.incrementError();
      metrics.incrementRoute("ingest");
      metrics.incrementModule("ingest");

      sessionContext.update({
        lastRoute: "ingest",
        lastModule: "ingest",
        lastError: String(err)
      });

      return {
        status: "error",
        message: "Ingestion failed.",
        error: String(err),
        target
      };
    }
  }
};

Modules.register(ingestionModule);

export default ingestionModule;
