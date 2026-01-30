"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const child_process_1 = require("child_process");
const chokidar_1 = __importDefault(require("chokidar"));
const promises_1 = require("fs/promises");
const PORT = 5050;
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.static("public"));
const events = [];
async function initializeWatcher() {
    try {
        const configContent = await (0, promises_1.readFile)("rc-config.json", "utf-8");
        const config = JSON.parse(configContent);
        if (config.watch && config.watch.length > 0) {
            console.log(`[DAEMON] Watching paths: ${config.watch.join(", ")}`);
            const watcher = chokidar_1.default.watch(config.watch, {
                ignored: /(^|[\/\\])\../, // ignore dotfiles
                persistent: true,
                ignoreInitial: true, // Don't fire "add" events on startup
            });
            watcher.on("all", (eventType, path) => {
                console.log(`[WATCHER] ${eventType}: ${path}`);
                const event = { type: eventType, path, timestamp: new Date() };
                events.push(event);
            });
        }
    }
    catch (error) {
        console.error("[DAEMON] Error initializing file watcher:", error);
    }
}
function runPowerShell(command) {
    return new Promise((resolve) => {
        const ps = (0, child_process_1.spawn)("powershell.exe", ["-NoLogo", "-NoProfile", "-Command", command], {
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
            }
            else {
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
// Core command endpoint
app.post("/command", async (req, res) => {
    const body = req.body;
    if (!body || (!body.naturalLanguage && !body.command)) {
        return res.status(400).json({ ok: false, error: "Missing 'naturalLanguage' or 'command' field" });
    }
    // For now, we trust `command` directly.
    // Later: LLM will translate naturalLanguage -> safe command.
    const commandToRun = body.command;
    if (!commandToRun) {
        return res.status(400).json({
            ok: false,
            error: "Command planning not implemented yet. Provide 'command' explicitly for now.",
        });
    }
    console.log(`[DAEMON] Executing PowerShell: ${commandToRun}`);
    const result = await runPowerShell(commandToRun);
    res.json(result);
});
app.listen(PORT, () => {
    console.log(`Resident daemon listening on http://localhost:${PORT}`);
    initializeWatcher(); // Start the watcher after the server is up
});
