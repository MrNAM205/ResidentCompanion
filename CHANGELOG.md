# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https.keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https.semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `src/trainingJobManager.ts`: A module to manage the lifecycle of a Python training process.
- Endpoints (`/train/start`, `/train/status`, `/train/stop`) in `daemon.ts` to control and monitor training jobs.
- A stub `train.py` script to act as a placeholder for future training logic.
- `src/datasetFeeder.ts`: A module to convert ingested text into training samples for the model.
- Integration of the dataset feeder into the ingestion pipeline (`src/ingestController.ts`), automatically creating training data from ingested files.
