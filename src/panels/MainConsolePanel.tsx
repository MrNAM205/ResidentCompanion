import { useState, useRef, useEffect } from "react";
import { sendToApex } from "../rendererApexApi";

export function MainConsolePanel() {
  const [output, setOutput] = useState("");
  const [input, setInput] = useState("");
  const outputRef = useRef<HTMLDivElement>(null);

  async function run() {
    if (!input.trim()) return;

    const text = input.trim();
    setOutput(prev => prev + `
> ${text}
`);
    setInput("");

    const result = await sendToApex(text);

    const formatted = `
Persona: ${result.persona}
Mode: ${result.mode}
Route: ${result.route}

Output:
${JSON.stringify(result.output, null, 2)}

Context:
${JSON.stringify(result.context, null, 2)}
`;
    setOutput(prev => prev + formatted + "\n");
  }

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <div className="panel">
      <h2>Apex Console</h2>
      <div 
        ref={outputRef}
        style={{
          height: "400px",
          overflowY: "scroll",
          whiteSpace: "pre-wrap",
          fontFamily: "monospace",
          border: "1px solid #555",
          padding: "10px",
          marginBottom: "10px"
        }}
      >
        {output}
      </div>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter") run();
        }}
        placeholder="Speak to Omni's Apex Intelligence..."
        style={{ width: "80%", padding: "10px", fontSize: "16px" }}
      />
      <button
        onClick={run}
        style={{ padding: "10px 20px", marginLeft: "10px", fontSize: "16px" }}
      >
        Send
      </button>
    </div>
  );
}
