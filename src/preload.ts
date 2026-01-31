import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("omni", {
  apex: (input: string) => ipcRenderer.invoke("omni-apex", input)
});