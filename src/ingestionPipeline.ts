/**
 * Ingestion Pipeline v2
 * Structured, multi-extractor ingestion engine.
 * Detects file type, dispatches to appropriate extractor, and returns normalized output.
 */

import * as fs from "fs";
import * as path from "path";
import { embeddingEngine } from "./embeddings/embeddingEngine";
import { vectorStore } from "./embeddings/vectorStore";

export const ingestionPipeline = {
  async process(target: string) {
    if (!target) {
      throw new Error("No ingestion target provided.");
    }

    const ext = path.extname(target).toLowerCase();

    // Ensure file exists
    if (!fs.existsSync(target)) {
      throw new Error(`File not found: ${target}`);
    }

    let result;
    // Dispatch based on extension
    switch (ext) {
      case ".txt":
        result = await this.extractText(target);
        break;
      case ".json":
        result = await this.extractJSON(target);
        break;
      case ".pdf":
        result = await this.extractPDF(target);
        break;
      case ".mp3":
      case ".wav":
        result = await this.extractAudio(target);
        break;
      case ".mp4":
      case ".mov":
        result = await this.extractVideo(target);
        break;
      case ".png":
      case ".jpg":
      case ".jpeg":
        result = await this.extractImage(target);
        break;
      default:
        result = await this.extractUnknown(target);
    }

    // --- Semantic Ingestion Integration ---
    const textToEmbed = (result as any).content || (result as any).transcript || (result as any).ocr;
    if (textToEmbed && typeof textToEmbed === "string") {
      const embedding = await embeddingEngine.embed(textToEmbed);
      vectorStore.add(`ingest-${Date.now()}`, embedding, {
        type: "ingestion",
        path: target,
        extractedText: textToEmbed
      });
    }

    return result;
  },

  // --- TEXT FILES ---
  async extractText(filePath: string) {
    const content = fs.readFileSync(filePath, "utf8");
    return {
      type: "text",
      path: filePath,
      content,
      metadata: {
        size: fs.statSync(filePath).size,
        extractedAt: new Date().toISOString()
      }
    };
  },

  // --- JSON FILES ---
  async extractJSON(filePath: string) {
    const raw = fs.readFileSync(filePath, "utf8");
    let parsed = null;

    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      throw new Error(`Invalid JSON in ${filePath}`);
    }

    return {
      type: "json",
      path: filePath,
      content: parsed,
      metadata: {
        size: fs.statSync(filePath).size,
        extractedAt: new Date().toISOString()
      }
    };
  },

  // --- PDF FILES (stub for now) ---
  async extractPDF(filePath: string) {
    return {
      type: "pdf",
      path: filePath,
      content: "[PDF extraction not yet implemented]",
      metadata: {
        size: fs.statSync(filePath).size,
        extractedAt: new Date().toISOString()
      }
    };
  },

  // --- AUDIO FILES (stub for now) ---
  async extractAudio(filePath: string) {
    return {
      type: "audio",
      path: filePath,
      transcript: "[Audio transcription not yet implemented]",
      metadata: {
        size: fs.statSync(filePath).size,
        extractedAt: new Date().toISOString()
      }
    };
  },

  // --- VIDEO FILES (stub for now) ---
  async extractVideo(filePath: string) {
    return {
      type: "video",
      path: filePath,
      transcript: "[Video transcription not yet implemented]",
      metadata: {
        size: fs.statSync(filePath).size,
        extractedAt: new Date().toISOString()
      }
    };
  },

  // --- IMAGE FILES (stub for now) ---
  async extractImage(filePath: string) {
    return {
      type: "image",
      path: filePath,
      ocr: "[OCR not yet implemented]",
      metadata: {
        size: fs.statSync(filePath).size,
        extractedAt: new Date().toISOString()
      }
    };
  },

  // --- UNKNOWN FILE TYPES ---
  async extractUnknown(filePath: string) {
    return {
      type: "unknown",
      path: filePath,
      content: "[Unknown file type — no extractor implemented]",
      metadata: {
        size: fs.statSync(filePath).size,
        extractedAt: new Date().toISOString()
      }
    };
  }
};
