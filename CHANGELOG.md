# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https.keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https.semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Mission Templates Library**: Introduced a set of predefined, reusable missions (`systemAudit`, `selfTraining`, `knowledgeSweep`, `ingestionSweep`) that can be launched instantly via commands or a new GUI panel.
  - `src/autonomy/missionTemplates.ts`: Defines the core mission templates.
  - `src/modules/missionTemplateModule.ts`: Exposes the mission templates to the module system.
  - `src/interpreter.ts`: Updated to handle `/mission-template` commands.
  - `src/panels/MissionTemplatesPanel.tsx`: A new React component providing a one-click mission launcher.
  - **UI Refactor**: Refactored the main UI to use React, creating a more modular and extensible cockpit interface.

- `src/apexCommandRouter.ts`: Enhanced to route a wide range of natural language ingestion commands (e.g., "ingest X", "process this file") to the `ingest` module, completing the semantic control layer for the File Intelligence Pipeline.
- `src/modules/ingestionModule.ts`: Replaced the old ingestion stub with a fully instrumented, production-grade module that integrates with metrics, session context, and provides structured output for orchestrator and UI consumption.
- `src/apexCommandRouter.ts`: Updated the memory update command handling to more robustly extract content from natural language commands like "remember X" and "store this fact: Y".
- `src/modules/memoryUpdateModule.ts`: Introduced a module to handle the creation of new long-term memory entries from natural language commands, including content, category, and a timestamp.
- `src/apexLoop.ts`: Patched to integrate memory operations with the metrics and session context systems, ensuring that memory-related actions are tracked and visible for analytics and debugging.
- `src/apexCommandRouter.ts`: Enhanced to route a wider range of memory-related commands (e.g., "summarize memory", "memory report") to the `memory-summary` module.
- `src/modules/memorySummaryModule.ts`: Introduced a module to produce a clean, structured summary of the system's long-term memory, including total entries, category breakdowns, and recent items.
- `src/apexCommandRouter.ts`: Enhanced to route help-related commands (e.g., "help", "what can you do") to the new `help` module, completing the semantic layer for operator assistance.
- `src/modules/helpModule.ts`: Introduced a dynamic help system that generates a real-time help map from the capability map, module registry, and metrics engine, ensuring help is never stale.
- `src/apexLoop.ts`: Integrated the Apex Metrics Engine directly into the main loop. Every command, route, module execution, and error now automatically increments metrics counters, providing true real-time operational analytics for the entire system.
- `src/apexCommandRouter.ts`: Enhanced to route a wider range of diagnostic commands (e.g., "run diagnostics", "system check", "system status") to the `diagnostics` module, making system-wide health checks more accessible via natural language.
- `src/modules/diagnosticsModule.ts`: Introduced a comprehensive diagnostics module that performs a full system health check across all major subsystems, including modules, routers, telemetry, and metrics. This provides a self-test capability essential for cockpit UIs and debugging.
- `src/apexCommandRouter.ts`: Enhanced to route natural language queries for system metrics (e.g., "show metrics", "usage stats") to the `metrics` module, completing the analytics layer.
- `src/modules/metricsModule.ts`: Added a module to expose system-wide quantitative metrics, allowing for queries like "show metrics" or "usage stats". This is useful for UI analytics panels and orchestrator intelligence.
- `src/metricsEngine.ts`: Introduced the Apex Metrics Engine to track quantitative system behavior, including command counts, error rates, and module usage. This provides operational analytics for dashboards and orchestrator intelligence.
- `src/apexCommandRouter.ts`: Enhanced to route natural language queries for session context (e.g., "what just happened", "show last error") to the `session-context` module, completing the introspection layer.
- `src/modules/sessionContextModule.ts`: Created a module to expose the short-term operational session context. This allows querying what just happened, the last command, or the last error, making the session state accessible for UI display and debugging.
- `src/apexLoop.ts`: Integrated the Session Context Engine into the Apex Loop. Every command, route, module execution, and error is now automatically recorded, giving the system full operational awareness for improved debugging and orchestrator intelligence.
- `src/sessionContext.ts`: Introduced the Apex Session Context Engine, providing short-term operational memory for the current session. It tracks the last command, route, module, errors, and output to enhance conversational continuity and debugging.
- `src/apexCommandRouter.ts`: The router now recognizes natural language commands for capabilities (e.g., "show capabilities", "list your abilities") and routes them to the `capabilities` module, enabling the system to self-describe its abilities on demand.
- `src/modules/telemetryModule.ts`: A module for event and error logging.
- `src/apexLoop.ts`: Integrated telemetry logging for all major events and errors.
- `src/apexTelemetryRouter.ts`: A router for natural-language telemetry queries.
- `src/capabilityMap.ts`: A machine-readable map of all system capabilities.
- `src/modules/capabilityModule.ts`: A module to expose the capability map.
- `src/apexLoop.ts`: Error-hardened Apex Loop by integrating the error module for unified error handling.
- `src/trainingJobManager.ts`: A module to manage the lifecycle of a Python training process.
- Endpoints (`/train/start`, `/train/status`, `/train/stop`) in `daemon.ts` to control and monitor training jobs.
- A stub `train.py` script to act as a placeholder for future training logic.
- `src/datasetFeeder.ts`: A module to convert ingested text into training samples for the model.
- Integration of the dataset feeder into the ingestion pipeline (`src/ingestController.ts`), automatically creating training data from ingested files.
