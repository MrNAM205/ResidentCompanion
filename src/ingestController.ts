import { listFilesRecursive, saveIngested } from "./ingest";
import {
  extractTextFromTxt,
  extractTextFromPdf,
  extractTextFromImage,
  extractTextFromVideo,
  extractTextFromAudio
} from "./extractors";
import { v4 as uuidv4 } from "uuid";
import * as path from "path";
import { feedTextIntoDataset } from "./datasetFeeder";

export async function ingestFolder(folder: string) {
  const files = listFilesRecursive(folder);

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    let text = "";
    let type = "";

    if (ext === ".txt" || ext === ".md") {
      type = "text";
      text = await extractTextFromTxt(file);
    } else if (ext === ".pdf") {
      type = "document";
      text = await extractTextFromPdf(file);
    } else if ([".jpg", ".jpeg", ".png"].includes(ext)) {
      type = "image";
      text = await extractTextFromImage(file);
    } else if ([".mp4", ".mov", ".mkv"].includes(ext)) {
      type = "video";
      text = await extractTextFromVideo(file);
    } else if ([".mp3", ".wav", ".m4a"].includes(ext)) {
      type = "audio";
      text = await extractTextFromAudio(file);
    } else {
      continue;
    }

    saveIngested({
      id: uuidv4(),
      type,
      sourcePath: file,
      text,
      metadata: { ext }
    });

    // NEW: feed into training dataset
    feedTextIntoDataset(text, file);
  }
}
