import { sendToOmni } from "./rendererApi";

const app = document.getElementById("app");

if (app) {
  app.innerHTML = `
    <h1>Resident Companion</h1>
    <div id="output" style="white-space: pre-wrap; margin-bottom: 20px;"></div>

    <input id="inputBox" 
           type="text" 
           placeholder="Type a command for Omni..." 
           style="width: 80%; padding: 10px; font-size: 16px;" />

    <button id="sendBtn" 
            style="padding: 10px 20px; margin-left: 10px; font-size: 16px;">
      Send
    </button>
  `;

  const output = document.getElementById("output")!;
  const inputBox = document.getElementById("inputBox") as HTMLInputElement;
  const sendBtn = document.getElementById("sendBtn")!;

  async function run() {
    const text = inputBox.value.trim();
    if (!text) return;

    output.textContent += `
> ${text}
`;

    const result = await sendToOmni(text);

    output.textContent += JSON.stringify(result, null, 2) + "
";
    inputBox.value = "";
  }

  sendBtn.addEventListener("click", run);
  inputBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") run();
  });
}
