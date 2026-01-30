import * as fs from "fs";
import * as path from "path";
import { v4 as uuidv4 } from "uuid";

const INGEST_DIR = path.join(process.cwd(), "data", "ingested");

export type IngestedItem = {
  id: string;
  type: string;
  sourcePath: string;
  text: string;
  metadata: Record<string, any>;
};

function ensureDir() {
  if (!fs.existsSync(INGEST_DIR)) {
    fs.mkdirSync(INGEST_DIR, { recursive: true });
  }
}

export function saveIngested(item: IngestedItem) {
  ensureDir();
  const file = path.join(INGEST_DIR, `${item.id}.json`);
  fs.writeFileSync(file, JSON.stringify(item, null, 2), "utf8");
}

export function listFilesRecursive(dir: string): string[] {
  let results: string[] = [];
  const list = fs.readdirSync(dir);

  list.forEach((file) => {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);

    if (stat && stat.isDirectory()) {
      results = results.concat(listFilesRecursive(full));
    } else {
      results.push(full);
    }
  });

  return results;
}
