import * as fs from "fs";
import * as path from "path";
import { InteractionRecord } from "./logger";

const INTERACTIONS_FILE = path.join(process.cwd(), "data", "interactions", "interactions.jsonl");
const DATASET_FILE = path.join(process.cwd(), "data", "train_instructions.jsonl");

type InstructionSample = {
  instruction: string;
  response: string;
};

function buildDataset() {
  if (!fs.existsSync(INTERACTIONS_FILE)) {
    console.error("[DATASET] No interactions file found.");
    return;
  }

  const lines = fs.readFileSync(INTERACTIONS_FILE, "utf8").split("\n").filter(Boolean);

  const samples: InstructionSample[] = [];

  for (const line of lines) {
    try {
      const rec = JSON.parse(line) as InteractionRecord;

      if (!rec.naturalLanguage || !rec.executedCommand) continue;
      if (!rec.ok) continue; // only keep successful ones for now

      const instruction = `Translate this request into a safe PowerShell command:\n\n${rec.naturalLanguage}`;
      const response = rec.executedCommand;

      samples.push({ instruction, response });
    } catch (err) {
      console.error("[DATASET] Failed to parse line:", err);
    }
  }

  if (samples.length === 0) {
    console.log("[DATASET] No valid samples found.");
    return;
  }

  const out = samples.map((s) => JSON.stringify(s)).join("\n");
  fs.writeFileSync(DATASET_FILE, out, "utf8");
  console.log(`[DATASET] Wrote ${samples.length} samples to ${DATASET_FILE}`);
}

buildDataset();