import { Modules, OmniModule } from "../moduleLoader";
import { metrics } from "../metricsEngine";
import { sessionContext } from "../sessionContext";
import { capabilityMap } from "../capabilityMap";
import { embeddingEngine } from "../embeddings/embeddingEngine";
import { vectorStore } from "../embeddings/vectorStore";

/**
 * Fallback Module v2
 * Handles unmatched commands with context-aware suggestions.
 */

const fallbackModule: OmniModule = {
  name: "fallback",

  async execute(args) {
    const input = args?.input || "";

    // Metrics
    metrics.incrementError();
    metrics.incrementModule("fallback");

    // Session context
    sessionContext.update({
      lastRoute: "fallback",
      lastModule: "fallback",
      lastError: `Unrecognized command: ${input}`
    });

    // --- Semantic Fallback ---
    const queryEmbedding = await embeddingEngine.embed(input);
    const similar = vectorStore.search(queryEmbedding, 3);
    const suggestions = similar.map(s => s.metadata.text || s.metadata.path).filter(Boolean);

    return {
      status: "error",
      type: "fallback",
      message: "I didn't understand that command.",
      input,
      suggestions: suggestions.length > 0 ? suggestions : [
        "Try 'help' to see available commands.",
        "Try 'show capabilities' to see what I can do.",
      ],
      capabilities: capabilityMap,
      timestamp: new Date().toISOString()
    };
  }
};

Modules.register(fallbackModule);

export default fallbackModule;

