import { Modules, OmniModule } from "../moduleLoader";
import { ingestionPipeline } from "../ingestionPipeline";
import { metrics } from "../metricsEngine";
import { sessionContext } from "../sessionContext";

/**
 * Ingest Module v2
 * Executes ingestion requests using the ingestion pipeline.
 */

const ingestModule: OmniModule = {
  name: "ingest",

  async execute(args) {
    const path = args?.path || "";

    if (!path || path.trim().length === 0) {
      return {
        status: "error",
        message: "No ingestion path provided.",
        timestamp: new Date().toISOString()
      };
    }

    let result = null;

    try {
      result = await ingestionPipeline.process(path);
      metrics.incrementIngestion();
    } catch (err: any) {
      metrics.incrementError();
      sessionContext.update({
        lastRoute: "ingest",
        lastModule: "ingest",
        lastError: err.message
      });

      return {
        status: "error",
        message: err.message,
        timestamp: new Date().toISOString()
      };
    }

    // Metrics
    metrics.incrementModule("ingest");

    // Session context
    sessionContext.update({
      lastRoute: "ingest",
      lastModule: "ingest",
      lastError: null
    });

    return {
      status: "ok",
      type: "ingestion",
      path,
      result,
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(ingestModule);

export default ingestModule;
