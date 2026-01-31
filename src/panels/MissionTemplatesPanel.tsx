import { useState } from "react";

export function MissionTemplatesPanel() {
  const templates = [
    { id: "systemAudit", name: "System Audit" },
    { id: "selfTraining", name: "Self-Training Loop" },
    { id: "knowledgeSweep", name: "Knowledge Sweep" },
    { id: "ingestionSweep", name: "Ingestion Sweep" }
  ];

  const [param, setParam] = useState("");

  async function startTemplate(template) {
    await window.omni.apex(`/mission-template ${template} ${param}`);
  }

  return (
    <div className="panel">
      <h2>Mission Templates</h2>

      <input
        value={param}
        onChange={e => setParam(e.target.value)}
        placeholder="Optional parameter (path, dataset, etc.)"
      />

      <div className="template-list">
        {templates.map(t => (
          <button key={t.id} onClick={() => startTemplate(t.id)}>
            {t.name}
          </button>
        ))}
      </div>
    </div>
  );
}
