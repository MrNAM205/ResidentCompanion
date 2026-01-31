/**
 * Interpreter v2
 * Parses explicit operator-style commands:
 * /ingest path
 * /train dataset
 * /memory add text
 * /help
 */

export const interpreter = {
  parse(input: string) {
    if (!input.startsWith("/")) return null;

    const parts = input.trim().split(" ");
    const command = parts[0].toLowerCase();
    const args = parts.slice(1).join(" ").trim();

    switch (command) {
      case "/help":
        return {
          module: "help",
          args: {}
        };

      case "/ingest":
        return {
          module: "ingest",
          args: { path: args }
        };

      case "/train":
        return {
          module: "train",
          args: { dataset: args }
        };
      
      case "/mode":
        return {
          module: "autonomy",
          args: { mode: parts[1] }
        };

      case "/mode-status":
        return { module: "autonomy", args: { action: "status" } };

      case "/mission": // e.g., /mission start My Goal
        return { module: "mission", args: { action: parts[1], goal: parts.slice(2).join(" ") } };

      case "/mission-status":
        return { module: "mission", args: { action: "status" } };

      case "/mission-template": // e.g., /mission-template systemAudit
        return { module: "mission-template", args: { template: parts[1], param: parts[2] } };
        
      case "/autonomy-behaviors-status":
        return { module: "autonomy-behaviors", args: { action: "status" } };

      case "/autonomy-behaviors-toggle":
        return { module: "autonomy-behaviors", args: { action: "toggle", name: parts[1] } };

      case "/self-train":
        return { module: "self-train", args: { dataset: parts[1] } };

      case "/memory":
        if (args.startsWith("add ")) {
          return {
            module: "memory-update",
            args: { text: args.replace("add ", "").trim() }
          };
        }
        if (args === "summary") {
          return {
            module: "memory-summary",
            args: {}
          };
        }
        return null;

      default:
        return null;
    }
  }
};
