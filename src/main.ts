import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import "./ipcBridge";
import { initializeStartup } from "./startup";
import "./ipcApexBridge";

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  const startURL =
    process.env.VITE_DEV_SERVER_URL ||
    `file://${path.join(__dirname, "../public/index.html")}`;

  mainWindow.loadURL(startURL);

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  initializeStartup();
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// Handle apex calls from the renderer
import { apex } from "./apex";
ipcMain.handle("omni-apex", async (_, input: string) => {
  return await apex(input);
});

// Basic IPC test route
ipcMain.handle("ping", () => {
  return "pong";
});
