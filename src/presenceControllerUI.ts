import { sendToApex } from "./rendererApexApi";

const app = document.getElementById("app");

if (app) {
  const container = document.createElement("div");
  container.style.marginTop = "20px";

  container.innerHTML = `
    <h2>Presence Mode</h2>

    <select id="presenceSelect" 
            style="padding: 8px; font-size: 16px; margin-right: 10px;">
      <option value="idle">Idle</option>
      <option value="active">Active</option>
      <option value="sentinel">Sentinel</option>
    </select>

    <button id="applyPresenceBtn"
            style="padding: 8px 16px; font-size: 16px;">
      Apply
    </button>

    <div id="presenceStatus" 
         style="margin-top: 10px; font-family: monospace;">
    </div>
  `;

  app.appendChild(container);

  const select = document.getElementById("presenceSelect") as HTMLSelectElement;
  const button = document.getElementById("applyPresenceBtn")!;
  const status = document.getElementById("presenceStatus")!;

  async function applyPresence() {
    const mode = select.value;

    const result = await sendToApex(`set mode to ${mode}`);

    status.textContent = `
Mode set to: ${mode}
Apex Response:
${JSON.stringify(result, null, 2)}
`;
  }

  button.addEventListener("click", applyPresence);
}
