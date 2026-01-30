import * as fs from "fs";
import * as path from "path";

const DATASET_FILE = path.join(process.cwd(), "data", "train_instructions.jsonl");

export type FeederSample = {
  instruction: string;
  response: string;
  source: string;
  timestamp: string;
};

function ensureDatasetFile() {
  const dir = path.dirname(DATASET_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATASET_FILE)) {
    fs.writeFileSync(DATASET_FILE, "", "utf8");
  }
}

export function feedTextIntoDataset(text: string, sourcePath: string) {
  ensureDatasetFile();

  const sample: FeederSample = {
    instruction: "Learn from this content:",
    response: text,
    source: sourcePath,
    timestamp: new Date().toISOString()
  };

  fs.appendFileSync(DATASET_FILE, JSON.stringify(sample) + "\n", "utf8");

  console.log(`[DATASET-FEEDER] Added sample from: ${sourcePath}`);
}