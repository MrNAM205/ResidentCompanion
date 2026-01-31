import { MainConsolePanel } from "./panels/MainConsolePanel";
import { MissionTemplatesPanel } from "./panels/MissionTemplatesPanel";
import { AutonomyBehaviorsPanel } from "./panels/AutonomyBehaviorsPanel";

export function Cockpit() {
  return (
    <div>
      <h1>Resident Companion - Cockpit</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 1 }}>
          <MainConsolePanel />
        </div>
        <div style={{ flex: 1 }}>
          <MissionTemplatesPanel />
          <AutonomyBehaviorsPanel />
        </div>
      </div>
    </div>
  );
}
