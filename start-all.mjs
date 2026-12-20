import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";

const backend = spawn(process.execPath, [path.join(__dirname, "server", "index.js")], {
  cwd: __dirname,
  stdio: "inherit",
});

const frontend = spawn(npmCmd, ["run", "dev"], {
  cwd: __dirname,
  stdio: "inherit",
  shell: process.platform === "win32",
});

const shutdown = () => {
  backend.kill();
  frontend.kill();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

backend.on("exit", (code) => {
  if (code && code !== 0) {
    console.error(`Backend server exited with code ${code}`);
  }
});

frontend.on("exit", (code) => {
  if (code && code !== 0) {
    console.error(`Frontend server exited with code ${code}`);
  }
});
