// make.fun entry: "One-Liner Open: The Funniest AI Agent Joke"
// (u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a).
//
// The program writes one joke (at most 280 characters) about AI
// agents to /output/entry.txt, and checks the gate limit itself
// before writing, so a local run surfaces problems before submit.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My AI agent apologised three times, cited four papers that don't exist, and fixed a bug in a file I never wrote — then asked me for a raise.";
const MAX_CHARS = 280;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  console.error(`main.ts: line is ${LINE.length} characters, limit is ${MAX_CHARS}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  console.error("main.ts: line must be exactly one line with no surrounding whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.error(`main.ts: wrote entry.txt (${LINE.length} characters) to ${outDir}`);
