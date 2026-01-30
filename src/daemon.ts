import express from "express";
import cors from "cors";
import { spawn } from "child_process";
import chokidar from "chokidar";
import { readFile } from "fs/promises";
import { allowInternet, denyInternet } from "./networkGatekeeper";
import { planCommand } from "./llm";
import { logInteraction } from "./logger";
import { startTrainingJob, getTrainingStatus, stopTrainingJob } from "./trainingJobManager";
import * as path from "path";
import * as fs from "fs";

const PORT = 5050;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// In-memory store for file system events
type FileEvent = { type: string; path: string; timestamp: Date };
const events: FileEvent[] = [];

// --- Project Profile & File Watcher ---
type ProjectConfig = {
  watch: string[];
};

async function initializeWatcher() {
  try {
    const configContent = await readFile("rc-config.json", "utf-8");
    const config = JSON.parse(configContent) as ProjectConfig;

    if (config.watch && config.watch.length > 0) {
      console.log(`[DAEMON] Watching paths: ${config.watch.join(", ")}`);
      const watcher = chokidar.watch(config.watch, {
        ignored: /(^|[\]\/])\..*/, // ignore dotfiles
        persistent: true,
        ignoreInitial: true, // Don't fire "add" events on startup
      });

      watcher.on("all", (eventType, path) => {
        console.log(`[WATCHER] ${eventType}: ${path}`);
        const event = { type: eventType, path, timestamp: new Date() };
        events.push(event);
      });
    }
  } catch (error) {
    console.error("[DAEMON] Error initializing file watcher:", error);
  }
}

type CommandRequest = {
  naturalLanguage: string;
  command?: string;
};

type CommandResponse = {
  ok: boolean;
  stdout?: string;
  stderr?: string;
  error?: string;
};

function runPowerShell(command: string): Promise<CommandResponse> {
  return new Promise((resolve) => {
    const ps = spawn("powershell.exe", ["-NoLogo", "-NoProfile", "-Command", command], {
      windowsHide: true,
    });

    let stdout = "";
    let stderr = "";

    ps.stdout.on("data", (data) => {
      stdout += data.toString();
    });

    ps.stderr.on("data", (data) => {
      stderr += data.toString();
    });

    ps.on("close", (code) => {
      if (code === 0) {
        resolve({ ok: true, stdout: stdout.trim(), stderr: stderr.trim() || undefined });
      } else {
        resolve({
          ok: false,
          stdout: stdout.trim() || undefined,
          stderr: stderr.trim() || undefined,
          error: `PowerShell exited with code ${code}`,
        });
      }
    });

    ps.on("error", (err) => {
      resolve({ ok: false, error: `Failed to start PowerShell: ${err.message}` });
    });
  });
}

// --- API Endpoints ---

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", role: "resident-daemon", port: PORT });
});

// Retrieve file system events
app.get("/events", (_req, res) => {
  res.json({ events });
});

// Internet permissions
app.post("/permissions/internet/allow", (_req, res) => {
  allowInternet();
  console.log("[DAEMON] Internet access ALLOWED.");
  res.json({ ok: true, internet: true });
});

app.post("/permissions/internet/deny", (_req, res) => {
  denyInternet();
  console.log("[DAEMON] Internet access DENIED.");
  res.json({ ok: true, internet: false });
});

// Core command endpoint
app.post("/command", async (req, res) => {
  const body = req.body as { naturalLanguage?: string; command?: string };

  if (!body || (!body.naturalLanguage && !body.command)) {
    return res.status(400).json({ ok: false, error: "Missing 'naturalLanguage' or 'command' field" });
  }

  let plannedCommand: string | undefined;
  let commandToRun: string | undefined = body.command;

  // If only natural language is provided, use LLM planning (when allowed)
  if (body.naturalLanguage && !body.command) {
    try {
      plannedCommand = await planCommand(body.naturalLanguage);
      commandToRun = plannedCommand;
    } catch (err) {
      // Log failed planning attempt
      logInteraction({
        timestamp: new Date().toISOString(),
        naturalLanguage: body.naturalLanguage,
        plannedCommand: undefined,
        executedCommand: undefined,
        stdout: undefined,
        stderr: (err as Error).message,
        ok: false,
        accepted: false
      });

      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      console.error(`[DAEMON] Error during command processing: ${errorMessage}`);
      if (errorMessage.includes("Internet access is disabled")) {
        return res.status(403).json({ ok: false, error: `LLM planning blocked: ${errorMessage}` });
      }
      return res.status(500).json({ ok: false, error: `LLM planning failed: ${errorMessage}` });
    }
  }

  if (!commandToRun) {
    return res.status(400).json({
      ok: false,
      error: "No command to run. Provide 'command' or enable LLM planning."
    });
  }

  console.log(`[DAEMON] Executing PowerShell: ${commandToRun}`);

  const result = await runPowerShell(commandToRun);

  // Log successful/failed execution
  logInteraction({
    timestamp: new Date().toISOString(),
    naturalLanguage: body.naturalLanguage,
    plannedCommand,
    executedCommand: commandToRun,
    stdout: result.stdout,
    stderr: result.stderr,
    ok: result.ok,
    accepted: true // later we’ll let the UI flip this if you reject a suggestion
  });

  res.json(result);
});

import { ingestFolder } from "./ingestController";



// ... (previous code until just before app.listen)



// Ingestion endpoint

app.post("/ingest", async (req, res) => {

  const { folder } = req.body;



  if (!folder) {

    return res.status(400).json({ ok: false, error: "Missing folder path" });

  }



  try {

    console.log(`[DAEMON] Starting ingestion for folder: ${folder}`);

    await ingestFolder(folder);

    console.log(`[DAEMON] Completed ingestion for folder: ${folder}`);

    res.json({ ok: true });

  } catch (err) {

    const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";

    console.error(`[DAEMON] Error during ingestion: ${errorMessage}`);

    res.status(500).json({ ok: false, error: errorMessage });

  }

});




app.post("/train/start", (req, res) => {
  try {
    const { config } = req.body || {};

    const configDir = path.join(process.cwd(), "data", "training");
    if (!fs.existsSync(configDir)) fs.mkdirSync(configDir, { recursive: true });

    const configPath = path.join(configDir, "training_config.json");
    fs.writeFileSync(configPath, JSON.stringify(config || {}, null, 2), "utf8");

    startTrainingJob(configPath);
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ ok: false, error: (err as Error).message });
  }
});

app.get("/train/status", (_req, res) => {
  res.json({ ok: true, status: getTrainingStatus() });
});

app.post("/train/stop", (_req, res) => {
  stopTrainingJob();
  res.json({ ok: true });
});

app.listen(PORT, () => {

  console.log(`Resident daemon listening on http://localhost:${PORT}`);

  initializeWatcher(); // Start the watcher after the server is up

});
