/**
 * Capability Map v2
 * A structured, introspection-ready map of all system capabilities.
 */

export const capabilityMap = {
  system: {
    description: "OmniVeroBrix Sovereign Cockpit — modular, introspective, operator-driven AI system.",
    version: "2.0",
    features: [
      "Unified orchestrator",
      "Interpreter for explicit commands",
      "Semantic router for natural language",
      "Telemetry router for system introspection",
      "Modular execution engine",
      "Metrics and session context tracking",
      "Ingestion and training pipelines",
      "Memory engine",
      "Fallback intelligence"
    ]
  },

  modules: {
    help: {
      description: "Displays available commands and system overview.",
      commands: ["help", "/help", "show help", "what can you do"]
    },

    "memory-summary": {
      description: "Summarizes stored memory entries.",
      commands: ["summarize memory", "memory summary", "show memory summary"]
    },

    "memory-update": {
      description: "Adds new information to memory.",
      commands: ["remember X", "add to memory", "store this"]
    },

    ingest: {
      description: "Processes files through the ingestion pipeline.",
      commands: ["ingest X", "process this file", "/ingest path"]
    },

    train: {
      description: "Runs the training pipeline on a dataset.",
      commands: ["train on X", "start training", "/train dataset"]
    },

    telemetry: {
      description: "Reports metrics, session context, and system status.",
      commands: ["show metrics", "system status", "show session context"]
    },

    fallback: {
      description: "Handles unmatched commands with context-aware suggestions.",
      commands: ["(automatic when no route matches)"]
    }
  }
};