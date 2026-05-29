#!/usr/bin/env node
// PostToolUse hook: format the file Claude just edited with Prettier.
// Receives the tool-call JSON on stdin; we only care about tool_input.file_path.
// Silent no-op for anything Prettier doesn't handle. Never blocks (always exit 0).

import { execFileSync } from "node:child_process";

const EXT = new Set([".js", ".jsx", ".mjs", ".cjs", ".css", ".json", ".md"]);

async function main() {
  let raw = "";
  for await (const chunk of process.stdin) raw += chunk;
  let payload;
  try {
    payload = JSON.parse(raw || "{}");
  } catch {
    return; // malformed input — nothing to do
  }

  const file = payload?.tool_input?.file_path;
  if (!file) return;

  const dot = file.lastIndexOf(".");
  const ext = dot === -1 ? "" : file.slice(dot);
  if (!EXT.has(ext)) return;

  try {
    execFileSync("npx", ["--no-install", "prettier", "--write", file], {
      stdio: "ignore",
    });
  } catch {
    // Prettier not installed (npx --no-install) or formatting failed —
    // don't punish the edit, just skip.
  }
}

main().then(
  () => process.exit(0),
  () => process.exit(0),
);
