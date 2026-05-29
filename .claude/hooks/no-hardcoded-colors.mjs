#!/usr/bin/env node
// PreToolUse hook: block hardcoded hex colors landing in JSX components.
//
// CLAUDE.md rule: "Don't hardcode colors — use var(--ink), var(--bg-paper),
// var(--accent), etc." The design system is the CSS variables in globals.css.
//
// Scope: only .jsx files (component markup/styles). CSS files are exempt —
// that's where tokens are *defined*. Reads the tool-call JSON on stdin and
// inspects the NEW content being introduced.
//
// Block protocol: exit code 2 + message on stderr → Claude sees it and adjusts.
// Exit 0 = allow.

const HEX = /#[0-9a-fA-F]{3,8}\b/;

function newContent(payload) {
  const input = payload?.tool_input ?? {};
  // Write: full file content
  if (typeof input.content === "string") return input.content;
  // Edit: the replacement text
  if (typeof input.new_string === "string") return input.new_string;
  // MultiEdit: all replacement texts
  if (Array.isArray(input.edits)) {
    return input.edits.map((e) => e?.new_string ?? "").join("\n");
  }
  return "";
}

async function main() {
  let raw = "";
  for await (const chunk of process.stdin) raw += chunk;
  let payload;
  try {
    payload = JSON.parse(raw || "{}");
  } catch {
    return 0;
  }

  const file = payload?.tool_input?.file_path ?? "";
  if (!file.endsWith(".jsx")) return 0;

  const content = newContent(payload);
  const match = content.match(HEX);
  if (!match) return 0;

  process.stderr.write(
    `Hardcoded color "${match[0]}" in ${file.split("/").pop()}.\n` +
      `This project's design system is the CSS variables in app/globals.css — ` +
      `use a token like var(--ink), var(--bg-paper), or var(--accent) instead ` +
      `of a literal hex value. If you genuinely need a new color, add a token ` +
      `to globals.css and reference it. (Hex literals are fine in .css files; ` +
      `this guard only covers .jsx components.)\n`,
  );
  return 2;
}

main().then(
  (code) => process.exit(code ?? 0),
  () => process.exit(0), // never let a hook crash block a legitimate edit
);
