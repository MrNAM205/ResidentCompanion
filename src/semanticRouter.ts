/**
 * Semantic Router v2
 * Natural-language routing for ingestion, training, memory, help, and system commands.
 */

export const semanticRouter = {
  route(input: string) {
    const text = input.toLowerCase().trim();

    // --- HELP ---
    if (
      text === "help" ||
      text.includes("show help") ||
      text.includes("what can you do") ||
      text.includes("commands")
    ) {
      return { route: "help", args: {} };
    }

    // --- MEMORY SUMMARY ---
    if (
      text.includes("summarize memory") ||
      text.includes("memory summary") ||
      text.includes("what do you remember") ||
      text.includes("show memory summary") ||
      text.includes("memory report")
    ) {
      return { route: "memory-summary", args: {} };
    }

    // --- MEMORY UPDATE ---
    if (
      text.startsWith("remember ") ||
      text.startsWith("remember this") ||
      text.includes("store this") ||
      text.includes("add to memory") ||
      text.includes("save this fact") ||
      text.includes("save to memory")
    ) {
      const cleaned = text
        .replace("remember this", "")
        .replace("remember", "")
        .replace("store this", "")
        .replace("add to memory", "")
        .replace("save this fact", "")
        .replace("save to memory", "")
        .trim();

      return { route: "memory-update", args: { text: cleaned } };
    }

    // --- INGESTION ---
    if (
      text.startsWith("ingest ") ||
      text.includes("ingest this") ||
      text.includes("process this") ||
      text.includes("process file") ||
      text.includes("analyze this file") ||
      text.includes("run ingestion") ||
      text.includes("ingest file")
    ) {
      const cleaned = text
        .replace("ingest this", "")
        .replace("ingest file", "")
        .replace("process this", "")
        .replace("process file", "")
        .replace("analyze this file", "")
        .replace("run ingestion", "")
        .replace("ingest", "")
        .trim();

      return { route: "ingest", args: { path: cleaned } };
    }

    // --- TRAINING ---
    if (
      text.startsWith("train ") ||
      text.includes("run training") ||
      text.includes("start training") ||
      text.includes("train this") ||
      text.includes("train on") ||
      text.includes("train using")
    ) {
      const cleaned = text
        .replace("run training", "")
        .replace("start training", "")
        .replace("train this", "")
        .replace("train on", "")
        .replace("train using", "")
        .replace("train", "")
        .trim();

      return { route: "train", args: { dataset: cleaned } };
    }

    // --- CAPABILITIES ---
    if (
      text.includes("show capabilities") ||
      text.includes("what can you access") ||
      text.includes("capability map") ||
      text.includes("system capabilities")
    ) {
      return { route: "capabilities", args: {} };
    }

    // No match
    return null;
  }
};
