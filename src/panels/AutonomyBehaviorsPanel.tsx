import { useState, useEffect } from "react";

export function AutonomyBehaviorsPanel() {
  const [behaviors, setBehaviors] = useState({});

  async function refresh() {
    const res = await window.omni.apex("/autonomy-behaviors-status");
    setBehaviors(res);
  }

  async function toggle(name) {
    await window.omni.apex(`/autonomy-behaviors-toggle ${name}`);
    refresh();
  }

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="panel">
      <h2>Autonomy Behaviors</h2>

      {Object.keys(behaviors).map(key => (
        <div key={key} className="behavior-row">
          <span>{key}</span>
          <button onClick={() => toggle(key)}>
            {behaviors[key] ? "Disable" : "Enable"}
          </button>
        </div>
      ))}
    </div>
  );
}
