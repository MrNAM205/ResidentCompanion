// src/embeddings/embeddingEngine.ts
import { spawn } from "child_process";

export const embeddingEngine = {
  async embed(text: string): Promise<number[]> {
    // Placeholder: replace with your local embedding model
    // For now, return a deterministic fake vector for testing
    return Array.from({ length: 384 }, (_, i) => (text.length % 7) * (i % 5));
  }
};
