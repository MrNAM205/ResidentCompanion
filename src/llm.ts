import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";
import { isInternetAllowed } from "./networkGatekeeper";

const MODEL_NAME = "gemini-1.0-pro";

export async function planCommand(naturalLanguage: string): Promise<string> {
  if (!isInternetAllowed()) {
    throw new Error("Internet access is disabled. Cannot contact external LLM.");
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable not set.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  const prompt = `
    You are an expert in PowerShell. Your task is to translate a natural language request into a single, safe, and executable PowerShell command.

    **Constraints:**
    1.  **Safety First:** The command must be safe to execute. Do not generate commands that are destructive, such as deleting files, modifying system settings, or creating users. Avoid \`rm\`, \`del\`, \`Remove-Item\`, \`New-Item\`, \`Set-ItemProperty\`, etc., unless the intent is clearly harmless (e.g., creating a temporary file in a designated temp directory).
    2.  **Read-Only Focus:** Prioritize read-only commands (e.g., \`Get-ChildItem\`, \`Get-Process\`, \`Get-Content\`, \`Select-String\`).
    3.  **Single Command:** The output must be a single PowerShell command. Do not chain commands with ';', '&&', or '||'.
    4.  **No Variables:** Do not use variables in the generated command.
    5.  **Output Only the Command:** Do not add any explanation, code fences, or any text other than the command itself.

    **Natural Language Request:**
    "${naturalLanguage}"

    **PowerShell Command:**
  `;

  const generationConfig = {
    temperature: 0.1,
    topK: 1,
    topP: 1,
    maxOutputTokens: 2048,
  };

  const safetySettings = [
    { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
    { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
    { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
    { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  ];

  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig,
    safetySettings,
  });

  const response = result.response;
  const command = response.text().trim();
  
  // Final safety check
  if (isPotentiallyUnsafe(command)) {
      throw new Error(`Generated command was blocked for safety: ${command}`);
  }

  return command;
}

function isPotentiallyUnsafe(command: string): boolean {
    const unsafeKeywords = [
        "Remove-Item", "del", "rm", "erase",
        "New-Item", "mkdir", "md",
        "Set-ItemProperty", "Rename-Item",
        "Stop-Process", "kill",
        "Invoke-Expression", "iex",
        "Invoke-WebRequest", "iwr", "curl",
        "Start-Process",
    ];
    const lowerCaseCommand = command.toLowerCase();
    return unsafeKeywords.some(keyword => lowerCaseCommand.includes(keyword));
}
