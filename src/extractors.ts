import * as fs from "fs";
import * as path from "path";

// Placeholder extractors — we will expand these later
export async function extractTextFromTxt(file: string) {
  return fs.readFileSync(file, "utf8");
}

export async function extractTextFromPdf(file: string) {
  return "[PDF extraction not implemented yet]";
}

export async function extractTextFromImage(file: string) {
  return "[OCR not implemented yet]";
}

export async function extractTextFromVideo(file: string) {
  return "[Video transcription not implemented yet]";
}

export async function extractTextFromAudio(file: string) {
  return "[Audio transcription not implemented yet]";
}
