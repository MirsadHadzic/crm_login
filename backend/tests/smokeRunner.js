const { spawn } = require("node:child_process");

const testProcess = spawn(process.execPath, ["--test", "tests/api.smoke.test.js"], {
  stdio: "inherit",
  env: process.env,
});

testProcess.on("exit", (code) => {
  process.exit(code ?? 1);
});
