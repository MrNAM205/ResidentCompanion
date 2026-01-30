import * as fs from "fs";
import * as path from "path";

const INTERACTIONS_DIR = path.join(process.cwd(), "data", "interactions");
const INTERACTIONS_FILE = path.join(INTERACTIONS_DIR, "interactions.jsonl");

export type InteractionRecord = {
  timestamp: string;
  naturalLanguage?: string;
  plannedCommand?: string;
  executedCommand?: string;
  stdout?: string;
  stderr?: string;
  ok: boolean;
  accepted: boolean; // for now assume true; later we’ll wire UI feedback
};

function ensureDir() {
  if (!fs.existsSync(INTERACTIONS_DIR)) {
    fs.mkdirSync(INTERACTIONS_DIR, { recursive: true });
  }
}

export function logInteraction(record: InteractionRecord) {
  try {
    ensureDir();
    const line = JSON.stringify(record);
    fs.appendFileSync(INTERACTIONS_FILE, line + "\n", { encoding: "utf8" });
  } catch (err) {
    console.error("[LOGGER] Failed to write interaction:", err);
  }
}