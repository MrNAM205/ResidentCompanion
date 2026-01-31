// memoryEngine.ts
import { persistence } from "./persistence/persistenceEngine";
import { embeddingEngine } from "./embeddings/embeddingEngine";
import { vectorStore } from "./embeddings/vectorStore";

let entries: { text: string; timestamp: string }[] = persistence.read("memory", []);
let lastUpdate: string | null = persistence.read("memory_lastUpdate", null);

export const memory = {
  async add(text: string) {
    if (!text || text.trim().length === 0) return;

    const newEntry = {
      text: text.trim(),
      timestamp: new Date().toISOString()
    };
    entries.push(newEntry);

    lastUpdate = newEntry.timestamp;

    // Generate and store embedding
    const embedding = await embeddingEngine.embed(newEntry.text);
    vectorStore.add(`memory-${newEntry.timestamp}-${entries.length}`, embedding, {
      type: "memory",
      text: newEntry.text,
      timestamp: newEntry.timestamp
    });

    persistence.write("memory", entries);
    persistence.write("memory_lastUpdate", lastUpdate);
  },

  getAll() {
    return entries;
  },

  getLastUpdate() {
    return lastUpdate;
  },

  clear() {
    entries = [];
    persistence.write("memory", entries);
    persistence.write("memory_lastUpdate", null);
  }
};
