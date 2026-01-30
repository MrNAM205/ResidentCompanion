// src/trainingJobManager.ts
import { ChildProcessWithoutNullStreams, spawn } from "child_process";
import * as path from "path";

export type TrainingState = "idle" | "running" | "completed" | "failed" | "stopped";

type TrainingJobInfo = {
  state: TrainingState;
  startedAt?: string;
  finishedAt?: string;
  lastLogLines: string[];
  error?: string;
};

let currentProcess: ChildProcessWithoutNullStreams | null = null;
const jobInfo: TrainingJobInfo = {
  state: "idle",
  lastLogLines: []
};

const MAX_LOG_LINES = 200;

function pushLog(line: string) {
  jobInfo.lastLogLines.push(line);
  if (jobInfo.lastLogLines.length > MAX_LOG_LINES) {
    jobInfo.lastLogLines.shift();
  }
}

export function getTrainingStatus(): TrainingJobInfo {
  return { ...jobInfo, lastLogLines: [...jobInfo.lastLogLines] };
}

export function startTrainingJob(configPath: string) {
  if (jobInfo.state === "running") {
    throw new Error("Training job already running");
  }

  const pythonExe = "python"; // adjust if needed
  const scriptPath = path.join(process.cwd(), "train.py");

  jobInfo.state = "running";
  jobInfo.startedAt = new Date().toISOString();
  jobInfo.finishedAt = undefined;
  jobInfo.error = undefined;
  jobInfo.lastLogLines = [];

  const args = [scriptPath, "--config", configPath];

  console.log("[TRAINING] Starting training job:", pythonExe, args.join(" "));

  currentProcess = spawn(pythonExe, args, {
    cwd: process.cwd(),
    env: process.env
  });

  currentProcess.stdout.on("data", (data) => {
    const text = data.toString();
    text.split(/\r?\n/).forEach((line) => {
      if (line.trim().length > 0) {
        pushLog(line);
        console.log("[TRAINING][OUT]", line);
      }
    });
  });

  currentProcess.stderr.on("data", (data) => {
    const text = data.toString();
    text.split(/\r?\n/).forEach((line) => {
      if (line.trim().length > 0) {
        pushLog("[ERR] " + line);
        console.error("[TRAINING][ERR]", line);
      }
    });
  });

  currentProcess.on("exit", (code) => {
    if (jobInfo.state === "stopped") {
      jobInfo.finishedAt = new Date().toISOString();
      currentProcess = null;
      return;
    }

    jobInfo.finishedAt = new Date().toISOString();
    if (code === 0) {
      jobInfo.state = "completed";
      console.log("[TRAINING] Job completed successfully");
    } else {
      jobInfo.state = "failed";
      jobInfo.error = `Training exited with code ${code}`;
      console.error("[TRAINING] Job failed with code", code);
    }
    currentProcess = null;
  });
}

export function stopTrainingJob() {
  if (currentProcess && jobInfo.state === "running") {
    jobInfo.state = "stopped";
    currentProcess.kill("SIGINT");
    pushLog("[TRAINING] Job stopped by user");
    console.log("[TRAINING] Job stopped by user");
  }
}
