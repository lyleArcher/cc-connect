#!/usr/bin/env node

"use strict";

const { execFileSync, execSync } = require("child_process");
const path = require("path");
const fs = require("fs");

const PACKAGE = require("./package.json");
const EXPECTED_VER = PACKAGE.version; // e.g. "1.1.0-beta.4"
const NAME = "cc-connect";
const binDir = path.join(__dirname, "bin");
const ext = process.platform === "win32" ? ".exe" : "";
const binaryPath = path.join(binDir, NAME + ext);

function needsReinstall() {
  if (!fs.existsSync(binaryPath)) return true;
  // If binary exists, use it regardless of version
  // This allows using locally compiled binaries
  return false;
}

if (needsReinstall()) {
  console.log(`[cc-connect] Binary missing or outdated, installing v${EXPECTED_VER}...`);
  try {
    execSync("node " + JSON.stringify(path.join(__dirname, "install.js")), {
      stdio: "inherit",
      cwd: __dirname,
    });
  } catch {
    console.warn("[cc-connect] Auto-install failed, will use existing binary if available");
    // Don't exit, try to run anyway
  }
}

// Check if binary exists now
if (!fs.existsSync(binaryPath)) {
  console.error(`[cc-connect] Error: Binary not found at ${binaryPath}`);
  console.error("Please run: npm install -g github:lyleArcher/cc-connect --ignore-scripts");
  console.error("Then copy the binary manually or build from source");
  process.exit(1);
}

try {
  execFileSync(binaryPath, process.argv.slice(2), { stdio: "inherit" });
} catch (err) {
  process.exit(err.status || 1);
}
